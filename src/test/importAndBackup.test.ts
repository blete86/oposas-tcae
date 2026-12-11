import { describe, it, expect, beforeEach } from 'vitest';
import {
  generateQuestionCSVTemplate,
  parseAndValidateQuestionsCSV,
  parseAndValidateQuestionsJSON,
  auditQuestionBank,
  validateGeneratedFlashcards,
} from '../services/importQualityService';
import { createFullBackup, validateAndRestoreBackup } from '../services/backupService';
import { db } from '../db/database';
import { SEED_QUESTIONS } from '../data/seedQuestions';

describe('OpoSAS TCAE — Importador CSV/JSON con Zod, Auditoría de Calidad y Backups SHA-256', () => {
  beforeEach(async () => {
    await db.questions.clear();
    await db.examAttempts.clear();
    await db.highlights.clear();
    await db.flashcards.clear();
    await db.topicProgress.clear();
  });

  it('parsea y valida con éxito la plantilla CSV oficial (formato Excel español con ";")', () => {
    const csv = generateQuestionCSVTemplate();
    const preview = parseAndValidateQuestionsCSV(csv);
    expect(preview.issues).toHaveLength(0);
    expect(preview.validQuestions).toHaveLength(2);
    expect(preview.validQuestions[0].correctIndex).toBe(2); // C
    expect(preview.validQuestions[1].correctIndex).toBe(1); // B
  });

  it('detecta errores de validación Zod por fila en CSV mal formado sin importar datos corruptos', () => {
    const badCsv =
      'tema;epigrafe;tipo;origen;dificultad;enunciado;opcion_a;opcion_b;opcion_c;opcion_d;correcta_letra;explicacion_correcta\n' +
      '99;T99-EP1;test_4;importado_usuario;basico;"Corto";"A";"B";"C";"D";Z;"Explicacion valida"';
    const preview = parseAndValidateQuestionsCSV(badCsv);
    expect(preview.validQuestions).toHaveLength(0);
    expect(preview.issues).toHaveLength(1);
  });

  it('etiqueta obligatoriamente como ia_generado los lotes JSON procedentes del generador asistido', () => {
    const sample = JSON.stringify([
      {
        topicId: 15,
        statement: '¿Cuál es el tiempo oficial de fricción con solución hidroalcohólica según la OMS?',
        options: ['5 segundos', '20 a 30 segundos', '2 minutos', '10 minutos'],
        correctIndex: 1,
        explanationCorrect: 'La OMS establece entre 20 y 30 segundos.',
      },
    ]);
    const res = parseAndValidateQuestionsJSON(sample, 'ia_generado');
    expect(res.validQuestions).toHaveLength(1);
    expect(res.validQuestions[0].origin).toBe('ia_generado');

    const fcRes = validateGeneratedFlashcards(
      '```json\n[{"front":"¿Duración alcohol OMS?","back":"20 a 30 segundos"}]\n```',
      15
    );
    expect(fcRes.valid).toHaveLength(1);
    expect(fcRes.valid[0].origin).toBe('ia_generado');
  });

  it('audita el banco semilla completo verificando cobertura de los 29 temas y cero duplicados exactos', () => {
    const report = auditQuestionBank(SEED_QUESTIONS);
    expect(report.totalAudited).toBeGreaterThanOrEqual(250);
    expect(report.uncoveredTopics).toHaveLength(0);
    expect(report.duplicateIds).toHaveLength(0);
  });

  it('crea copia de seguridad con firma SHA-256, rechaza archivos manipulados y restaura datos íntegros', async () => {
    await db.topicProgress.put({
      topicId: 1,
      status: 'dominado',
      lastStudiedAt: new Date().toISOString(),
      readCount: 3,
    });

    const backup = await createFullBackup();
    expect(backup.sha256).toHaveLength(64);
    expect(backup.counts.topicProgress).toBe(1);

    // Tamper test: modify data without updating SHA-256 -> must reject!
    const tampered = {
      ...backup,
      data: { ...backup.data, topicProgress: [] },
    };
    const tamperResult = await validateAndRestoreBackup(JSON.stringify(tampered));
    expect(tamperResult.ok).toBe(false);

    // Clear DB and restore legitimate SHA-256 backup
    await db.topicProgress.clear();
    expect(await db.topicProgress.count()).toBe(0);

    const okResult = await validateAndRestoreBackup(JSON.stringify(backup));
    expect(okResult.ok).toBe(true);
    expect(await db.topicProgress.count()).toBe(1);
  });

  it('sincroniza bidireccionalmente con GitHub Gist Secreto fusionando avances de Móvil y PC sin pisarlos', async () => {
    const { syncTwoWayWithGist, GIST_FILENAME } = await import('../services/gistSyncService');

    // Simulate Mobile state already stored in remote Secret Gist (Topic 15 dominado + 1 mobile exam)
    await db.topicProgress.put({
      topicId: 15,
      status: 'dominado',
      lastStudiedAt: '2026-12-10T18:00:00.000Z',
      readCount: 4,
    });
    await db.examAttempts.put({
      id: 'exam-mobile-1',
      date: '2026-12-10T18:05:00.000Z',
      title: 'Test en Móvil',
      mode: 'entrenamiento',
      penaltyRatio: 0.25,
      totalQuestions: 5,
      correctCount: 5,
      wrongCount: 0,
      blankCount: 0,
      score100: 100,
      score10: 10,
      cutoffScore100: 50,
      passed: true,
      durationSec: 60,
      falseHitsCount: 0,
      answers: [],
    });
    const remotePayload = await createFullBackup();
    const remoteJsonStr = JSON.stringify(remotePayload);

    // Now reset local IndexedDB to represent PC state (Topic 15 only 'leido', Topic 1 'practicado', + 1 PC exam)
    await db.topicProgress.clear();
    await db.examAttempts.clear();
    await db.topicProgress.bulkPut([
      { topicId: 15, status: 'leido', lastStudiedAt: '2026-12-09T10:00:00.000Z', readCount: 1 },
      { topicId: 1, status: 'practicado', lastStudiedAt: '2026-12-11T09:00:00.000Z', readCount: 2 },
    ]);
    await db.examAttempts.put({
      id: 'exam-pc-1',
      date: '2026-12-11T09:30:00.000Z',
      title: 'Simulacro en PC',
      mode: 'simulacro_sas',
      penaltyRatio: 0.25,
      totalQuestions: 75,
      correctCount: 60,
      wrongCount: 8,
      blankCount: 7,
      score100: 77.33,
      score10: 7.73,
      cutoffScore100: 50,
      passed: true,
      durationSec: 3600,
      falseHitsCount: 1,
      answers: [],
    });

    let pushedBody = '';
    const mockFetch = (async (url: RequestInfo | URL, init?: RequestInit) => {
      const u = String(url);
      const method = init?.method || 'GET';
      if (method === 'GET' && u.endsWith('/gists/gist-secret-123')) {
        return new Response(
          JSON.stringify({
            id: 'gist-secret-123',
            files: { [GIST_FILENAME]: { content: remoteJsonStr, truncated: false } },
          }),
          { status: 200 }
        );
      }
      if (method === 'PATCH' && u.endsWith('/gists/gist-secret-123')) {
        pushedBody = String(init?.body || '');
        return new Response(JSON.stringify({ id: 'gist-secret-123' }), { status: 200 });
      }
      return new Response('Not found', { status: 404 });
    }) as typeof fetch;

    const syncRes = await syncTwoWayWithGist('ghp_fake_valid_token', 'gist-secret-123', mockFetch);
    expect(syncRes.ok).toBe(true);
    expect(syncRes.gistId).toBe('gist-secret-123');

    // Verify both Mobile & PC exams coexist in IndexedDB!
    expect(await db.examAttempts.count()).toBe(2);
    // Verify Topic 15 kept 'dominado' from Mobile instead of regressing to 'leido' from PC!
    const t15 = await db.topicProgress.get(15);
    expect(t15?.status).toBe('dominado');
    expect(t15?.readCount).toBe(4);
    // Verify unified payload was pushed back to Gist
    expect(pushedBody).toContain('exam-mobile-1');
    expect(pushedBody).toContain('exam-pc-1');
  });

  it('genera código aleatorio de 5 dígitos y borra todos los avances de estudio con resetAllStudyProgress', async () => {
    const { generateRandomConfirmationCode, resetAllStudyProgress } = await import(
      '../services/resetService'
    );

    const code = generateRandomConfirmationCode();
    expect(code).toMatch(/^\d{5}$/);

    // Seed fake study progress, exam attempt, highlight and reviewed flashcard
    await db.topicProgress.put({
      topicId: 1,
      status: 'dominado',
      lastStudiedAt: '2026-12-11T10:00:00.000Z',
      readCount: 5,
    });
    await db.highlights.put({
      id: 'hl-1',
      topicId: 1,
      epigraphId: 'T01-EP1',
      color: 'yellow',
      selectedText: 'Art. 43 CE',
      note: 'Importante',
      pinnedToDashboard: true,
      createdAt: '2026-12-11T10:05:00.000Z',
    });
    await db.flashcards.put({
      id: 'fc-custom',
      topicId: 1,
      epigraphId: 'T01-EP1',
      category: 'legislacion',
      front: 'Pregunta',
      back: 'Respuesta',
      origin: 'importado_usuario',
      intervalDays: 21,
      easeFactor: 2.7,
      repetitions: 4,
      nextReviewDate: '2027-01-01T00:00:00.000Z',
    });

    const summary = await resetAllStudyProgress({ factoryWipeCustomContent: false });
    expect(summary.topicsCleared).toBe(1);
    expect(summary.highlightsCleared).toBe(1);
    expect(await db.topicProgress.count()).toBe(0);
    expect(await db.highlights.count()).toBe(0);
    expect(await db.examAttempts.count()).toBe(0);

    // Custom flashcard preserved, but SM-2 progress reset back to repetitions=0, intervalDays=1
    const resetCard = await db.flashcards.get('fc-custom');
    expect(resetCard?.repetitions).toBe(0);
    expect(resetCard?.intervalDays).toBe(1);
  });
});
