import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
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
  RefreshCw
} from 'lucide-react';
import { syncTwoWayWithGist } from '../services/gistSyncService';
import { useAppStore } from '../store/useAppStore';
import { ThemeMode } from '../types/domain';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard SAS', icon: LayoutDashboard },
  { to: '/temario', label: 'Temario (29 Temas)', icon: BookOpen },
  { to: '/entrenamiento', label: 'Test y Simulacros', icon: CheckSquare },
  { to: '/supuestos', label: 'Supuestos y Técnicas', icon: Stethoscope },
  { to: '/planificador', label: 'Planificador Estudio', icon: Calendar },
  { to: '/tarjetas', label: 'Tarjetas SM-2', icon: Layers },
  { to: '/laboratorio', label: 'Escalas y Baremo', icon: Activity },
  { to: '/tutor', label: 'Tutor IA (Opcional)', icon: Bot },
  { to: '/biblioteca', label: 'Biblioteca y Admin', icon: FolderLock },
  { to: '/actualizaciones', label: 'Radar BOJA / BOE', icon: Bell },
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);

  const themeClasses: Record<ThemeMode, string> = {
    sanitario: 'bg-slate-50 text-slate-900',
    academia: 'bg-amber-50/40 text-slate-900',
    minimalista: 'bg-white text-neutral-900',
    oscuro: 'dark bg-slate-950 text-slate-100',
  };

  const sidebarClasses: Record<ThemeMode, string> = {
    sanitario: 'bg-emerald-900 text-emerald-50 border-emerald-800',
    academia: 'bg-indigo-950 text-indigo-50 border-indigo-900',
    minimalista: 'bg-neutral-100 text-neutral-900 border-neutral-200',
    oscuro: 'bg-slate-900 text-slate-100 border-slate-800',
  };

  const fontScaleClass =
    fontSizeScale === 'muy_grande'
      ? 'text-lg'
      : fontSizeScale === 'grande'
      ? 'text-base md:text-[17px]'
      : 'text-sm md:text-base';

  return (
    <div className={`min-h-screen flex flex-col md:flex-row ${themeClasses[themeMode]} ${fontScaleClass}`}>
      {/* Sidebar Desktop & Mobile Drawer */}
      {!focusMode && (
        <aside
          className={`no-print fixed md:static inset-y-0 left-0 z-40 w-68 md:w-64 shrink-0 border-r transition-transform duration-200 flex flex-col ${
            sidebarClasses[themeMode]
          } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        >
          <div className="p-5 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white font-black flex items-center justify-center shadow">
                +
              </div>
              <div>
                <div className="font-extrabold tracking-tight leading-none">OpoSAS · TCAE</div>
                <div className="text-[11px] opacity-75 mt-1">Andalucía · Offline PWA</div>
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
                      ? themeMode === 'minimalista'
                        ? 'bg-neutral-900 text-white shadow-sm'
                        : 'bg-white/15 text-white font-semibold shadow-sm'
                      : 'opacity-85 hover:opacity-100 hover:bg-white/10'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-white/10 text-xs space-y-2 opacity-85">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Flame className="w-4 h-4 text-amber-400" /> Racha activa:
              </span>
              <span className="font-bold">{studyStreakDays} día(s)</span>
            </div>
            <div className="text-[11px] opacity-75">
              100 % Local (IndexedDB) · Sin servidores · Cero claves en GitHub
            </div>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`no-print sticky top-0 z-30 backdrop-blur border-b px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3 ${
            themeMode === 'oscuro'
              ? 'bg-slate-900/90 border-slate-800'
              : 'bg-white/90 border-slate-200'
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
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">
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
                  : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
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
              onClick={toggleFocusMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Activar/Desactivar Modo Concentración"
            >
              {focusMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="hidden sm:inline">{focusMode ? 'Salir Concentración' : 'Modo Concentración'}</span>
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

        {showPrefs && (
          <div
            className={`no-print border-b px-6 py-4 flex flex-wrap items-center justify-between gap-4 ${
              themeMode === 'oscuro' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase opacity-75 mr-1">Diseño visual:</span>
              {(
                [
                  ['sanitario', 'Profesional Sanitario'],
                  ['academia', 'Academia Moderna'],
                  ['minimalista', 'Minimalista'],
                  ['oscuro', 'Oscuro Nocturno'],
                ] as [ThemeMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  onClick={() => setThemeMode(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    themeMode === m
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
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
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        )}

        {syncToast && (
          <div className="no-print bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 text-center shadow">
            {syncToast}
          </div>
        )}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
