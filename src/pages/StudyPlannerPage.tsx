import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Calendar, CheckCircle2, RefreshCw, Sparkles, Clock } from 'lucide-react';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { db } from '../db/database';
import { useAppStore } from '../store/useAppStore';

export const StudyPlannerPage: React.FC = () => {
  const {
    targetExamDate,
    setTargetExamDate,
    dailyMinutesGoal,
  } = useAppStore();
  const [minutesPerDay, setMinutesPerDay] = useState(dailyMinutesGoal || 90);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(6);
  const [prioritizeFailures, setPrioritizeFailures] = useState(true);

  const progress = useLiveQuery(() => db.topicProgress.toArray(), []) || [];
  const attempts = useLiveQuery(() => db.examAttempts.toArray(), []) || [];

  const topicFailureMap = useMemo(() => {
    const map: Record<number, number> = {};
    for (const att of attempts) {
      for (const ans of att.answers) {
        if (!ans.isCorrect && ans.selectedIndex !== null) {
          map[ans.topicId] = (map[ans.topicId] || 0) + 1;
        }
      }
    }
    return map;
  }, [attempts]);

  const progressMap = useMemo(() => {
    const m: Record<number, string> = {};
    progress.forEach((p) => {
      m[p.topicId] = p.status;
    });
    return m;
  }, [progress]);

  // Dynamic Auto-Rebalancing Schedule: distributes non-mastered topics starting from TODAY
  // so missed past days never pile up as impossible debt!
  const generatedSchedule = useMemo(() => {
    const pendingTopics = [...CATALOG_29_TOPICS]
      .filter((t) => progressMap[t.id] !== 'dominado')
      .sort((a, b) => {
        if (prioritizeFailures) {
          const fa = topicFailureMap[a.id] || 0;
          const fb = topicFailureMap[b.id] || 0;
          if (fb !== fa) return fb - fa;
        }
        const sa = progressMap[a.id] ? 1 : 0;
        const sb = progressMap[b.id] ? 1 : 0;
        if (sa !== sb) return sa - sb; // Unstarted topics first
        return a.id - b.id;
      });

    const items: {
      dateStr: string;
      dayLabel: string;
      taskType: 'estudio_tema' | 'simulacro_repaso';
      topicId?: number;
      code?: string;
      title: string;
      minutes: number;
      fails: number;
      status: string;
    }[] = [];

    const cursor = new Date();
    let studyDayCounter = 0;

    for (const topic of pendingTopics) {
      // Advance cursor skipping rest days (e.g., Sunday if daysPerWeek === 6, Saturday+Sunday if 5)
      while (
        (daysPerWeek <= 6 && cursor.getDay() === 0) ||
        (daysPerWeek <= 5 && cursor.getDay() === 6)
      ) {
        cursor.setDate(cursor.getDate() + 1);
      }

      const dateStr = cursor.toISOString().slice(0, 10);
      const dayLabel = cursor.toLocaleDateString('es-ES', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
      });

      items.push({
        dateStr,
        dayLabel,
        taskType: 'estudio_tema',
        topicId: topic.id,
        code: topic.code,
        title: topic.title,
        minutes: minutesPerDay,
        fails: topicFailureMap[topic.id] || 0,
        status: progressMap[topic.id] || 'sin_empezar',
      });

      studyDayCounter++;
      cursor.setDate(cursor.getDate() + 1);

      // Every 5 topics insert a dedicated SAS Simulation + Spaced Repetition consolidation day
      if (studyDayCounter % 5 === 0) {
        while (
          (daysPerWeek <= 6 && cursor.getDay() === 0) ||
          (daysPerWeek <= 5 && cursor.getDay() === 6)
        ) {
          cursor.setDate(cursor.getDate() + 1);
        }
        items.push({
          dateStr: cursor.toISOString().slice(0, 10),
          dayLabel: cursor.toLocaleDateString('es-ES', {
            weekday: 'short',
            day: '2-digit',
            month: 'short',
          }),
          taskType: 'simulacro_repaso',
          title: ' Consolidación: Simulacro SAS (75 preg.) + Repaso Tarjetas SM-2 y Fallos',
          minutes: 120,
          fails: 0,
          status: 'programado',
        });
        cursor.setDate(cursor.getDate() + 1);
      }
    }

    return items;
  }, [daysPerWeek, minutesPerDay, prioritizeFailures, progressMap, topicFailureMap]);

  const toggleMastered = async (topicId: number) => {
    const current = await db.topicProgress.get(topicId);
    const nextStatus = current?.status === 'dominado' ? 'en_repaso' : 'dominado';
    await db.topicProgress.put({
      topicId,
      status: nextStatus,
      lastStudiedAt: new Date().toISOString(),
      readCount: (current?.readCount || 0) + 1,
    });
  };

  const masteredCount = progress.filter((p) => p.status === 'dominado').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Calendar className="w-7 h-7 text-emerald-600" />
          Planificador Inteligente y Reajustable (29 Temas SAS)
        </h1>
        <p className="text-xs md:text-sm opacity-80">
          Reorganiza automáticamente tu calendario desde hoy sin acumular tareas imposibles si un día no puedes estudiar, priorizando tus temas con más fallos.
        </p>
      </div>

      {/* Planner Config Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold uppercase opacity-75 mb-1">
            Fecha estimada Examen SAS
          </label>
          <input
            type="date"
            value={targetExamDate}
            onChange={(e) => setTargetExamDate(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase opacity-75 mb-1">
            Tiempo diario disponible (min)
          </label>
          <input
            type="number"
            min={30}
            max={480}
            step={15}
            value={minutesPerDay}
            onChange={(e) => setMinutesPerDay(Number(e.target.value))}
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase opacity-75 mb-1">
            Días de estudio por semana
          </label>
          <select
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(Number(e.target.value))}
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          >
            <option value={5}>5 días/sem (Descanso Sáb-Dom)</option>
            <option value={6}>6 días/sem (Descanso Domingo)</option>
            <option value={7}>7 días/sem (Intensivo recta final)</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-xs font-bold p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 cursor-pointer">
          <input
            type="checkbox"
            checked={prioritizeFailures}
            onChange={(e) => setPrioritizeFailures(e.target.checked)}
          />
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          Priorizar temas con fallos
        </label>
      </div>

      {/* Mastery Overview */}
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span>
          Temas marcados como <strong>DOMINADOS</strong>: <strong>{masteredCount} de 29</strong> (los temas dominados salen de la cola diaria y pasan a repaso espaciado).
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
          <RefreshCw className="w-3.5 h-3.5" /> Reajuste dinámico diario activo
        </span>
      </div>

      {/* Schedule Timeline Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-emerald-900 text-white">
                <th className="p-3.5 font-bold">Fecha</th>
                <th className="p-3.5 font-bold">Sesión Planificada</th>
                <th className="p-3.5 font-bold">Duración</th>
                <th className="p-3.5 font-bold">Estado / Alertas</th>
                <th className="p-3.5 font-bold text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              {generatedSchedule.map((row, idx) => (
                <tr
                  key={`${row.dateStr}-${idx}`}
                  className={`border-b border-slate-200 dark:border-slate-800 ${
                    row.taskType === 'simulacro_repaso'
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/30 font-semibold'
                      : 'odd:bg-white even:bg-slate-50/60 dark:odd:bg-slate-900 dark:even:bg-slate-800/40'
                  }`}
                >
                  <td className="p-3.5 whitespace-nowrap font-bold capitalize">{row.dayLabel}</td>
                  <td className="p-3.5">
                    {row.code ? (
                      <div>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-xs font-extrabold mr-2">
                          {row.code}
                        </span>
                        <span className="font-semibold">{row.title}</span>
                      </div>
                    ) : (
                      <span className="text-indigo-800 dark:text-indigo-300 font-bold">
                        ★ {row.title}
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 opacity-80">
                      <Clock className="w-3.5 h-3.5" /> {row.minutes} min
                    </span>
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    {row.fails > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 text-xs font-bold">
                        Prioritario ({row.fails} fallos)
                      </span>
                    ) : (
                      <span className="uppercase text-xs opacity-75">{row.status.replace('_', ' ')}</span>
                    )}
                  </td>
                  <td className="p-3.5 whitespace-nowrap text-right space-x-2">
                    {row.topicId ? (
                      <>
                        <Link
                          to={`/temario?tema=${row.topicId}`}
                          className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-bold"
                        >
                          Estudiar
                        </Link>
                        <button
                          onClick={() => toggleMastered(row.topicId!)}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1"
                          title="Marcar tema como dominado"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Dominado
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/entrenamiento"
                        className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                      >
                        Ir a Simulacro
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
