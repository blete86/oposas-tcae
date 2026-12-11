import { describe, it, expect } from 'vitest';
import { calculateExamScore, reviewFlashcardSM2 } from '../services/scoringService';
import { ExamAnswerRecord, FlashcardItem } from '../types/domain';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { SEED_QUESTIONS } from '../data/seedQuestions';
import { SEED_FLASHCARDS } from '../data/seedFlashcards';
import { CLINICAL_CASES, PROCEDURE_ORDER_EXERCISES } from '../data/clinicalCasesData';

describe('OpoSAS TCAE — Banco Masivo (>200 Preguntas), 29/29 Temas y Supuestos Clínicos', () => {
  it('supera las 200 preguntas únicas cubriendo absolutamente los 29 temas oficiales del BOJA nº 153', () => {
    expect(CATALOG_29_TOPICS).toHaveLength(29);
    expect(CATALOG_29_TOPICS.filter((t) => t.hasFullContent && t.status === 'validado')).toHaveLength(29);
    expect(SEED_QUESTIONS.length).toBeGreaterThanOrEqual(200);

    const uniqueIds = new Set(SEED_QUESTIONS.map((q) => q.id));
    expect(uniqueIds.size).toBe(SEED_QUESTIONS.length);

    // Every single topic from 1 to 29 has dedicated questions
    const coveredTopics = new Set(SEED_QUESTIONS.map((q) => q.topicId));
    for (let tid = 1; tid <= 29; tid++) {
      expect(coveredTopics.has(tid)).toBe(true);
    }

    expect(SEED_FLASHCARDS.length).toBeGreaterThanOrEqual(60);
    expect(CLINICAL_CASES.length).toBeGreaterThanOrEqual(7);
    expect(PROCEDURE_ORDER_EXERCISES.length).toBeGreaterThanOrEqual(7);
  });

  it('verifica integridad de opciones y respuesta correcta en la totalidad del banco (>200 preguntas)', () => {
    for (const q of SEED_QUESTIONS) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanationCorrect.length).toBeGreaterThan(15);
    }
  });

  it('calcula exactamente la nota sobre 100 puntos con descuento oficial SAS de 1/4 (-0,25) y detecta falsos aciertos', () => {
    const records: ExamAnswerRecord[] = [
      {
        questionId: '1',
        topicId: 1,
        epigraphId: 'T01-EP1',
        selectedIndex: 1,
        correctIndex: 1,
        isCorrect: true,
        confidence: 'seguro',
        flaggedForReview: false,
        timeSpentSec: 20,
      },
      {
        questionId: '2',
        topicId: 1,
        epigraphId: 'T01-EP2',
        selectedIndex: 0,
        correctIndex: 0,
        isCorrect: true,
        confidence: 'azar',
        flaggedForReview: false,
        timeSpentSec: 15,
      },
      {
        questionId: '3',
        topicId: 15,
        epigraphId: 'T15-EP2',
        selectedIndex: 2,
        correctIndex: 1,
        isCorrect: false,
        confidence: 'duda',
        flaggedForReview: true,
        timeSpentSec: 30,
      },
      {
        questionId: '4',
        topicId: 15,
        epigraphId: 'T15-EP3',
        selectedIndex: null,
        correctIndex: 1,
        isCorrect: false,
        confidence: 'seguro',
        flaggedForReview: false,
        timeSpentSec: 10,
      },
    ];

    const res = calculateExamScore(records, 0.25);
    expect(res.correctCount).toBe(2);
    expect(res.wrongCount).toBe(1);
    expect(res.blankCount).toBe(1);
    expect(res.falseHitsCount).toBe(1);
    expect(res.score100).toBe(43.75);
  });

  it('ajusta intervalos correctamente con el algoritmo SM-2 de repetición espaciada', () => {
    const card: FlashcardItem = {
      id: 'fc-test',
      topicId: 15,
      epigraphId: 'T15-EP3',
      category: 'procedimiento',
      front: 'P',
      back: 'R',
      origin: 'oficial_sas',
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: new Date().toISOString(),
    };
    const afterEasy = reviewFlashcardSM2(card, 'facil');
    expect(afterEasy.intervalDays).toBe(3);
    expect(afterEasy.repetitions).toBe(1);
  });
});
