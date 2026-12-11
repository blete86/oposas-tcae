import Dexie, { Table } from 'dexie';
import {
  QuestionItem,
  ExamAttempt,
  EpigraphHighlight,
  FlashcardItem,
  LocalDocumentItem,
} from '../types/domain';
import { SEED_QUESTIONS } from '../data/seedQuestions';
import { SEED_FLASHCARDS } from '../data/seedFlashcards';

export interface TopicStudyProgress {
  topicId: number;
  status: 'sin_empezar' | 'leido' | 'practicado' | 'en_repaso' | 'dominado';
  lastStudiedAt: string;
  readCount: number;
}

export class OpoSASDatabase extends Dexie {
  questions!: Table<QuestionItem, string>;
  examAttempts!: Table<ExamAttempt, string>;
  highlights!: Table<EpigraphHighlight, string>;
  flashcards!: Table<FlashcardItem, string>;
  documents!: Table<LocalDocumentItem, string>;
  topicProgress!: Table<TopicStudyProgress, number>;

  constructor() {
    super('OpoSASTcaeDB');
    this.version(1).stores({
      questions: 'id, topicId, epigraphId, origin, difficulty, type',
      examAttempts: 'id, date, mode',
      highlights: 'id, topicId, epigraphId, pinnedToDashboard',
      flashcards: 'id, topicId, epigraphId, category, nextReviewDate',
      documents: 'id, category, topicId, createdAt',
      topicProgress: 'topicId, status',
    });
  }
}

export const db = new OpoSASDatabase();

export async function ensureSeedData(): Promise<void> {
  await db.questions.bulkPut(SEED_QUESTIONS);
  const existingIds = new Set(await db.flashcards.toCollection().primaryKeys());
  const missingCards = SEED_FLASHCARDS.filter((c) => !existingIds.has(c.id));
  if (missingCards.length > 0) {
    await db.flashcards.bulkPut(missingCards);
  }
}
