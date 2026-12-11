import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  AlertOctagon,
  RotateCcw,
  ListOrdered,
  ClipboardCheck,
} from 'lucide-react';
import {
  CLINICAL_CASES,
  PROCEDURE_ORDER_EXERCISES,
  ClinicalCaseSimulation,
} from '../data/clinicalCasesData';
import { useAppStore } from '../store/useAppStore';

export const ClinicalCasesPage: React.FC = () => {
  const registerStudyActivityToday = useAppStore((s) => s.registerStudyActivityToday);
  const [tab, setTab] = useState<'casos' | 'procedimientos'>('casos');

  // Clinical case simulator state
  const [activeCase, setActiveCase] = useState<ClinicalCaseSimulation | null>(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [phaseScores, setPhaseScores] = useState<number[]>([]);
  const [finishedCase, setFinishedCase] = useState(false);

  // Procedure ordering exercise state
  const [selectedProcIdx, setSelectedProcIdx] = useState(0);
  const currentProc = PROCEDURE_ORDER_EXERCISES[selectedProcIdx];
  const [shuffledSteps, setShuffledSteps] = useState<string[]>(() =>
    [...PROCEDURE_ORDER_EXERCISES[0].orderedSteps].reverse()
  );
  const [procChecked, setProcChecked] = useState(false);

  const loadProcedure = (idx: number) => {
    setSelectedProcIdx(idx);
    const steps = [...PROCEDURE_ORDER_EXERCISES[idx].orderedSteps];
    // Deterministic shuffle so it isn't already solved
    const mixed = steps.map((s, i) => ({ s, sort: (i * 7 + 3) % steps.length }))
      .sort((a, b) => a.sort - b.sort)
      .map((x) => x.s);
    setShuffledSteps(mixed);
    setProcChecked(false);
  };

  const moveStep = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= shuffledSteps.length) return;
    const copy = [...shuffledSteps];
    const tmp = copy[index];
    copy[index] = copy[target];
    copy[target] = tmp;
    setShuffledSteps(copy);
    setProcChecked(false);
  };

  const startCase = (c: ClinicalCaseSimulation) => {
    setActiveCase(c);
    setPhaseIdx(0);
    setChosenOpt(null);
    setPhaseScores([]);
    setFinishedCase(false);
    registerStudyActivityToday();
  };

  const handleSelectOption = (optIndex: number) => {
    if (chosenOpt !== null || !activeCase) return;
    setChosenOpt(optIndex);
    const pts = activeCase.phases[phaseIdx].options[optIndex].points;
    setPhaseScores((prev) => [...prev, pts]);
  };

  const nextPhase = () => {
    if (!activeCase) return;
    if (phaseIdx + 1 < activeCase.phases.length) {
      setPhaseIdx(phaseIdx + 1);
      setChosenOpt(null);
    } else {
      setFinishedCase(true);
    }
  };

  const isProcSolved = shuffledSteps.every(
    (step, idx) => step === currentProc.orderedSteps[idx]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Stethoscope className="w-7 h-7 text-emerald-600" />
            Supuestos Clínicos por Fases y Ordenación de Procedimientos TCAE
          </h1>
          <p className="text-xs md:text-sm opacity-80">
            Entrena la toma de decisiones reales en hospitales del SAS, los límites competenciales con Enfermería y la secuencia paso a paso de técnicas oficiales.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setTab('casos')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition ${
              tab === 'casos'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
            }`}
          >
            Simulador Casos Clínicos ({CLINICAL_CASES.length})
          </button>
          <button
            onClick={() => setTab('procedimientos')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition inline-flex items-center gap-1.5 ${
              tab === 'procedimientos'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
            }`}
          >
            <ListOrdered className="w-4 h-4" /> Ordenar Pasos ({PROCEDURE_ORDER_EXERCISES.length})
          </button>
        </div>
      </div>

      {/* TAB 1: BRANCHING CLINICAL CASES */}
      {tab === 'casos' && !activeCase && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CLINICAL_CASES.map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900">
                    {c.code} · {c.phases.length} Fases
                  </span>
                  <span className="opacity-70">
                    Temas: {c.relatedTopics.map((t) => `T${t}`).join(', ')}
                  </span>
                </div>
                <h2 className="font-extrabold text-base">{c.title}</h2>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {c.unit}
                </p>
                <p className="text-xs opacity-80 leading-relaxed">{c.patientBrief}</p>
              </div>

              <button
                onClick={() => startCase(c)}
                className="w-full py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold hover:bg-emerald-800 transition"
              >
                Iniciar Simulación en Planta →
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'casos' && activeCase && !finishedCase && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                {activeCase.code} · Fase {phaseIdx + 1} de {activeCase.phases.length}
              </span>
              <h2 className="text-lg font-extrabold">{activeCase.title}</h2>
            </div>
            <button
              onClick={() => setActiveCase(null)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold"
            >
              Salir del supuesto
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs md:text-sm space-y-1">
            <div className="font-bold">{activeCase.phases[phaseIdx].phaseTitle}</div>
            <p className="opacity-90">{activeCase.phases[phaseIdx].situationNarrative}</p>
          </div>

          <h3 className="font-bold text-base">{activeCase.phases[phaseIdx].question}</h3>

          <div className="space-y-3">
            {activeCase.phases[phaseIdx].options.map((opt, idx) => {
              const isSelected = chosenOpt === idx;
              let style = 'border-slate-200 dark:border-slate-700 hover:border-emerald-500';
              if (chosenOpt !== null) {
                if (opt.isOptimal) {
                  style = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30';
                } else if (isSelected) {
                  style = 'border-rose-600 bg-rose-50 dark:bg-rose-950/30';
                }
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition space-y-2 ${style}`}
                >
                  <div className="text-xs md:text-sm font-semibold">{opt.label}</div>
                  {chosenOpt !== null && (isSelected || opt.isOptimal) && (
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700 text-xs space-y-1">
                      <div className="font-bold">
                        {opt.isOptimal ? '✓ Decisión Clínica Óptima (+10 pts)' : `✗ Decisión con Riesgo (${opt.points} pts)`}
                      </div>
                      <p>{opt.feedback}</p>
                      {opt.competenceAlert && (
                        <p className="text-rose-700 dark:text-rose-400 font-bold flex items-center gap-1">
                          <AlertOctagon className="w-3.5 h-3.5" /> Límite competencial TCAE: {opt.competenceAlert}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {chosenOpt !== null && (
            <div className="flex justify-end">
              <button
                onClick={nextPhase}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
              >
                {phaseIdx + 1 < activeCase.phases.length
                  ? 'Avanzar a la siguiente fase →'
                  : 'Ver Evaluación Final y Comunicación SBAR →'}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'casos' && activeCase && finishedCase && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold">
                SIMULACIÓN COMPLETADA
              </span>
              <h2 className="text-xl font-extrabold mt-2">
                Puntuación Clínica Obtenida:{' '}
                {Math.max(0, phaseScores.reduce((a, b) => a + b, 0))} / {activeCase.phases.length * 10} puntos
              </h2>
            </div>
            <button
              onClick={() => setActiveCase(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
            >
              <RotateCcw className="w-4 h-4" /> Volver al Catálogo de Casos
            </button>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-600 text-xs md:text-sm space-y-1.5">
            <div className="font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4" /> Modelo Oficial de Comunicación SBAR / IDEAS a Enfermería:
            </div>
            <p>{activeCase.nursingHandoverSBAR}</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="font-bold">Repasar temas vinculados:</span>
            {activeCase.relatedTopics.map((tid) => (
              <Link
                key={tid}
                to={`/temario?tema=${tid}`}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold underline"
              >
                Ir al Tema {tid}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PROCEDURAL STEP ORDERING */}
      {tab === 'procedimientos' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
            <h2 className="font-extrabold text-base">Selecciona Técnica TCAE</h2>
            {PROCEDURE_ORDER_EXERCISES.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => loadProcedure(idx)}
                className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition ${
                  selectedProcIdx === idx
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div>{p.epigraphId}</div>
                <div className="mt-0.5">{p.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {currentProc.epigraphId} · Ejercicio Dinámico de Secuencia
              </span>
              <h2 className="text-lg font-extrabold">{currentProc.title}</h2>
              <p className="text-xs opacity-80 mt-0.5">{currentProc.description}</p>
            </div>

            <div className="space-y-2">
              {shuffledSteps.map((step, idx) => {
                const isRightPos = step === currentProc.orderedSteps[idx];
                return (
                  <div
                    key={step}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs md:text-sm ${
                      procChecked
                        ? isRightPos
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
                          : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}.º
                      </span>
                      <span className="font-medium">{step}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        disabled={idx === 0}
                        onClick={() => moveStep(idx, -1)}
                        className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 disabled:opacity-30"
                        aria-label="Subir paso"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        disabled={idx === shuffledSteps.length - 1}
                        onClick={() => moveStep(idx, 1)}
                        className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 disabled:opacity-30"
                        aria-label="Bajar paso"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => loadProcedure(selectedProcIdx)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold"
              >
                Desordenar de nuevo
              </button>
              <button
                onClick={() => {
                  setProcChecked(true);
                  registerStudyActivityToday();
                }}
                className="px-5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
              >
                Comprobar Orden Oficial SAS
              </button>
            </div>

            {procChecked && (
              <div
                className={`p-4 rounded-xl text-xs md:text-sm ${
                  isProcSolved
                    ? 'bg-emerald-100 text-emerald-950 border border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-100 dark:border-emerald-600'
                    : 'bg-amber-50 text-amber-950 border border-amber-300 dark:bg-amber-950/70 dark:text-amber-100 dark:border-amber-600'
                }`}
              >
                <div className="font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {isProcSolved
                    ? '¡Secuencia exacta! Dominas el procedimiento paso a paso.'
                    : 'Algunos pasos están fuera de su posición (marcados en rojo). Ajusta con las flechas.'}
                </div>
                <p className="mt-1">
                  <strong>Regla mnemotécnica SAS:</strong> {currentProc.clinicalTip}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
