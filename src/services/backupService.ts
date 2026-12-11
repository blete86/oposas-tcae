import { db, TopicStudyProgress } from '../db/database';
import {
  QuestionItem,
  ExamAttempt,
  EpigraphHighlight,
  FlashcardItem,
} from '../types/domain';

export interface OpoSASBackupPayload {
  format: 'oposas-tcae-backup';
  formatVersion: 1;
  appVersion: '1.0.0';
  exportedAt: string;
  counts: {
    questions: number;
    examAttempts: number;
    highlights: number;
    flashcards: number;
    topicProgress: number;
  };
  sha256: string;
  data: {
    questions: QuestionItem[];
    examAttempts: ExamAttempt[];
    highlights: EpigraphHighlight[];
    flashcards: FlashcardItem[];
    topicProgress: TopicStudyProgress[];
  };
}

export async function computeSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function createFullBackup(): Promise<OpoSASBackupPayload> {
  const [questions, examAttempts, highlights, flashcards, topicProgress] = await Promise.all([
    db.questions.toArray(),
    db.examAttempts.toArray(),
    db.highlights.toArray(),
    db.flashcards.toArray(),
    db.topicProgress.toArray(),
  ]);

  const dataObj = { questions, examAttempts, highlights, flashcards, topicProgress };
  const serialized = JSON.stringify(dataObj);
  const sha256 = await computeSHA256(serialized);

  return {
    format: 'oposas-tcae-backup',
    formatVersion: 1,
    appVersion: '1.0.0',
    exportedAt: new Date().toISOString(),
    counts: {
      questions: questions.length,
      examAttempts: examAttempts.length,
      highlights: highlights.length,
      flashcards: flashcards.length,
      topicProgress: topicProgress.length,
    },
    sha256,
    data: dataObj,
  };
}

const STATUS_RANK: Record<TopicStudyProgress['status'], number> = {
  sin_empezar: 0,
  leido: 1,
  practicado: 2,
  en_repaso: 3,
  dominado: 4,
};

export function smartMergeFlashcard(local: FlashcardItem | undefined, remote: FlashcardItem): FlashcardItem {
  if (!local) return remote;
  // Prefer the version with more SM-2 repetitions, or if tied, the later nextReviewDate
  if (remote.repetitions > local.repetitions) return remote;
  if (local.repetitions > remote.repetitions) return local;
  return remote.nextReviewDate >= local.nextReviewDate ? remote : local;
}

export function smartMergeTopicProgress(
  local: TopicStudyProgress | undefined,
  remote: TopicStudyProgress
): TopicStudyProgress {
  if (!local) return remote;
  const bestStatus =
    STATUS_RANK[remote.status] >= STATUS_RANK[local.status] ? remote.status : local.status;
  const latestDate =
    remote.lastStudiedAt >= local.lastStudiedAt ? remote.lastStudiedAt : local.lastStudiedAt;
  return {
    topicId: remote.topicId,
    status: bestStatus,
    lastStudiedAt: latestDate,
    readCount: Math.max(local.readCount || 0, remote.readCount || 0),
  };
}

export function smartMergeQuestion(local: QuestionItem | undefined, remote: QuestionItem): QuestionItem {
  if (!local) return remote;
  const localTs = local.updatedAt || '';
  const remoteTs = remote.updatedAt || '';
  return remoteTs >= localTs ? remote : local;
}

export async function validateAndSmartMergeBackup(jsonText: string): Promise<{
  ok: boolean;
  message: string;
  mergedCounts?: { examsAdded: number; notesAdded: number; topicsMerged: number };
}> {
  try {
    const parsed = JSON.parse(jsonText) as OpoSASBackupPayload;
    if (parsed.format !== 'oposas-tcae-backup' || !parsed.data) {
      return { ok: false, message: 'El archivo no tiene el formato válido de copia OpoSAS TCAE.' };
    }
    const expectedHash = await computeSHA256(JSON.stringify(parsed.data));
    if (expectedHash !== parsed.sha256) {
      return {
        ok: false,
        message: 'Alerta de integridad: la huella SHA-256 no coincide (archivo alterado o corrupto).',
      };
    }

    let examsAdded = 0;
    let notesAdded = 0;
    let topicsMerged = 0;

    await db.transaction(
      'rw',
      [db.questions, db.examAttempts, db.highlights, db.flashcards, db.topicProgress],
      async () => {
        // 1. Questions: smart merge by updatedAt
        if (Array.isArray(parsed.data.questions)) {
          const localQMap = new Map((await db.questions.toArray()).map((q) => [q.id, q]));
          const mergedQs = parsed.data.questions.map((rq) =>
            smartMergeQuestion(localQMap.get(rq.id), rq)
          );
          await db.questions.bulkPut(mergedQs);
        }

        // 2. ExamAttempts: pure union by unique ID (never loses an exam done on PC or mobile)
        if (Array.isArray(parsed.data.examAttempts)) {
          const existingExamIds = new Set(await db.examAttempts.toCollection().primaryKeys());
          const newExams = parsed.data.examAttempts.filter((e) => !existingExamIds.has(e.id));
          examsAdded = newExams.length;
          await db.examAttempts.bulkPut(parsed.data.examAttempts);
        }

        // 3. Highlights & Post-its: pure union by unique ID
        if (Array.isArray(parsed.data.highlights)) {
          const existingHlIds = new Set(await db.highlights.toCollection().primaryKeys());
          const newHls = parsed.data.highlights.filter((h) => !existingHlIds.has(h.id));
          notesAdded = newHls.length;
          await db.highlights.bulkPut(parsed.data.highlights);
        }

        // 4. Flashcards SM-2: smart merge preserving most advanced SM-2 interval/repetitions
        if (Array.isArray(parsed.data.flashcards)) {
          const localFcMap = new Map((await db.flashcards.toArray()).map((c) => [c.id, c]));
          const mergedFcs = parsed.data.flashcards.map((rc) =>
            smartMergeFlashcard(localFcMap.get(rc.id), rc)
          );
          await db.flashcards.bulkPut(mergedFcs);
        }

        // 5. TopicProgress: smart merge preserving highest mastery level & latest study timestamp
        if (Array.isArray(parsed.data.topicProgress)) {
          const localTpMap = new Map(
            (await db.topicProgress.toArray()).map((tp) => [tp.topicId, tp])
          );
          const mergedTps = parsed.data.topicProgress.map((rtp) =>
            smartMergeTopicProgress(localTpMap.get(rtp.topicId), rtp)
          );
          topicsMerged = mergedTps.length;
          await db.topicProgress.bulkPut(mergedTps);
        }
      }
    );

    return {
      ok: true,
      message: `Fusión inteligente SHA-256 completada (+${examsAdded} exámenes nuevos, +${notesAdded} subrayados nuevos, ${parsed.counts.flashcards} tarjetas y ${topicsMerged} estados de temas sincronizados sin sobrescribir avances).`,
      mergedCounts: { examsAdded, notesAdded, topicsMerged },
    };
  } catch (err) {
    return {
      ok: false,
      message: `Error al procesar el archivo JSON: ${(err as Error).message}`,
    };
  }
}

// Keep backward-compatible alias
export const validateAndRestoreBackup = validateAndSmartMergeBackup;
