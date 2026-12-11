import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  Award,
  Layers,
  Activity,
  FolderLock,
  Settings,
  Flame,
  Eye,
  EyeOff,
  Menu,
  X,
  Bot,
  Bell,
  Stethoscope,
  Calendar,
  Cloud,
  RefreshCw,
  RotateCcw,
  GraduationCap,
  Timer,
  Play,
  Pause,
  Sparkles,
} from 'lucide-react';
import { syncTwoWayWithGist } from '../services/gistSyncService';
import { useAppStore } from '../store/useAppStore';
import { ThemeMode } from '../types/domain';
import { db } from '../db/database';
import { ResetProgressModal } from './ResetProgressModal';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard SAS', shortLabel: 'Campus', icon: LayoutDashboard },
  { to: '/temario', label: 'Temario (29 Temas)', shortLabel: 'Aulas', icon: BookOpen },
  { to: '/entrenamiento', label: 'Test y Simulacros', shortLabel: 'Simulador', icon: CheckSquare },
  { to: '/supuestos', label: 'Supuestos y Técnicas', shortLabel: 'Casos', icon: Stethoscope },
  { to: '/planificador', label: 'Planificador Estudio', shortLabel: 'Mi Plan', icon: Calendar },
  { to: '/tarjetas', label: 'Tarjetas SM-2', shortLabel: 'Flashcards', icon: Layers },
  { to: '/laboratorio', label: 'Escalas y Baremo', shortLabel: 'Escalas', icon: Activity },
  { to: '/tutor', label: 'Tutor IA (Opcional)', shortLabel: 'Tutor IA', icon: Bot },
  { to: '/biblioteca', label: 'Biblioteca y Admin', shortLabel: 'Recursos', icon: FolderLock },
  { to: '/actualizaciones', label: 'Radar BOJA / BOE', shortLabel: 'BOJA', icon: Bell },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    themeMode,
    setThemeMode,
    fontSizeScale,
    setFontSizeScale,
    focusMode,
    toggleFocusMode,
    studyStreakDays,
    githubGistTokenLocal,
    githubGistIdLocal,
    lastGistSyncAt,
    setGithubGistConfig,
  } = useAppStore();

  const navigate = useNavigate();
  const [syncingHeader, setSyncingHeader] = useState(false);
  const [syncToast, setSyncToast] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  // Academy Pomodoro Timer state (for 'academia' LMS Campus rail)
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoBreakMode, setPomoBreakMode] = useState(false);

  // Live student metrics for Academy Campus Header & Student Rail
  const topicProgress = useLiveQuery(() => db.topicProgress.toArray(), []) || [];
  const attempts = useLiveQuery(() => db.examAttempts.toArray(), []) || [];
  const dueCardsCount =
    useLiveQuery(() => {
      const now = new Date().toISOString();
      return db.flashcards.where('nextReviewDate').belowOrEqual(now).count();
    }, []) ?? 0;

  const studiedCount = topicProgress.filter((t) => t.status !== 'sin_empezar').length;
  const masteredCount = topicProgress.filter((t) => t.status === 'dominado').length;
  const coursePct = Math.round((studiedCount / 29) * 100);
  const avgScore =
    attempts.length > 0
      ? Number((attempts.reduce((acc, a) => acc + a.score100, 0) / attempts.length).toFixed(1))
      : null;

  // CRITICAL: Sync .dark class & data-theme attribute onto <html> so Tailwind dark:* and native controls never clash
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'oscuro') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  // Pomodoro tick effect
  useEffect(() => {
    if (!pomoRunning) return;
    const t = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [pomoRunning]);

  const handleQuickHeaderSync = async () => {
    if (!githubGistTokenLocal) {
      navigate('/biblioteca?tab=nube_gist');
      return;
    }
    setSyncingHeader(true);
    setSyncToast('');
    const res = await syncTwoWayWithGist(githubGistTokenLocal, githubGistIdLocal);
    setSyncingHeader(false);
    if (res.ok) {
      setGithubGistConfig({ gistId: res.gistId, lastSyncAt: res.syncedAt });
    }
    setSyncToast(res.message);
    setTimeout(() => setSyncToast(''), 4500);
  };

  const fontScaleClass =
    fontSizeScale === 'muy_grande'
      ? 'text-lg'
      : fontSizeScale === 'grande'
      ? 'text-base md:text-[17px]'
      : 'text-sm md:text-base';

  const pomoMin = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
  const pomoSec = String(pomoSeconds % 60).padStart(2, '0');

  // Shared Appearance & Reset Drawer Banner
  const renderPreferencesPanel = () => {
    if (!showPrefs) return null;
    return (
      <div
        className={`no-print border-b px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-4 ${
          themeMode === 'oscuro'
            ? 'bg-slate-900 text-slate-100 border-slate-800'
            : themeMode === 'academia'
            ? 'bg-indigo-50 text-indigo-950 border-indigo-200'
            : themeMode === 'minimalista'
            ? 'bg-stone-100 text-neutral-900 border-neutral-300'
            : 'bg-slate-100 text-slate-900 border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase opacity-75 mr-1">
            Arquitectura y Apariencia:
          </span>
          {(
            [
              ['sanitario', 'Estación Clínica SAS'],
              ['academia', 'Academia Moderna (Campus)'],
              ['minimalista', 'Editorial Minimalista'],
              ['oscuro', 'Oscuro Nocturno'],
            ] as [ThemeMode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              onClick={() => setThemeMode(m)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                themeMode === m
                  ? m === 'academia'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : m === 'minimalista'
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:opacity-90'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold uppercase opacity-75">Letra:</span>
            {(
              [
                ['normal', 'A'],
                ['grande', 'A+'],
                ['muy_grande', 'A++'],
              ] as const
            ).map(([sz, lbl]) => (
              <button
                key={sz}
                onClick={() => setFontSizeScale(sz)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                  fontSizeScale === sz
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-700 transition shadow-sm"
            title="Borrar todos los avances de estudio con código de confirmación"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Resetear Avances</span>
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // LAYOUT ARCHITECTURE 1: ACADEMIA MODERNA (Online Opposition Academy LMS)
  // Top Campus Header + Horizontal Classroom Pill Bar + Right Student Widget Rail + Mobile Bottom Bar
  // ============================================================================
  if (themeMode === 'academia') {
    return (
      <div
        data-theme="academia"
        className={`min-h-screen flex flex-col bg-[#f3f1ff] text-slate-900 pb-16 md:pb-0 ${fontScaleClass}`}
      >
        {/* Academy Campus Top Brand Bar */}
        <header className="no-print sticky top-0 z-40 bg-gradient-to-r from-indigo-950 via-indigo-900 to-violet-900 text-white shadow-lg">
          <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20"
                aria-label="Abrir menú del campus"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-indigo-950 flex items-center justify-center shadow-md">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-black tracking-tight text-base md:text-lg leading-none flex items-center gap-2">
                    <span>Academia OpoSAS</span>
                    <span className="hidden sm:inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-400 text-indigo-950">
                      Campus TCAE
                    </span>
                  </div>
                  <div className="text-[11px] text-indigo-200 mt-1">
                    Aula Virtual Oposiciones SAS · Convocatoria BOJA 29 Temas
                  </div>
                </div>
              </Link>
            </div>

            {/* Center Student Progress Pill (Desktop) */}
            {!focusMode && (
              <div className="hidden xl:flex items-center gap-4 bg-white/10 border border-white/15 px-4 py-2 rounded-2xl text-xs">
                <div className="w-36">
                  <div className="flex justify-between text-[11px] font-bold text-indigo-100 mb-1">
                    <span>Avance Curso</span>
                    <span>{coursePct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-indigo-950 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
                      style={{ width: `${coursePct}%` }}
                    />
                  </div>
                </div>
                <div className="h-6 w-px bg-white/20" />
                <div className="font-bold">
                  <span className="text-amber-300">🔥 {studyStreakDays}d</span> racha
                </div>
                <div className="h-6 w-px bg-white/20" />
                <div className="font-bold">
                  Media: <span className="text-emerald-300">{avgScore !== null ? `${avgScore} pts` : '—'}</span>
                </div>
              </div>
            )}

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleQuickHeaderSync}
                disabled={syncingHeader}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 border border-white/20 transition"
              >
                {syncingHeader ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
                <span className="hidden sm:inline">
                  {githubGistTokenLocal ? 'Sync Campus' : 'Conectar Nube'}
                </span>
              </button>

              <button
                onClick={() => setResetModalOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/90 hover:bg-rose-600 text-white transition"
                title="Reiniciar avances de estudio"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Reset</span>
              </button>

              <button
                onClick={toggleFocusMode}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 transition"
                title="Modo Aula Sin Distracciones"
              >
                {focusMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setShowPrefs(!showPrefs)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-400 text-indigo-950 hover:bg-amber-300 transition shadow"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Apariencia</span>
              </button>
            </div>
          </div>

          {/* Horizontal Academy Classroom Pill Tabs (Desktop) */}
          {!focusMode && (
            <nav
              aria-label="Aulas del Campus"
              className="hidden md:block bg-indigo-950/60 border-t border-white/10 backdrop-blur"
            >
              <div className="max-w-[1440px] mx-auto px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
                {NAV_ITEMS.map(({ to, shortLabel, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                        isActive
                          ? 'bg-white text-indigo-950 shadow-sm'
                          : 'text-indigo-100 hover:bg-white/10'
                      }`
                    }
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{shortLabel}</span>
                  </NavLink>
                ))}
              </div>
            </nav>
          )}

          {/* Mobile Dropdown Menu inside Academy mode */}
          {mobileOpen && (
            <div className="md:hidden bg-indigo-950 border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-2">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold ${
                      isActive ? 'bg-amber-400 text-indigo-950' : 'bg-white/10 text-indigo-100'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </NavLink>
              ))}
            </div>
          )}
        </header>

        {renderPreferencesPanel()}

        {syncToast && (
          <div className="no-print bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 text-center shadow">
            {syncToast}
          </div>
        )}

        {/* 2-Column Academy Campus Body: Main Classroom + Right Student Mentor Widget Rail */}
        <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 md:px-6 py-6 grid grid-cols-1 xl:grid-cols-[1fr_290px] gap-6 items-start">
          <main className="min-w-0">{children}</main>

          {!focusMode && (
            <aside className="no-print hidden xl:flex flex-col gap-4 sticky top-32">
              {/* Pomodoro Study Timer Widget */}
              <div className="p-5 rounded-3xl bg-gradient-to-br from-indigo-900 to-violet-900 text-white shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <Timer className="w-4 h-4" /> Reloj de Estudio
                  </span>
                  <button
                    onClick={() => {
                      const nextBreak = !pomoBreakMode;
                      setPomoBreakMode(nextBreak);
                      setPomoRunning(false);
                      setPomoSeconds(nextBreak ? 5 * 60 : 25 * 60);
                    }}
                    className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25"
                  >
                    {pomoBreakMode ? 'Descanso 5m' : 'Pomodoro 25m'}
                  </button>
                </div>
                <div className="text-3xl font-black font-mono text-center tracking-wider py-1">
                  {pomoMin}:{pomoSec}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPomoRunning(!pomoRunning)}
                    className="py-2 rounded-xl bg-amber-400 text-indigo-950 font-extrabold text-xs inline-flex items-center justify-center gap-1"
                  >
                    {pomoRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {pomoRunning ? 'Pausar' : 'Iniciar'}
                  </button>
                  <button
                    onClick={() => {
                      setPomoRunning(false);
                      setPomoSeconds(pomoBreakMode ? 5 * 60 : 25 * 60);
                    }}
                    className="py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>

              {/* Student Dossier Card */}
              <div className="p-5 rounded-3xl bg-white border border-indigo-100 shadow-sm space-y-3 text-xs">
                <div className="font-extrabold text-sm text-indigo-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" /> Expediente del Alumno
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Temas vistos:</span>
                    <strong className="text-indigo-950">{studiedCount} / 29</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Temas dominados:</span>
                    <strong className="text-emerald-700">{masteredCount} / 29</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Simulacros hechos:</span>
                    <strong className="text-indigo-950">{attempts.length}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Flashcards hoy:</span>
                    <strong className="text-amber-700">{dueCardsCount} pendientes</strong>
                  </div>
                </div>
                <div className="pt-2 border-t border-indigo-100 flex flex-col gap-2">
                  <button
                    onClick={() => navigate('/tarjetas')}
                    className="w-full py-2 rounded-xl bg-indigo-600 text-white font-extrabold hover:bg-indigo-700 transition"
                  >
                    Repasar Flashcards ({dueCardsCount})
                  </button>
                  <button
                    onClick={() => setResetModalOpen(true)}
                    className="w-full py-2 rounded-xl border border-rose-300 text-rose-700 font-bold hover:bg-rose-50 transition inline-flex items-center justify-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Resetear mis avances
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Native-Style Mobile Bottom Tab Bar in Academy Mode */}
        {!focusMode && (
          <nav
            aria-label="Navegación rápida móvil"
            className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-indigo-200 px-2 py-1.5 grid grid-cols-5 gap-1 shadow-lg"
          >
            {[
              NAV_ITEMS[0],
              NAV_ITEMS[1],
              NAV_ITEMS[2],
              NAV_ITEMS[3],
              NAV_ITEMS[5],
            ].map(({ to, shortLabel, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold ${
                    isActive ? 'text-indigo-700 bg-indigo-50' : 'text-slate-500'
                  }`
                }
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{shortLabel}</span>
              </NavLink>
            ))}
          </nav>
        )}

        <ResetProgressModal
          isOpen={resetModalOpen}
          onClose={() => setResetModalOpen(false)}
          onResetComplete={(s) => {
            setSyncToast(
              `Avances reiniciados a cero (${s.examsCleared} exámenes y ${s.highlightsCleared} notas borradas).`
            );
            setTimeout(() => setSyncToast(''), 4500);
          }}
        />
      </div>
    );
  }

  // ============================================================================
  // LAYOUT ARCHITECTURE 2: MINIMALISTA EDITORIAL (Paper & Ink Focused Reader)
  // No Left Sidebar · Ultra-clean Monochrome Top Editorial Bar · Centered max-w-4xl Column
  // ============================================================================
  if (themeMode === 'minimalista') {
    return (
      <div
        data-theme="minimalista"
        className={`min-h-screen flex flex-col bg-[#fafaf7] text-neutral-900 ${fontScaleClass}`}
      >
        <header className="no-print sticky top-0 z-30 bg-[#fafaf7]/95 backdrop-blur border-b border-neutral-300">
          <div className="max-w-5xl mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-1.5 rounded border border-neutral-300"
                aria-label="Menú"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
              <Link to="/" className="font-serif font-bold text-lg tracking-tight text-neutral-950">
                OpoSAS · Cuaderno TCAE
              </Link>
              <span className="hidden sm:inline text-xs text-neutral-500 border-l border-neutral-300 pl-3">
                {studiedCount}/29 temas · Racha {studyStreakDays}d
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleQuickHeaderSync}
                disabled={syncingHeader}
                className="px-2.5 py-1 rounded border border-neutral-300 text-xs font-medium hover:bg-neutral-200/60"
              >
                {syncingHeader ? 'Sync...' : 'Sync Nube'}
              </button>
              <button
                onClick={() => setResetModalOpen(true)}
                className="px-2.5 py-1 rounded border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50"
              >
                Reset
              </button>
              <button
                onClick={toggleFocusMode}
                className="px-2.5 py-1 rounded border border-neutral-300 text-xs font-medium hover:bg-neutral-200/60"
              >
                {focusMode ? 'Ver Menú' : 'Foco'}
              </button>
              <button
                onClick={() => setShowPrefs(!showPrefs)}
                className="px-3 py-1 rounded bg-neutral-900 text-white text-xs font-semibold"
              >
                Apariencia
              </button>
            </div>
          </div>

          {!focusMode && (
            <nav
              aria-label="Índice editorial"
              className={`${
                mobileOpen ? 'block' : 'hidden md:block'
              } border-t border-neutral-200 bg-stone-100/70`}
            >
              <div className="max-w-5xl mx-auto px-4 md:px-6 py-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                {NAV_ITEMS.map(({ to, shortLabel }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-1 transition ${
                        isActive
                          ? 'font-bold text-neutral-950 border-b-2 border-neutral-950'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`
                    }
                  >
                    {shortLabel}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}
        </header>

        {renderPreferencesPanel()}

        {syncToast && (
          <div className="no-print bg-neutral-900 text-white text-xs font-semibold px-4 py-2 text-center">
            {syncToast}
          </div>
        )}

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-6 py-8">{children}</main>

        <ResetProgressModal
          isOpen={resetModalOpen}
          onClose={() => setResetModalOpen(false)}
          onResetComplete={(s) => {
            setSyncToast(
              `Cuaderno reiniciado (${s.examsCleared} exámenes y ${s.highlightsCleared} notas eliminadas).`
            );
            setTimeout(() => setSyncToast(''), 4500);
          }}
        />
      </div>
    );
  }

  // ============================================================================
  // LAYOUT ARCHITECTURES 3 & 4: ESTACIÓN CLÍNICA SAS ('sanitario') & OSCURO NOCTURNO ('oscuro')
  // Clinical Sidebar Workstation + High-Contrast Dark Mode Support
  // ============================================================================
  const isDark = themeMode === 'oscuro';

  return (
    <div
      data-theme={themeMode}
      className={`min-h-screen flex flex-col md:flex-row ${
        isDark ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      } ${fontScaleClass}`}
    >
      {!focusMode && (
        <aside
          className={`no-print fixed md:static inset-y-0 left-0 z-40 w-68 md:w-64 shrink-0 border-r transition-transform duration-200 flex flex-col ${
            isDark
              ? 'bg-slate-900 text-slate-100 border-slate-800'
              : 'bg-emerald-900 text-emerald-50 border-emerald-800'
          } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        >
          <div className="p-5 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white font-black flex items-center justify-center shadow">
                +
              </div>
              <div>
                <div className="font-extrabold tracking-tight leading-none">OpoSAS · TCAE</div>
                <div className="text-[11px] opacity-75 mt-1">
                  {isDark ? 'Modo Nocturno OLED' : 'Estación Clínica SAS'}
                </div>
              </div>
            </div>
            <button
              className="md:hidden p-1.5 rounded-lg hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium transition ${
                    isActive
                      ? isDark
                        ? 'bg-emerald-600 text-white font-bold shadow-sm'
                        : 'bg-white/15 text-white font-semibold shadow-sm'
                      : 'text-slate-200/90 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-white/10 text-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Flame className="w-4 h-4 text-amber-400" /> Racha activa:
              </span>
              <span className="font-bold">{studyStreakDays} día(s)</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setResetModalOpen(true);
              }}
              className="w-full py-2 px-3 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Avances
            </button>
          </div>
        </aside>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`no-print sticky top-0 z-30 backdrop-blur border-b px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3 ${
            isDark
              ? 'bg-slate-900/95 text-slate-100 border-slate-800'
              : 'bg-white/95 text-slate-900 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            {!focusMode && (
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 rounded-lg border border-slate-300 dark:border-slate-700"
                aria-label="Abrir menú"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200">
              <Award className="w-3.5 h-3.5" /> BOJA n.º 153 (29 Temas) · Formato SAS 75+3
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleQuickHeaderSync}
              disabled={syncingHeader}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                githubGistTokenLocal
                  ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                  : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={
                lastGistSyncAt
                  ? `Última sincro Gist: ${new Date(lastGistSyncAt).toLocaleString('es-ES')}`
                  : 'Sincronizar avances PC / Móvil mediante GitHub Gist Secreto'
              }
            >
              {syncingHeader ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Cloud className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {syncingHeader
                  ? 'Sincronizando...'
                  : githubGistTokenLocal
                  ? 'Sincronizar Nube'
                  : 'Activar Sync PC/Móvil'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
              title="Reiniciar avances de estudio"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Reset Avances</span>
            </button>

            <button
              onClick={toggleFocusMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Activar/Desactivar Modo Concentración"
            >
              {focusMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {focusMode ? 'Salir Concentración' : 'Concentración'}
              </span>
            </button>

            <button
              onClick={() => setShowPrefs(!showPrefs)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition"
            >
              <Settings className="w-4 h-4" />
              <span>Apariencia</span>
            </button>
          </div>
        </header>

        {renderPreferencesPanel()}

        {syncToast && (
          <div className="no-print bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 text-center shadow">
            {syncToast}
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      <ResetProgressModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onResetComplete={(s) => {
          setSyncToast(
            `Todos los avances han sido borrados (${s.examsCleared} exámenes, ${s.topicsCleared} temas y ${s.highlightsCleared} notas reiniciadas).`
          );
          setTimeout(() => setSyncToast(''), 4500);
        }}
      />
    </div>
  );
};
