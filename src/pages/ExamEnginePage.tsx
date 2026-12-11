import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Play,
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  Printer,
  RotateCcw,
  ShieldQuestion,
  Award,
} from 'lucide-react';
import { db } from '../db/database';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import {
  QuestionItem,
  ContentOrigin,
  ConfidenceLevel,
  ExamAnswerRecord,
  ExamAttempt,
} from '../types/domain';
import { calculateExamScore } from '../services/scoringService';
import { useAppStore } from '../store/useAppStore';
import { syncTwoWayWithGist } from '../services/gistSyncService';

export const ExamEnginePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedTopic = Number(searchParams.get('tema')) || 0;

  const {
    cutoffScore100,
    defaultPenaltyRatio,
    registerStudyActivityToday,
    githubGistTokenLocal,
    githubGistIdLocal,
    autoSyncGistOnExam,
    setGithubGistConfig,
  } = useAppStore();
  const allQuestions = useLiveQuery(() => db.questions.toArray(), []) || [];
  const pastAttempts = useLiveQuery(() => db.examAttempts.toArray(), []) || [];

  // Configurator state
  const [topicFilter, setTopicFilter] = useState<number>(preselectedTopic);
  const [onlyFailed, setOnlyFailed] = useState(false);
  const [originFilter, setOriginFilter] = useState<'todos' | ContentOrigin>('todos');
  const [typeFilter, setTypeFilter] = useState<'todos' | QuestionItem['type']>('todos');
  const [penaltyRatio, setPenaltyRatio] = useState<number>(defaultPenaltyRatio);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(false);
  const [questionLimit, setQuestionLimit] = useState<number>(75);
  const [timeMinutes, setTimeMinutes] = useState<number>(120);

  // Active Exam Runner state
  const [stage, setStage] = useState<'config' | 'running' | 'results' | 'print_sheet'>('config');
  const [activeQuestions, setActiveQuestions] = useState<QuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, number | null>>({});
  const [confidences, setConfidences] = useState<Record<string, ConfidenceLevel>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [startTimeMs, setStartTimeMs] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [printIncludeSolutions, setPrintIncludeSolutions] = useState(true);

  const failedQuestionIds = useMemo(() => {
    const set = new Set<string>();
    for (const att of pastAttempts) {
      for (const ans of att.answers) {
        if (!ans.isCorrect) set.add(ans.questionId);
      }
    }
    return set;
  }, [pastAttempts]);

  const matchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (q.excludedFromExams) return false;
      if (onlyFailed && !failedQuestionIds.has(q.id)) return false;
      if (topicFilter > 0 && q.topicId !== topicFilter) return false;
      if (originFilter !== 'todos' && q.origin !== originFilter) return false;
      if (typeFilter !== 'todos' && q.type !== typeFilter) return false;
      return true;
    });
  }, [allQuestions, onlyFailed, failedQuestionIds, topicFilter, originFilter, typeFilter]);

  useEffect(() => {
    if (stage !== 'running' || remainingSec <= 0) return;
    const timer = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage, remainingSec]);

  const startSession = (mode: 'run' | 'print') => {
    if (matchingPool.length === 0) return;
    const shuffled = [...matchingPool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(questionLimit, shuffled.length));
    setActiveQuestions(chosen);
    setCurrentIdx(0);
    const initSel: Record<string, number | null> = {};
    const initConf: Record<string, ConfidenceLevel> = {};
    chosen.forEach((q) => {
      initSel[q.id] = null;
      initConf[q.id] = 'seguro';
    });
    setSelections(initSel);
    setConfidences(initConf);
    setFlagged({});
    setRemainingSec(timeMinutes * 60);
    setStartTimeMs(Date.now());
    setStage(mode === 'print' ? 'print_sheet' : 'running');
  };

  const finishExam = async () => {
    const durationSec = Math.max(1, Math.round((Date.now() - startTimeMs) / 1000));
    const records: ExamAnswerRecord[] = activeQuestions.map((q) => {
      const sel = selections[q.id] ?? null;
      return {
        questionId: q.id,
        topicId: q.topicId,
        epigraphId: q.epigraphId,
        selectedIndex: sel,
        correctIndex: q.correctIndex,
        isCorrect: sel === q.correctIndex,
        confidence: confidences[q.id] || 'seguro',
        flaggedForReview: Boolean(flagged[q.id]),
        timeSpentSec: Math.round(durationSec / Math.max(1, activeQuestions.length)),
      };
    });

    const calc = calculateExamScore(records, penaltyRatio);
    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      title:
        topicFilter > 0
          ? `Test Tema ${topicFilter}`
          : onlyFailed
          ? 'Repaso de Fallos Acumulados'
          : 'Simulacro / Entrenamiento SAS',
      mode: onlyFailed ? 'repaso_fallos' : activeQuestions.length >= 75 ? 'simulacro_sas' : 'entrenamiento',
      penaltyRatio,
      totalQuestions: calc.totalQuestions,
      correctCount: calc.correctCount,
      wrongCount: calc.wrongCount,
      blankCount: calc.blankCount,
      score100: calc.score100,
      score10: calc.score10,
      cutoffScore100,
      passed: calc.score100 >= cutoffScore100,
      durationSec,
      falseHitsCount: calc.falseHitsCount,
      answers: records,
    };

    await db.examAttempts.put(attempt);
    registerStudyActivityToday();
    if (githubGistTokenLocal && autoSyncGistOnExam) {
      syncTwoWayWithGist(githubGistTokenLocal, githubGistIdLocal).then((res) => {
        if (res.ok) {
          setGithubGistConfig({ gistId: res.gistId, lastSyncAt: res.syncedAt });
        }
      });
    }
    setLastAttempt(attempt);
    setStage('results');
  };

  // PRINTABLE EXAM SHEET VIEW (Questions first, separate answer key at bottom)
  if (stage === 'print_sheet') {
    return (
      <div className="space-y-6 bg-white text-slate-900 p-6 rounded-2xl border border-slate-200">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b">
          <button
            onClick={() => setStage('config')}
            className="px-3.5 py-1.5 rounded-xl border text-xs font-bold"
          >
            ← Volver al Configurador
          </button>
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={printIncludeSolutions}
                onChange={(e) => setPrintIncludeSolutions(e.target.checked)}
              />
              Incluir hoja separada de respuestas al final
            </label>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" /> Imprimir Cuadernillo
            </button>
          </div>
        </div>

        <div className="border-b-2 border-slate-900 pb-3">
          <h1 className="text-xl font-extrabold uppercase">
            Cuadernillo de Examen OpoSAS Andalucía · Categoría TCAE
          </h1>
          <p className="text-xs mt-1">
            N.º preguntas: {activeQuestions.length} · Penalización configurada:{' '}
            {penaltyRatio === 0 ? 'Sin penalización' : `-${penaltyRatio} por error`} · Tiempo: {timeMinutes} min
          </p>
        </div>

        <ol className="space-y-5">
          {activeQuestions.map((q, idx) => (
            <li key={q.id} className="text-sm break-inside-avoid">
              <div className="font-bold">
                {idx + 1}. [{q.epigraphId}] {q.statement}
              </div>
              <div className="mt-1.5 pl-4 space-y-1">
                {q.options.map((opt, oi) => (
                  <div key={oi}>
                    <strong>{String.fromCharCode(65 + oi)})</strong> {opt}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>

        {printIncludeSolutions && (
          <div className="pt-8 mt-8 border-t-2 border-dashed border-slate-400 print-page-break">
            <h2 className="text-lg font-extrabold uppercase mb-3">
              Plantilla Separada de Respuestas Correctas y Justificación
            </h2>
            <div className="space-y-2 text-xs">
              {activeQuestions.map((q, idx) => (
                <div key={q.id} className="p-2 border-b border-slate-200">
                  <strong>
                    Pregunta {idx + 1}: Opción {String.fromCharCode(65 + q.correctIndex)}
                  </strong>{' '}
                  — {q.explanationCorrect} {q.normativeRef ? `(${q.normativeRef})` : ''}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // CONFIGURATOR VIEW
  if (stage === 'config') {
    return (
      <div className="space-y-6">
                <div>
          <h1 className="text-2xl font-extrabold">
            Configurador Total de Exámenes y Test SAS ("A la Carta")
          </h1>
          <p className="text-xs md:text-sm opacity-80">
            Banco integrado de {allQuestions.length} preguntas de oposición verificadas. Lanza un simulacro oficial con un clic o personaliza cada parámetro.
          </p>
        </div>

        {/* 1-Click SAS Quick Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => {
              setTopicFilter(0);
              setOriginFilter('todos');
              setTypeFilter('todos');
              setPenaltyRatio(0.25);
              setQuestionLimit(78);
              setTimeMinutes(120);
              setInstantFeedback(false);
              setOnlyFailed(false);
            }}
            className="p-3.5 rounded-2xl bg-emerald-700 text-white text-left shadow-sm hover:bg-emerald-800 transition"
          >
            <div className="text-[11px] font-extrabold uppercase opacity-85">Formato BOJA Vigente</div>
            <div className="font-extrabold text-sm mt-0.5">Simulacro Oficial SAS (75+3)</div>
            <div className="text-[11px] opacity-85 mt-0.5">78 preg · 120 min · Penaliza -1/4</div>
          </button>

          <button
            onClick={() => {
              setTopicFilter(0);
              setOriginFilter('oficial_sas');
              setTypeFilter('todos');
              setPenaltyRatio(0.25);
              setQuestionLimit(50);
              setTimeMinutes(75);
              setInstantFeedback(false);
              setOnlyFailed(false);
            }}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left shadow-sm hover:border-emerald-500 transition"
          >
            <div className="text-[11px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400">Solo Corte Oficial</div>
            <div className="font-extrabold text-sm mt-0.5">50 Preguntas Estilo Tribunal SAS</div>
            <div className="text-[11px] opacity-75 mt-0.5">Solo origen Oficial SAS · -1/4</div>
          </button>

          <button
            onClick={() => {
              setTopicFilter(0);
              setOriginFilter('todos');
              setTypeFilter('concepto_gemelo');
              setPenaltyRatio(0);
              setQuestionLimit(30);
              setTimeMinutes(45);
              setInstantFeedback(true);
              setOnlyFailed(false);
            }}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left shadow-sm hover:border-amber-500 transition"
          >
            <div className="text-[11px] font-extrabold uppercase text-amber-600">Caza-Trampas</div>
            <div className="font-extrabold text-sm mt-0.5">Duelo de Conceptos Gemelos</div>
            <div className="text-[11px] opacity-75 mt-0.5">Corrección inmediata · Sin descuento</div>
          </button>

          <button
            onClick={() => {
              setTopicFilter(0);
              setOriginFilter('todos');
              setTypeFilter('caso_clinico');
              setPenaltyRatio(0.25);
              setQuestionLimit(25);
              setTimeMinutes(45);
              setInstantFeedback(true);
              setOnlyFailed(false);
            }}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left shadow-sm hover:border-indigo-500 transition"
          >
            <div className="text-[11px] font-extrabold uppercase text-indigo-600">Práctica Asistencial</div>
            <div className="font-extrabold text-sm mt-0.5">Batería de Casos Clínicos</div>
            <div className="text-[11px] opacity-75 mt-0.5">Supuestos teórico-prácticos SAS</div>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  Ámbito del Temario
                </label>
                <select
                  value={topicFilter}
                  onChange={(e) => setTopicFilter(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                >
                  <option value={0}>Todos los temas (Simulacro Global SAS)</option>
                  {CATALOG_29_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code} — {t.title.slice(0, 58)}...
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  Estilo / Origen de Preguntas
                </label>
                <select
                  value={originFilter}
                  onChange={(e) => setOriginFilter(e.target.value as 'todos' | ContentOrigin)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                >
                  <option value="todos">Todos los orígenes combinados</option>
                  <option value="oficial_sas">Oficiales SAS convocatorias anteriores</option>
                  <option value="editorial_academia">Estilo Editorial / Academia (MAD/CEP detalle fino)</option>
                  <option value="didactico_propio">Didáctico propio OpoSAS</option>
                  <option value="ia_generado">Generadas con Tutor IA</option>
                  <option value="importado_usuario">Importadas por mí en IndexedDB</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  Formato de Ejercicio
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'todos' | QuestionItem['type'])}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                >
                  <option value="todos">Todos (Test + Casos + Conceptos Gemelos)</option>
                  <option value="test_4">Tipo Test 4 opciones puro</option>
                  <option value="caso_clinico">Supuestos y Casos Clínicos TCAE</option>
                  <option value="concepto_gemelo">Duelo de Conceptos Gemelos y Trampas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  Fórmula de Penalización (Descuento)
                </label>
                <select
                  value={penaltyRatio}
                  onChange={(e) => setPenaltyRatio(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold"
                >
                  <option value={0.25}>Oficial SAS vigente: Resta 1/4 (-0,25 por fallo)</option>
                  <option value={0}>Modo Aprendizaje: SIN descuento (0 penalización)</option>
                  <option value={0.3333}>Penalización 1/3 (-0,33 por fallo)</option>
                  <option value={0.5}>Modo Alta Exigencia: Resta 1/2 (-0,50 por fallo)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  N.º máximo de preguntas (75 = Oficial SAS)
                </label>
                <input
                  type="number"
                  min={5}
                  max={150}
                  value={questionLimit}
                  onChange={(e) => setQuestionLimit(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase opacity-75 mb-1.5">
                  Tiempo límite en minutos (120 = Oficial SAS)
                </label>
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={timeMinutes}
                  onChange={(e) => setTimeMinutes(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-2">
              <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyFailed}
                  onChange={(e) => setOnlyFailed(e.target.checked)}
                />
                Entrenar SOLO mis preguntas falladas anteriormente ({failedQuestionIds.size})
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={instantFeedback}
                  onChange={(e) => setInstantFeedback(e.target.checked)}
                />
                Corrección inmediata pregunta a pregunta
              </label>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs opacity-80">
                Preguntas disponibles con estos filtros: <strong>{matchingPool.length}</strong>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  disabled={matchingPool.length === 0}
                  onClick={() => startSession('print')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40"
                >
                  <Printer className="w-4 h-4" /> Generar Examen para Imprimir
                </button>
                <button
                  disabled={matchingPool.length === 0}
                  onClick={() => startSession('run')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-sm shadow hover:bg-emerald-800 disabled:opacity-40"
                >
                  <Play className="w-4 h-4" /> Comenzar Examen
                </button>
              </div>
            </div>
          </div>

          {/* Past Attempts History */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="font-bold text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" /> Historial Reciente SAS
            </h2>
            {pastAttempts.length === 0 ? (
              <p className="text-xs opacity-75">
                Aún no has completado ningún simulacro. Tus notas sobre 100 puntos SAS aparecerán aquí.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-96 overflow-y-auto">
                {[...pastAttempts].reverse().slice(0, 8).map((att) => (
                  <div
                    key={att.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold">{att.title}</div>
                      <div className="opacity-70">
                        {new Date(att.date).toLocaleDateString('es-ES')} · {att.correctCount}A /{' '}
                        {att.wrongCount}F / {att.blankCount}B
                      </div>
                    </div>
                    <div
                      className={`px-2.5 py-1 rounded-lg font-extrabold ${
                        att.passed
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-rose-100 text-rose-900'
                      }`}
                    >
                      {att.score100} / 100
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // RUNNING EXAM VIEW
  if (stage === 'running') {
    const q = activeQuestions[currentIdx];
    const selected = selections[q.id];
    const conf = confidences[q.id] || 'seguro';
    const mins = Math.floor(remainingSec / 60);
    const secs = String(remainingSec % 60).padStart(2, '0');

    return (
      <div className="space-y-6">
        {/* Exam Top Status Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-xl bg-emerald-700 text-white font-extrabold text-xs">
              Pregunta {currentIdx + 1} de {activeQuestions.length}
            </span>
            <span className="text-xs font-semibold opacity-80">
              {q.epigraphId} · {q.origin.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono font-bold text-sm">
              <Clock className="w-4 h-4 text-emerald-600" /> {mins}:{secs}
            </span>
            <button
              onClick={finishExam}
              className="px-4 py-1.5 rounded-xl bg-rose-700 text-white text-xs font-extrabold hover:bg-rose-800"
            >
              Entregar Hoja SAS
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Active Question Card */}
          <div className="lg:col-span-3 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base md:text-lg font-bold leading-snug">{q.statement}</h2>
              <button
                onClick={() => setFlagged({ ...flagged, [q.id]: !flagged[q.id] })}
                className={`p-2 rounded-xl border shrink-0 ${
                  flagged[q.id]
                    ? 'bg-amber-100 border-amber-500 text-amber-900'
                    : 'border-slate-300 dark:border-slate-700 opacity-60'
                }`}
                title="Marcar para revisar antes de entregar"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {q.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const showCorrection = instantFeedback && selected !== null;
                let borderStyle = 'border-slate-200 dark:border-slate-700 hover:border-emerald-500';
                if (showCorrection) {
                  if (idx === q.correctIndex) {
                    borderStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40';
                  } else if (isSelected) {
                    borderStyle = 'border-rose-600 bg-rose-50 dark:bg-rose-950/40';
                  }
                } else if (isSelected) {
                  borderStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/40';
                }

                return (
                  <button
                    key={idx}
                    onClick={() =>
                      setSelections({
                        ...selections,
                        [q.id]: isSelected ? null : idx,
                      })
                    }
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3 ${borderStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-medium">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Confidence Meter (Caza Falsos Aciertos) */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold inline-flex items-center gap-1.5">
                <ShieldQuestion className="w-4 h-4 text-indigo-600" />
                Índice de Confianza (detecta falsos aciertos):
              </span>
              <div className="flex gap-2">
                {(
                  [
                    ['seguro', '100 % Seguro'],
                    ['duda', 'Dudo entre 2'],
                    ['azar', 'Al azar'],
                  ] as [ConfidenceLevel, string][]
                ).map(([lvl, label]) => (
                  <button
                    key={lvl}
                    onClick={() => setConfidences({ ...confidences, [q.id]: lvl })}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                      conf === lvl
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Instant Feedback Panel if enabled */}
            {instantFeedback && selected !== null && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-xs md:text-sm space-y-1.5">
                <div className="font-extrabold text-emerald-900 dark:text-emerald-300">
                  Respuesta correcta: {String.fromCharCode(65 + q.correctIndex)}
                </div>
                <p>
                  <strong>Por qué es correcta:</strong> {q.explanationCorrect}
                </p>
                <p className="opacity-85">
                  <strong>Por qué fallan las demás:</strong> {q.explanationDistractors}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40"
              >
                ← Anterior
              </button>
              {currentIdx < activeQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="px-5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  onClick={finishExam}
                  className="px-5 py-2 rounded-xl bg-rose-700 text-white text-xs font-extrabold"
                >
                  Finalizar y Corregir Examen
                </button>
              )}
            </div>
          </div>

          {/* Hoja de Respuestas SAS Grid */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider opacity-75">
              Parrilla Hoja Oficial SAS
            </h3>
            <div className="grid grid-cols-5 gap-1.5">
              {activeQuestions.map((item, i) => {
                const ans = selections[item.id];
                const isFlag = flagged[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentIdx(i)}
                    className={`h-8 rounded-lg text-xs font-bold border transition ${
                      i === currentIdx ? 'ring-2 ring-emerald-600 ' : ''
                    }${
                      isFlag
                        ? 'bg-amber-200 text-amber-950 border-amber-500'
                        : ans !== null
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] opacity-75 space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div>• Haz clic de nuevo en una opción marcada para dejarla en blanco.</div>
              <div>
                • Penalización activa:{' '}
                <strong>{penaltyRatio === 0 ? '0' : `-${penaltyRatio}`}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS & CORRECTION VIEW
  if (!lastAttempt) return null;

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold ${
              lastAttempt.passed
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-rose-100 text-rose-900'
            }`}
          >
            {lastAttempt.passed ? 'SUPERADO CORTE SAS' : 'POR DEBAJO DEL CORTE CONFIGURADO'}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold mt-2">
            Nota Oficial SAS: {lastAttempt.score100} / 100 puntos
          </h1>
          <p className="text-sm opacity-80 mt-1">
            Equivalencia sobre 10: <strong>{lastAttempt.score10}</strong> · Aciertos:{' '}
            <strong className="text-emerald-600">{lastAttempt.correctCount}</strong> · Fallos:{' '}
            <strong className="text-rose-600">{lastAttempt.wrongCount}</strong> · Blancos:{' '}
            <strong>{lastAttempt.blankCount}</strong> · Falsos aciertos (duda/azar):{' '}
            <strong className="text-amber-600">{lastAttempt.falseHitsCount}</strong>
          </p>
        </div>

        <button
          onClick={() => setStage('config')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold"
        >
          <RotateCcw className="w-4 h-4" /> Nuevo Test / Simulacro
        </button>
      </div>

      {/* Question-by-Question Pedagogical Breakdown */}
      <div className="space-y-4">
        {activeQuestions.map((q, idx) => {
          const rec = lastAttempt.answers[idx];
          return (
            <div
              key={q.id}
              className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border-l-4 shadow-sm space-y-2.5 ${
                rec.isCorrect
                  ? 'border-emerald-600'
                  : rec.selectedIndex === null
                  ? 'border-slate-400'
                  : 'border-rose-600'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  {rec.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600" />
                  )}
                  <span>
                    Pregunta {idx + 1} · {q.epigraphId} (Confianza: {rec.confidence})
                  </span>
                </div>
                <Link
                  to={`/temario?tema=${q.topicId}`}
                  className="text-emerald-700 dark:text-emerald-400 font-bold underline"
                >
                  Ir al epígrafe en el Temario →
                </Link>
              </div>

              <div className="font-bold text-sm md:text-base">{q.statement}</div>

              <div className="text-xs md:text-sm space-y-1">
                <div>
                  Tu respuesta:{' '}
                  <strong>
                    {rec.selectedIndex === null
                      ? 'En blanco'
                      : `${String.fromCharCode(65 + rec.selectedIndex)}) ${q.options[rec.selectedIndex]}`}
                  </strong>
                </div>
                <div className="text-emerald-700 dark:text-emerald-400">
                  Correcta:{' '}
                  <strong>
                    {String.fromCharCode(65 + q.correctIndex)}) {q.options[q.correctIndex]}
                  </strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs space-y-1">
                <p>
                  <strong>Justificación:</strong> {q.explanationCorrect}
                </p>
                <p className="opacity-85">
                  <strong>Análisis de distractores:</strong> {q.explanationDistractors}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
