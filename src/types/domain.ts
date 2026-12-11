export type ThemeMode = 'sanitario' | 'academia' | 'minimalista' | 'oscuro';
export type ContentOrigin = 'oficial_sas' | 'editorial_academia' | 'didactico_propio' | 'ia_generado' | 'importado_usuario';
export type ValidationStatus = 'validado' | 'en_revision' | 'pendiente';
export type ConfidenceLevel = 'seguro' | 'duda' | 'azar';
export type HighlightColor = 'yellow' | 'green' | 'pink';

export interface TopicCatalogItem {
  id: number;
  code: string;
  block: 'comun' | 'especifico';
  category: string;
  title: string;
  officialEpigraphs: string[];
  status: ValidationStatus;
  hasFullContent: boolean;
  lastUpdated: string;
  examFrequency: 'alta' | 'media' | 'muy_alta';
}

export interface EpigraphSection {
  id: string; // e.g., "T01-EP1"
  title: string;
  contentHtml: string;
  tcaeRole?: string;
  keyTrap?: string;
  mnemonics?: string[];
  normativeRefs?: string[];
}

export interface MindMapNode {
  id: string;
  label: string;
  detail?: string;
  children?: MindMapNode[];
}

export interface ExamRadarItem {
  questionPattern: string;
  whatTribunalAsks: string;
  classicTrap: string;
  goldenAnswer: string;
  frequencyTag: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TopicFullData {
  id: number;
  code: string;
  title: string;
  block: 'comun' | 'especifico';
  version: string;
  lastReviewed: string;
  status: ValidationStatus;
  sources: string[];
  objectives: string[];
  sections: EpigraphSection[];
  expressSummary: string[];
  examRadar: ExamRadarItem[];
  comparisonTables: ComparisonTable[];
  mindMap: MindMapNode;
  visualThinkingType:
    | 'constitucion_piramide'
    | 'estatuto_competencias'
    | 'organizacion_sspa'
    | 'estatuto_marco_disciplinario'
    | 'proteccion_datos_transparencia'
    | 'prl_sas_escala'
    | 'igualdad_violencia_andalucia'
    | 'autonomia_paciente'
    | 'tic_ciberseguridad_sas'
    | 'diraya_humanizacion_seguridad'
    | 'riesgos_bioetica_tcae'
    | 'aislamientos_epis'
    | 'residuos_sas_colores'
    | 'esterilizacion_spaulding'
    | 'muestras_tubos'
    | 'bano_cama_orden'
    | 'balance_hidrico_sondas'
    | 'nutricion_sondas'
    | 'posiciones_movilizacion'
    | 'rcp_wallace_urgencias'
    | 'oxigeno_vacunas_farmacos'
    | 'constantes_drenajes_instrumental'
    | 'salud_mental_red'
    | 'upp_geriatria'
    | 'materno_apgar_paliativos'
    | 'cadena_epidemiologica'
    | 'generico';
}

export interface QuestionItem {
  id: string;
  topicId: number;
  epigraphId: string;
  type: 'test_4' | 'verdadero_falso' | 'caso_clinico' | 'concepto_gemelo';
  origin: ContentOrigin;
  convocatoria?: string;
  difficulty: 'basico' | 'intermedio' | 'avanzado' | 'oposicion_sas';
  statement: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationDistractors: string;
  normativeRef?: string;
  issueStatus?: 'ninguna' | 'pendiente' | 'en_revision' | 'corregido' | 'rechazado';
  issueNote?: string;
  excludedFromExams?: boolean;
  updatedAt?: string;
}

export interface ExamAnswerRecord {
  questionId: string;
  topicId: number;
  epigraphId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  confidence: ConfidenceLevel;
  flaggedForReview: boolean;
  timeSpentSec: number;
}

export interface ExamAttempt {
  id: string;
  date: string;
  title: string;
  mode: 'simulacro_sas' | 'entrenamiento' | 'repaso_fallos' | 'personalizado';
  penaltyRatio: number; // e.g., 0.25 for 1/4, 0.3333 for 1/3, 0.5 for 1/2, 0 for none
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  score100: number; // Official SAS 0-100 score
  score10: number;  // Classic 0-10 score
  cutoffScore100: number;
  passed: boolean;
  durationSec: number;
  falseHitsCount: number; // Correct answers marked as 'azar' or 'duda'
  answers: ExamAnswerRecord[];
}

export interface EpigraphHighlight {
  id: string;
  topicId: number;
  epigraphId: string;
  color: HighlightColor;
  selectedText: string;
  note: string;
  pinnedToDashboard: boolean;
  createdAt: string;
}

export interface FlashcardItem {
  id: string;
  topicId: number;
  epigraphId: string;
  category: 'concepto' | 'legislacion' | 'procedimiento' | 'valores' | 'trampa_sas';
  front: string;
  back: string;
  origin: ContentOrigin;
  // SM-2 Spaced repetition fields
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
}

export interface LocalDocumentItem {
  id: string;
  title: string;
  category: 'manual_privado' | 'boja_boe' | 'protocolo_sas' | 'examen_oficial' | 'apuntes';
  topicId: number | null;
  mimeType: string;
  sizeBytes: number;
  textContent?: string;
  blobData?: Blob;
  createdAt: string;
}

export interface BaremoMerits {
  monthsSAS: number;
  monthsOtherPublic: number;
  officialTitles: number;
  cfcCredits: number;
  examsPassedPrevOEP: number;
}
