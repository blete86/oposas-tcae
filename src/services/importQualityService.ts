import { z } from 'zod';
import { QuestionItem, FlashcardItem, ContentOrigin } from '../types/domain';

export const QuestionZodSchema = z.object({
  id: z.string().min(2).optional(),
  topicId: z.coerce.number().int().min(1).max(29),
  epigraphId: z.string().min(3).optional(),
  type: z.enum(['test_4', 'verdadero_falso', 'caso_clinico', 'concepto_gemelo']).default('test_4'),
  origin: z
    .enum(['oficial_sas', 'editorial_academia', 'didactico_propio', 'ia_generado', 'importado_usuario'])
    .default('importado_usuario'),
  convocatoria: z.string().optional(),
  difficulty: z.enum(['basico', 'intermedio', 'avanzado', 'oposicion_sas']).default('oposicion_sas'),
  statement: z.string().min(12, 'El enunciado debe tener al menos 12 caracteres'),
  options: z
    .array(z.string().min(1, 'Opción vacía'))
    .length(4, 'Cada pregunta debe tener exactamente 4 opciones (A, B, C, D)'),
  correctIndex: z.coerce.number().int().min(0).max(3),
  explanationCorrect: z.string().min(5, 'Incluye una explicación breve de la respuesta correcta'),
  explanationDistractors: z.string().default('Revisar epígrafe correspondiente en el temario oficial.'),
  normativeRef: z.string().optional(),
});

export const FlashcardZodSchema = z.object({
  topicId: z.coerce.number().int().min(1).max(29),
  epigraphId: z.string().optional(),
  category: z.enum(['concepto', 'legislacion', 'procedimiento', 'valores', 'trampa_sas']).default('concepto'),
  front: z.string().min(5, 'El anverso debe tener al menos 5 caracteres'),
  back: z.string().min(5, 'El reverso debe tener al menos 5 caracteres'),
});

export interface ImportValidationIssue {
  rowNumber: number;
  identifier: string;
  reason: string;
}

export interface QuestionImportPreview {
  sourceFormat: 'csv' | 'json';
  totalRowsRead: number;
  validQuestions: QuestionItem[];
  issues: ImportValidationIssue[];
}

export function generateQuestionCSVTemplate(): string {
  const BOM = '\uFEFF';
  const header =
    'tema;epigrafe;tipo;origen;dificultad;enunciado;opcion_a;opcion_b;opcion_c;opcion_d;correcta_letra;explicacion_correcta;explicacion_distractores;referencia_normativa';
  const sample1 =
    '1;T01-EP1;test_4;importado_usuario;oposicion_sas;"¿En qué fecha entró en vigor la Constitución Española de 1978?";"6 de diciembre de 1978";"27 de diciembre de 1978";"29 de diciembre de 1978";"1 de enero de 1979";C;"Entró en vigor el mismo día de su publicación en el BOE nº 311 (29/12/1978).";"6-D fue el referéndum y 27-D la sanción real.";"Disposición Final CE 1978"';
  const sample2 =
    '15;T15-EP2;caso_clinico;importado_usuario;oposicion_sas;"Tras atender a un paciente con diarrea por Clostridioides difficile, ¿qué higiene de manos es obligatoria?";"Solución hidroalcohólica 20 s";"Agua y jabón 40-60 s";"Solo cambiar guantes";"Alcohol de 96º";B;"El alcohol no destruye esporas de C. difficile; es obligatorio el arrastre con agua y jabón.";"Los guantes nunca sustituyen el lavado de manos.";"Guía OMS Higiene de Manos"';
  return `${BOM}${header}\n${sample1}\n${sample2}\n`;
}

// RFC-4180 compliant CSV row splitter supporting auto-detected ';' (Spanish Excel) or ',' delimiter
export function parseCSVRows(rawText: string): string[][] {
  const cleaned = rawText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const firstLine = cleaned.split('\n')[0] || '';
  const semiCount = (firstLine.match(/;/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  const delimiter = semiCount >= commaCount ? ';' : ',';

  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') {
          currentField += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        currentRow.push(currentField.trim());
        currentField = '';
      } else if (ch === '\n') {
        currentRow.push(currentField.trim());
        if (currentRow.some((cell) => cell.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }
  currentRow.push(currentField.trim());
  if (currentRow.some((cell) => cell.length > 0)) {
    rows.push(currentRow);
  }
  return rows;
}

function letterToIndex(val: string): number {
  const normalized = val.trim().toUpperCase();
  if (normalized === 'A' || normalized === '0' || normalized === '1') {
    return normalized === '1' ? 0 : 0;
  }
  if (normalized === 'B') return 1;
  if (normalized === 'C') return 2;
  if (normalized === 'D') return 3;
  const num = Number(normalized);
  if (!Number.isNaN(num) && num >= 0 && num <= 3) return num;
  return -1;
}

export function parseAndValidateQuestionsCSV(csvText: string): QuestionImportPreview {
  const rows = parseCSVRows(csvText);
  if (rows.length <= 1) {
    return {
      sourceFormat: 'csv',
      totalRowsRead: 0,
      validQuestions: [],
      issues: [{ rowNumber: 1, identifier: 'Cabecera', reason: 'El archivo CSV no contiene filas de datos.' }],
    };
  }

  const dataRows = rows.slice(1);
  const validQuestions: QuestionItem[] = [];
  const issues: ImportValidationIssue[] = [];

  dataRows.forEach((cols, idx) => {
    const rowNum = idx + 2;
    if (cols.length < 11) {
      issues.push({
        rowNumber: rowNum,
        identifier: cols[5]?.slice(0, 35) || `Fila ${rowNum}`,
        reason: `Columnas insuficientes (${cols.length}/11 mínimas). Usa la plantilla CSV oficial.`,
      });
      return;
    }

    const topicIdNum = Number(cols[0]);
    const epigraph = cols[1] || `T${String(topicIdNum || 1).padStart(2, '0')}-EP1`;
    const letra = cols[10]?.trim().toUpperCase();
    let cIdx = -1;
    if (letra === 'A') cIdx = 0;
    else if (letra === 'B') cIdx = 1;
    else if (letra === 'C') cIdx = 2;
    else if (letra === 'D') cIdx = 3;
    else cIdx = letterToIndex(letra);

    if (cIdx < 0 || cIdx > 3) {
      issues.push({
        rowNumber: rowNum,
        identifier: cols[5]?.slice(0, 35) || `Fila ${rowNum}`,
        reason: `Columna "correcta_letra" inválida ("${cols[10]}"). Debe ser A, B, C o D.`,
      });
      return;
    }

    const candidate = {
      topicId: topicIdNum,
      epigraphId: epigraph,
      type: cols[2] || 'test_4',
      origin: cols[3] || 'importado_usuario',
      difficulty: cols[4] || 'oposicion_sas',
      statement: cols[5] || '',
      options: [cols[6] || '', cols[7] || '', cols[8] || '', cols[9] || ''],
      correctIndex: cIdx,
      explanationCorrect: cols[11] || 'Respuesta verificada en importación CSV.',
      explanationDistractors: cols[12] || 'Revisar epígrafe correspondiente del temario.',
      normativeRef: cols[13] || undefined,
    };

    const res = QuestionZodSchema.safeParse(candidate);
    if (!res.success) {
      issues.push({
        rowNumber: rowNum,
        identifier: candidate.statement.slice(0, 35) || `Fila ${rowNum}`,
        reason: res.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(' | '),
      });
      return;
    }

    validQuestions.push({
      ...res.data,
      id: `q-csv-${Date.now()}-${idx}`,
      epigraphId: res.data.epigraphId || `T${String(res.data.topicId).padStart(2, '0')}-EP1`,
    });
  });

  return {
    sourceFormat: 'csv',
    totalRowsRead: dataRows.length,
    validQuestions,
    issues,
  };
}

export function parseAndValidateQuestionsJSON(
  jsonText: string,
  forcedOrigin?: ContentOrigin
): QuestionImportPreview {
  let raw: unknown;
  try {
    raw = JSON.parse(jsonText);
  } catch (err) {
    return {
      sourceFormat: 'json',
      totalRowsRead: 0,
      validQuestions: [],
      issues: [{ rowNumber: 1, identifier: 'JSON', reason: `Sintaxis JSON inválida: ${(err as Error).message}` }],
    };
  }

  const list = Array.isArray(raw)
    ? raw
    : typeof raw === 'object' && raw !== null && Array.isArray((raw as { questions?: unknown[] }).questions)
    ? (raw as { questions: unknown[] }).questions
    : null;

  if (!list) {
    return {
      sourceFormat: 'json',
      totalRowsRead: 0,
      validQuestions: [],
      issues: [{ rowNumber: 1, identifier: 'Raíz JSON', reason: 'Se esperaba un array JSON de preguntas.' }],
    };
  }

  const validQuestions: QuestionItem[] = [];
  const issues: ImportValidationIssue[] = [];

  list.forEach((item, idx) => {
    const res = QuestionZodSchema.safeParse(item);
    if (!res.success) {
      issues.push({
        rowNumber: idx + 1,
        identifier: `Elemento #${idx + 1}`,
        reason: res.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(' | '),
      });
      return;
    }
    const d = res.data;
    validQuestions.push({
      ...d,
      id: d.id || `q-json-${Date.now()}-${idx}`,
      origin: forcedOrigin || d.origin,
      epigraphId: d.epigraphId || `T${String(d.topicId).padStart(2, '0')}-EP1`,
    });
  });

  return {
    sourceFormat: 'json',
    totalRowsRead: list.length,
    validQuestions,
    issues,
  };
}

export interface QualityAuditReport {
  totalAudited: number;
  excludedCount: number;
  pendingIssuesCount: number;
  duplicateIds: string[];
  missingNormativeRefCount: number;
  shortExplanationIds: string[];
  uncoveredTopics: number[];
}

export function auditQuestionBank(questions: QuestionItem[]): QualityAuditReport {
  const seenStatements = new Map<string, string>();
  const duplicateIds: string[] = [];
  const shortExplanationIds: string[] = [];
  let excludedCount = 0;
  let pendingIssuesCount = 0;
  let missingNormativeRefCount = 0;
  const coveredTopics = new Set<number>();

  for (const q of questions) {
    coveredTopics.add(q.topicId);
    if (q.excludedFromExams) excludedCount++;
    if (q.issueStatus === 'pendiente' || q.issueStatus === 'en_revision') pendingIssuesCount++;
    if (!q.normativeRef || q.normativeRef.trim().length < 3) missingNormativeRefCount++;
    if (!q.explanationCorrect || q.explanationCorrect.trim().length < 15) {
      shortExplanationIds.push(q.id);
    }

    const normStmt = q.statement.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenStatements.has(normStmt)) {
      duplicateIds.push(q.id);
    } else {
      seenStatements.set(normStmt, q.id);
    }
  }

  const uncoveredTopics: number[] = [];
  for (let t = 1; t <= 29; t++) {
    if (!coveredTopics.has(t)) uncoveredTopics.push(t);
  }

  return {
    totalAudited: questions.length,
    excludedCount,
    pendingIssuesCount,
    duplicateIds,
    missingNormativeRefCount,
    shortExplanationIds,
    uncoveredTopics,
  };
}

export function extractJSONBlock(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) return fenced[1].trim();
  const firstBracket = text.indexOf('[');
  const lastBracket = text.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    return text.slice(firstBracket, lastBracket + 1);
  }
  return text.trim();
}

export function validateGeneratedFlashcards(
  jsonText: string,
  defaultTopicId: number
): { valid: FlashcardItem[]; errors: string[] } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(extractJSONBlock(jsonText));
  } catch (err) {
    return { valid: [], errors: [`JSON inválido devuelto por IA: ${(err as Error).message}`] };
  }
  if (!Array.isArray(parsed)) {
    return { valid: [], errors: ['La respuesta no contiene una lista JSON de tarjetas.'] };
  }
  const valid: FlashcardItem[] = [];
  const errors: string[] = [];
  const now = new Date().toISOString();

  parsed.forEach((raw, idx) => {
    const candidate =
      typeof raw === 'object' && raw !== null
        ? { topicId: defaultTopicId, ...(raw as Record<string, unknown>) }
        : raw;
    const res = FlashcardZodSchema.safeParse(candidate);
    if (!res.success) {
      errors.push(`Tarjeta #${idx + 1}: ${res.error.issues.map((i) => i.message).join(', ')}`);
      return;
    }
    valid.push({
      id: `fc-ia-${Date.now()}-${idx}`,
      topicId: res.data.topicId,
      epigraphId: res.data.epigraphId || `T${String(res.data.topicId).padStart(2, '0')}-EP1`,
      category: res.data.category,
      front: res.data.front,
      back: res.data.back,
      origin: 'ia_generado',
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: now,
    });
  });

  return { valid, errors };
}
