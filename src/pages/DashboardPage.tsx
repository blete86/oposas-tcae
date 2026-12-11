import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Award,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Calendar,
  Pin,
  ArrowRight,
  Layers,
  Play,
  GraduationCap,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import { db } from '../db/database';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { useAppStore } from '../store/useAppStore';
import { ResetProgressModal } from '../components/ResetProgressModal';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { cutoffScore100, targetExamDate, studyStreakDays, themeMode } = useAppStore();
  const [resetOpen, setResetOpen] = useState(false);

  const attempts = useLiveQuery(() => db.examAttempts.orderBy('date').toArray(), []) || [];
  const topicProgress = useLiveQuery(() => db.topicProgress.toArray(), []) || [];
  const pinnedNotes =
    useLiveQuery(
      () => db.highlights.filter((h) => h.pinnedToDashboard).toArray(),
      []
    ) || [];
  const dueFlashcards =
    useLiveQuery(() => {
      const now = new Date().toISOString();
      return db.flashcards.where('nextReviewDate').belowOrEqual(now).count();
    }, []) ?? 0;

  // Compute Failure Heatmap by Epigraph
  const weakEpigraphs = useMemo(() => {
    const stats: Record<
      string,
      { epigraphId: string; topicId: number; wrong: number; falseHits: number; total: number }
    > = {};
    for (const att of attempts) {
      for (const ans of att.answers) {
        if (!stats[ans.epigraphId]) {
          stats[ans.epigraphId] = {
            epigraphId: ans.epigraphId,
            topicId: ans.topicId,
            wrong: 0,
            falseHits: 0,
            total: 0,
          };
        }
        stats[ans.epigraphId].total += 1;
        if (!ans.isCorrect && ans.selectedIndex !== null) {
          stats[ans.epigraphId].wrong += 1;
        } else if (ans.isCorrect && (ans.confidence === 'azar' || ans.confidence === 'duda')) {
          stats[ans.epigraphId].falseHits += 1;
        }
      }
    }
    return Object.values(stats)
      .filter((s) => s.wrong > 0 || s.falseHits > 0)
      .sort((a, b) => b.wrong * 2 + b.falseHits - (a.wrong * 2 + a.falseHits))
      .slice(0, 5);
  }, [attempts]);

  const avgScore100 = useMemo(() => {
    if (attempts.length === 0) return 0;
    const sum = attempts.reduce((acc, a) => acc + a.score100, 0);
    return Number((sum / attempts.length).toFixed(1));
  }, [attempts]);

  const daysUntilExam = useMemo(() => {
    const diff = new Date(targetExamDate).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [targetExamDate]);

  const studiedTopicsCount = topicProgress.filter((t) => t.status !== 'sin_empezar').length;
  const chartData = attempts.slice(-10).map((a, idx) => ({
    name: `#${idx + 1}`,
    notaSAS: a.score100,
    corte: cutoffScore100,
  }));

  const isDark = themeMode === 'oscuro';
  const isAcademia = themeMode === 'academia';
  const isMinimal = themeMode === 'minimalista';

  return (
    <div className="space-y-6">
      {/* Theme-Adaptive Hero / Header Section */}
      {isAcademia ? (
        <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800 text-white p-6 md:p-8 shadow-xl space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-indigo-950 px-3 py-1 rounded-full">
                <GraduationCap className="w-4 h-4" /> Campus Virtual · Curso OEP TCAE Andalucía
              </span>
              <h1 className="text-2xl md:text-3xl font-black">
                Bienvenido/a a tu Aula de Alto Rendimiento
              </h1>
              <p className="text-indigo-100 text-xs md:text-sm max-w-2xl">
                Itinerario guiado sobre los 29 temas oficiales del BOJA n.º 153: estudia las videoláminas y esquemas, entrena en el simulador oficial 75+3 y consolida tu memoria con repetición espaciada.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => navigate('/temario')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-400 text-indigo-950 font-black text-xs md:text-sm shadow hover:bg-amber-300 transition"
              >
                <BookOpen className="w-4 h-4" /> Entrar a las Aulas (29 Temas)
              </button>
              <button
                onClick={() => navigate('/entrenamiento')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-indigo-950 font-extrabold text-xs md:text-sm shadow hover:bg-indigo-50 transition"
              >
                <Play className="w-4 h-4" /> Lanzar Simulacro SAS
              </button>
            </div>
          </div>

          {/* Academy Quick Modules Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/15 text-xs">
            <button
              onClick={() => navigate('/supuestos')}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-left transition flex items-center gap-2.5"
            >
              <Stethoscope className="w-5 h-5 text-amber-300 shrink-0" />
              <div>
                <div className="font-extrabold">Taller Práctico</div>
                <div className="text-[11px] text-indigo-200">7 Casos Clínicos SAS</div>
              </div>
            </button>
            <button
              onClick={() => navigate('/tarjetas')}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-left transition flex items-center gap-2.5"
            >
              <Layers className="w-5 h-5 text-emerald-300 shrink-0" />
              <div>
                <div className="font-extrabold">Mazo SM-2</div>
                <div className="text-[11px] text-indigo-200">{dueFlashcards} tarjetas hoy</div>
              </div>
            </button>
            <button
              onClick={() => navigate('/planificador')}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-left transition flex items-center gap-2.5"
            >
              <Calendar className="w-5 h-5 text-sky-300 shrink-0" />
              <div>
                <div className="font-extrabold">Calendario</div>
                <div className="text-[11px] text-indigo-200">Faltan {daysUntilExam} días</div>
              </div>
            </button>
            <button
              onClick={() => setResetOpen(true)}
              className="p-3 rounded-2xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-300/30 text-left transition flex items-center gap-2.5"
            >
              <RotateCcw className="w-5 h-5 text-rose-200 shrink-0" />
              <div>
                <div className="font-extrabold">Nueva Vuelta</div>
                <div className="text-[11px] text-rose-100">Resetear avances</div>
              </div>
            </button>
          </div>
        </div>
      ) : isMinimal ? (
        <div className="pb-5 border-b border-neutral-300 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
              Servicio Andaluz de Salud · BOJA n.º 153
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mt-1">
              Resumen de Preparación TCAE
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigate('/temario')}
              className="px-4 py-2 rounded border border-neutral-900 bg-neutral-900 text-white text-xs font-semibold"
            >
              Abrir Temario
            </button>
            <button
              onClick={() => navigate('/entrenamiento')}
              className="px-4 py-2 rounded border border-neutral-400 bg-white text-neutral-900 text-xs font-semibold hover:bg-neutral-100"
            >
              Hacer Test
            </button>
            <button
              onClick={() => setResetOpen(true)}
              className="px-3 py-2 rounded border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Resetear
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white p-6 shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
              Servicio Andaluz de Salud · OEP TCAE Andalucía
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold mt-2">
              Panel de Alto Rendimiento del Opositor
            </h1>
            <p className="text-emerald-100 text-sm mt-1 max-w-2xl">
              Entrenamiento adaptado al BOJA n.º 153 (29 temas) y cuestionario oficial SAS sobre 100 puntos. Tus datos y apuntes privados viven localmente en tu dispositivo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/entrenamiento')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-950 font-bold text-sm shadow hover:bg-emerald-50 transition"
            >
              <Play className="w-4 h-4" /> Configurar Test / Simulacro
            </button>
            <button
              onClick={() => navigate('/temario')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/40 border border-white/25 text-white font-semibold text-sm hover:bg-emerald-950/60 transition"
            >
              <BookOpen className="w-4 h-4" /> Estudiar Temario
            </button>
            <button
              onClick={() => setResetOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs shadow transition"
              title="Borrar todos los avances de estudio"
            >
              <RotateCcw className="w-4 h-4" /> Reset Avances
            </button>
          </div>
        </div>
      )}

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>NOTA MEDIA SAS (0-100)</span>
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold mt-2">
            {attempts.length ? `${avgScore100} pts` : '—'}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Corte objetivo: {cutoffScore100} pts ({attempts.length} test realizados)
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>TEMARIO BOJA (29 TEMAS)</span>
            <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold mt-2">
            {studiedTopicsCount} / 29
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            {CATALOG_29_TOPICS.filter((t) => t.hasFullContent).length} temas desarrollados + catálogo BOJA
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>TARJETAS HOY (SM-2)</span>
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold mt-2">{dueFlashcards}</div>
          <Link to="/tarjetas" className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-1 inline-block">
            Repasar memoria espaciada →
          </Link>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>CUENTA ATRÁS & RACHA</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl md:text-3xl font-extrabold mt-2">{daysUntilExam} días</div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> Racha: {studyStreakDays} día(s) seguidos
          </div>
        </div>
      </div>

      {/* Main 2-column Intelligence Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Failure Heatmap & Smart Study Proposal */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                Mapa de Calor: Epígrafes con más Fallos y Falsos Aciertos
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Detecta automáticamente tanto tus errores directos como las preguntas acertadas por azar o duda.
              </p>
            </div>
          </div>

          {weakEpigraphs.length === 0 ? (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-950 dark:text-emerald-100">
              <p className="font-semibold">
                Propuesta inteligente de estudio para empezar hoy:
              </p>
              <ul className="mt-2 space-y-1.5 text-xs md:text-sm">
                <li>• 1. Estudia el <strong>Tema 15 (IRAS, Lavado de Manos y EPIs)</strong> o el <strong>Tema 1 (Constitución y Art. 43 Salud)</strong> con sus láminas de Visual Thinking.</li>
                <li>• 2. Realiza tu primer test marcando tu nivel de confianza (Seguro / Duda / Azar) para activar el Mapa de Calor quirúrgico.</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-2.5">
              {weakEpigraphs.map((item) => {
                const topic = CATALOG_29_TOPICS.find((t) => t.id === item.topicId);
                return (
                  <div
                    key={item.epigraphId}
                    className="p-3.5 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/35 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-xs font-bold rounded bg-rose-600 text-white">
                          {item.epigraphId}
                        </span>
                        <span className="font-semibold text-sm">
                          {topic ? topic.title : `Tema ${item.topicId}`}
                        </span>
                      </div>
                      <div className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                        Fallos reales: <strong>{item.wrong}</strong> · Aciertos con duda/azar:{' '}
                        <strong>{item.falseHits}</strong> (de {item.total} intentos)
                      </div>
                    </div>
                    <Link
                      to={`/temario?tema=${item.topicId}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-bold hover:bg-rose-800"
                    >
                      Repasar epígrafe <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          {/* Evolution Chart */}
          {chartData.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold mb-3">Evolución de Puntuación SAS (Escala 0 - 100 puntos)</h3>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      stroke={isDark ? '#94a3b8' : '#475569'}
                    />
                    <YAxis
                      domain={[0, 100]}
                      fontSize={12}
                      stroke={isDark ? '#94a3b8' : '#475569'}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#0f172a' : '#ffffff',
                        color: isDark ? '#f8fafc' : '#0f172a',
                        borderColor: isDark ? '#334155' : '#cbd5e1',
                        borderRadius: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="notaSAS"
                      name="Nota SAS (sobre 100)"
                      stroke={isAcademia ? '#4f46e5' : '#059669'}
                      fill={isAcademia ? '#6366f1' : '#10b981'}
                      fillOpacity={0.25}
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Pinned Post-its & Mnemonics */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Pin className="w-5 h-5 text-amber-500" />
            Mis Post-its y Subrayados Fijados
          </h2>
          {pinnedNotes.length === 0 ? (
            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-950 dark:text-amber-100 space-y-2">
              <p className="font-semibold">Aún no has fijado ningún post-it.</p>
              <p className="opacity-90">
                Selecciona cualquier frase mientras estudias un tema en el visor para subrayarla en amarillo, verde o rosa, convertirla en tarjeta o fijarla aquí.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {pinnedNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-3 rounded-xl border-l-4 border-amber-500 bg-amber-50/90 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs space-y-1"
                >
                  <div className="font-bold text-amber-900 dark:text-amber-300 flex justify-between">
                    <span>{note.epigraphId}</span>
                    <Link to={`/temario?tema=${note.topicId}`} className="underline">
                      Abrir tema
                    </Link>
                  </div>
                  <p className="italic font-medium">“{note.selectedText}”</p>
                  {note.note && <p className="opacity-90 pt-1">{note.note}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ResetProgressModal isOpen={resetOpen} onClose={() => setResetOpen(false)} />
    </div>
  );
};
