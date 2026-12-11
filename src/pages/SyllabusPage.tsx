import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  BookOpen,
  FileText,
  Target,
  Table as TableIcon,
  GitBranch,
  Image as ImageIcon,
  Volume2,
  Square,
  Highlighter,
  PlusCircle,
  CheckCircle,
  Search,
  Printer,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { loadTopicData } from '../services/topicLoader';
import { TopicFullData, HighlightColor, EpigraphHighlight } from '../types/domain';
import { db } from '../db/database';
import { InteractiveMindMap } from '../components/InteractiveMindMap';
import { VisualThinkingCanvas } from '../components/VisualThinkingCanvas';
import { useAppStore } from '../store/useAppStore';

type TopicTab = 'desarrollo' | 'resumen' | 'radar' | 'tablas' | 'mapa' | 'visual';

export const SyllabusPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const registerStudyActivityToday = useAppStore((s) => s.registerStudyActivityToday);

  const initialTopic = Number(searchParams.get('tema')) || 0;
  const [selectedTopicId, setSelectedTopicId] = useState<number>(initialTopic);
  const [topicData, setTopicData] = useState<TopicFullData | null>(null);
  const [activeTab, setActiveTab] = useState<TopicTab>('desarrollo');
  const [blockFilter, setBlockFilter] = useState<'todos' | 'comun' | 'especifico'>('todos');
  const [query, setQuery] = useState('');
  const [speaking, setSpeaking] = useState(false);

  // Selection Highlighter state
  const [selectedText, setSelectedText] = useState('');
  const [activeEpigraphForNote, setActiveEpigraphForNote] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [pinToDash, setPinToDash] = useState(true);
  const [toastMsg, setToastMsg] = useState('');

  const attempts = useLiveQuery(() => db.examAttempts.toArray(), []) || [];
  const highlights: EpigraphHighlight[] =
    useLiveQuery<EpigraphHighlight[]>(
      () =>
        selectedTopicId
          ? db.highlights.where('topicId').equals(selectedTopicId).toArray()
          : Promise.resolve<EpigraphHighlight[]>([]),
      [selectedTopicId]
    ) ?? [];
  const progressList = useLiveQuery(() => db.topicProgress.toArray(), []) || [];

  // Map failures per epigraph & topic for Heatmap alerts inside the reader
  const epigraphFailures = useMemo(() => {
    const map: Record<string, number> = {};
    for (const att of attempts) {
      for (const ans of att.answers) {
        if (!ans.isCorrect && ans.selectedIndex !== null) {
          map[ans.epigraphId] = (map[ans.epigraphId] || 0) + 1;
        }
      }
    }
    return map;
  }, [attempts]);

  useEffect(() => {
    const paramId = Number(searchParams.get('tema')) || 0;
    if (paramId !== selectedTopicId) {
      setSelectedTopicId(paramId);
    }
  }, [searchParams, selectedTopicId]);

  useEffect(() => {
    if (!selectedTopicId) {
      setTopicData(null);
      return;
    }
    loadTopicData(selectedTopicId).then((data) => {
      setTopicData(data);
      registerStudyActivityToday();
    });
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
      }
    };
  }, [selectedTopicId, registerStudyActivityToday]);

  const filteredCatalog = useMemo(() => {
    return CATALOG_29_TOPICS.filter((t) => {
      if (blockFilter !== 'todos' && t.block !== blockFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [blockFilter, query]);

  const openTopic = (id: number) => {
    setSelectedTopicId(id);
    setSearchParams({ tema: String(id) });
    setActiveTab('desarrollo');
  };

  const handleCaptureSelection = (epigraphId: string) => {
    const sel = window.getSelection()?.toString().trim() || '';
    if (sel.length >= 4) {
      setSelectedText(sel);
      setActiveEpigraphForNote(epigraphId);
    }
  };

  const saveHighlight = async (color: HighlightColor) => {
    if (!topicData || !selectedText) return;
    await db.highlights.put({
      id: `hl-${Date.now()}`,
      topicId: topicData.id,
      epigraphId: activeEpigraphForNote || `${topicData.code}-EP1`,
      color,
      selectedText,
      note: noteInput.trim(),
      pinnedToDashboard: pinToDash,
      createdAt: new Date().toISOString(),
    });
    setSelectedText('');
    setNoteInput('');
    setToastMsg('Subrayado y nota guardados en tu IndexedDB local.');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const convertSelectionToFlashcard = async () => {
    if (!topicData || !selectedText) return;
    await db.flashcards.put({
      id: `fc-user-${Date.now()}`,
      topicId: topicData.id,
      epigraphId: activeEpigraphForNote || `${topicData.code}-EP1`,
      category: 'concepto',
      front: noteInput.trim() || `Explica o completa (${topicData.code}):`,
      back: selectedText,
      origin: 'importado_usuario',
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: new Date().toISOString(),
    });
    setSelectedText('');
    setNoteInput('');
    setToastMsg('Tarjeta SM-2 creada a partir del texto seleccionado.');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const markTopicAsRead = async () => {
    if (!topicData) return;
    const existing = await db.topicProgress.get(topicData.id);
    await db.topicProgress.put({
      topicId: topicData.id,
      status: existing?.status === 'dominado' ? 'dominado' : 'leido',
      lastStudiedAt: new Date().toISOString(),
      readCount: (existing?.readCount || 0) + 1,
    });
    setToastMsg(`${topicData.code} registrado como estudiado hoy.`);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const toggleAudioSummary = () => {
    if (!('speechSynthesis' in window) || !topicData) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const textToRead = `${topicData.title}. Resumen clave para examen del SAS: ${topicData.expressSummary.join('. ')}`;
    const utter = new SpeechSynthesisUtterance(textToRead);
    utter.lang = 'es-ES';
    utter.rate = 1.02;
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  // CATALOG VIEW
  if (!selectedTopicId || !topicData) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">Temario Oficial TCAE · SAS (29 Temas)</h1>
            <p className="text-xs md:text-sm opacity-80">
              Resolución de 31 de julio de 2024 (BOJA n.º 153, Anexo VIII). Abre cualquier tema en el orden que prefieras.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['todos', 'comun', 'especifico'] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBlockFilter(b)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                  blockFilter === b
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                }`}
              >
                {b === 'todos' ? 'Todos (29)' : b === 'comun' ? 'Común (T01-T10)' : 'Específico (T11-T29)'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por número de tema, ley, aislamiento, úlceras, Diraya, RCP..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCatalog.map((t) => {
            const prog = progressList.find((p) => p.topicId === t.id);
            const topicFails = t.officialEpigraphs.reduce((acc, ep) => {
              const code = ep.split(':')[0].trim();
              return acc + (epigraphFailures[code] || 0);
            }, 0);

            return (
              <div
                key={t.id}
                onClick={() => openTopic(t.id)}
                className="cursor-pointer group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                          t.block === 'comun'
                            ? 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200'
                            : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                        }`}
                      >
                        {t.code} · {t.block === 'comun' ? 'Común' : 'Específico'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          t.hasFullContent
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                        }`}
                      >
                        {t.hasFullContent ? '100 % Validado' : 'Estructura BOJA'}
                      </span>
                    </div>

                    {topicFails > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">
                        {topicFails} fallos en test
                      </span>
                    )}
                  </div>

                  <h2 className="font-bold text-base mt-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                    {t.title}
                  </h2>
                  <p className="text-xs opacity-75 mt-1">
                    {t.officialEpigraphs.length} bloques oficiales · Frecuencia SAS:{' '}
                    <strong className="uppercase">{t.examFrequency.replace('_', ' ')}</strong>
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <span className="opacity-75">
                    Estado estudio: <strong>{prog ? prog.status.toUpperCase() : 'SIN EMPEZAR'}</strong>
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    Abrir visor 6 capas →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // MULTI-LAYER TOPIC VIEWER
  const TABS: { id: TopicTab; label: string; icon: React.ElementType }[] = [
    { id: 'desarrollo', label: '1. Temario + Subrayador', icon: BookOpen },
    { id: 'resumen', label: '2. Resumen Exprés', icon: FileText },
    { id: 'radar', label: '3. Qué suele caer (SAS)', icon: Target },
    { id: 'tablas', label: '4. Esquemas y Tablas', icon: TableIcon },
    { id: 'mapa', label: '5. Mapa Mental', icon: GitBranch },
    { id: 'visual', label: '6. Visual Thinking', icon: ImageIcon },
  ];

  const colorMap: Record<HighlightColor, string> = {
    yellow:
      'bg-yellow-100 border-yellow-400 text-yellow-950 dark:bg-yellow-950/60 dark:border-yellow-500 dark:text-yellow-100',
    green:
      'bg-emerald-100 border-emerald-500 text-emerald-950 dark:bg-emerald-950/60 dark:border-emerald-400 dark:text-emerald-100',
    pink:
      'bg-pink-100 border-pink-400 text-pink-950 dark:bg-pink-950/60 dark:border-pink-400 dark:text-pink-100',
  };

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            setSelectedTopicId(0);
            setSearchParams({});
          }}
          className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          ← Volver a los 29 temas
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={toggleAudioSummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
          >
            {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            {speaking ? 'Detener Audio' : 'Audio-Resumen Offline'}
          </button>
          <button
            onClick={markTopicAsRead}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800"
          >
            <CheckCircle className="w-3.5 h-3.5" /> Marcar leído
          </button>
          <button
            onClick={() => navigate(`/entrenamiento?tema=${topicData.id}`)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700"
          >
            Hacer Test de {topicData.code}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold"
          >
            <Printer className="w-3.5 h-3.5" /> Imprimir
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="no-print p-3 rounded-xl bg-emerald-700 text-white text-xs font-bold shadow">
          {toastMsg}
        </div>
      )}

      {/* Header card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-0.5 rounded bg-emerald-700 text-white">{topicData.code}</span>
          <span className="px-2.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800">
            Estado: {topicData.status.toUpperCase()} · v{topicData.version}
          </span>
          <span className="opacity-70">Revisión: {topicData.lastReviewed}</span>
        </div>
        <h1 className="text-xl md:text-2xl font-extrabold mt-2">{topicData.title}</h1>

        {/* 6-Layer Navigation Tabs */}
        <div className="no-print flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Highlighter Bar when user selects text */}
      {selectedText && (
        <div className="no-print sticky top-16 z-30 p-4 rounded-2xl bg-slate-900 text-white shadow-xl border border-emerald-500 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="text-xs">
              <span className="font-bold text-emerald-400 uppercase flex items-center gap-1">
                <Highlighter className="w-3.5 h-3.5" /> Subrayador Tricolor ({activeEpigraphForNote}):
              </span>
              <p className="italic mt-1 line-clamp-2">“{selectedText}”</p>
            </div>
            <button onClick={() => setSelectedText('')} className="text-xs opacity-75 hover:opacity-100">
              Cancelar
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Añadir nota mnemotécnica o pregunta frontal de tarjeta (opcional)..."
              className="flex-1 min-w-[220px] px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white"
            />
            <label className="text-xs inline-flex items-center gap-1.5 mr-2">
              <input
                type="checkbox"
                checked={pinToDash}
                onChange={(e) => setPinToDash(e.target.checked)}
              />
              Fijar Post-it en Dashboard
            </label>
            <button
              onClick={() => saveHighlight('yellow')}
              className="px-3 py-1.5 rounded-lg bg-yellow-400 text-slate-950 text-xs font-extrabold"
            >
              Amarillo
            </button>
            <button
              onClick={() => saveHighlight('green')}
              className="px-3 py-1.5 rounded-lg bg-emerald-400 text-slate-950 text-xs font-extrabold"
            >
              Verde
            </button>
            <button
              onClick={() => saveHighlight('pink')}
              className="px-3 py-1.5 rounded-lg bg-pink-400 text-slate-950 text-xs font-extrabold"
            >
              Rosa (Trampa)
            </button>
            <button
              onClick={convertSelectionToFlashcard}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-xs font-bold"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Crear Flashcard
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: FULL CONTENT + HEATMAP + HIGHLIGHTS */}
      {activeTab === 'desarrollo' && (
        <div className="space-y-6">
          <div className="no-print p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-xs">
            <strong>Consejo de estudio activo:</strong> Selecciona con el ratón o el dedo cualquier párrafo o artículo legal para subrayarlo en 3 colores, fijarlo como Post-it o convertirlo en tarjeta de memoria.
          </div>

          {topicData.sections.map((sec) => {
            const failCount = epigraphFailures[sec.id] || 0;
            const secHighlights = highlights.filter((h) => h.epigraphId === sec.id);

            return (
              <article
                key={sec.id}
                onMouseUp={() => handleCaptureSelection(sec.id)}
                onTouchEnd={() => handleCaptureSelection(sec.id)}
                className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm space-y-4 ${
                  failCount > 0
                    ? 'border-rose-400 ring-1 ring-rose-300 dark:border-rose-700'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h2 className="text-lg md:text-xl font-extrabold text-emerald-800 dark:text-emerald-400">
                    {sec.title}
                  </h2>
                  {failCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-extrabold">
                      <AlertCircle className="w-4 h-4" /> Alerta Mapa de Calor: {failCount} fallo(s) aquí
                    </span>
                  )}
                </div>

                <div
                  className="prose-oposas space-y-3 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: sec.contentHtml }}
                />

                {sec.tcaeRole && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-600 text-xs md:text-sm">
                    <strong>Competencia práctica TCAE en el SAS:</strong> {sec.tcaeRole}
                  </div>
                )}

                {sec.keyTrap && (
                  <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border-l-4 border-rose-600 text-xs md:text-sm">
                    <strong>¡Ojo Tribunal SAS!</strong> {sec.keyTrap}
                  </div>
                )}

                {sec.mnemonics && sec.mnemonics.length > 0 && (
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs md:text-sm space-y-1">
                    <div className="font-bold text-amber-900 dark:text-amber-300">
                      Reglas Mnemotécnicas de Memorización Rápida:
                    </div>
                    {sec.mnemonics.map((m, idx) => (
                      <div key={idx}>• {m}</div>
                    ))}
                  </div>
                )}

                {/* User Saved Highlights for this epigraph */}
                {secHighlights.length > 0 && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="text-xs font-bold uppercase opacity-70">
                      Tus subrayados y notas en {sec.id}:
                    </div>
                    {secHighlights.map((hl) => (
                      <div
                        key={hl.id}
                        className={`p-3 rounded-xl border-l-4 text-xs flex items-start justify-between gap-3 ${colorMap[hl.color]}`}
                      >
                        <div>
                          <div className="font-semibold italic">“{hl.selectedText}”</div>
                          {hl.note && <div className="mt-1 font-bold">Nota: {hl.note}</div>}
                        </div>
                        <button
                          onClick={() => db.highlights.delete(hl.id)}
                          className="no-print p-1 opacity-60 hover:opacity-100"
                          title="Eliminar subrayado"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-xs space-y-1">
            <div className="font-bold">Fuentes oficiales verificadas de este tema:</div>
            {topicData.sources.map((s, i) => (
              <div key={i}>• {s}</div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: EXPRESS SUMMARY */}
      {activeTab === 'resumen' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-lg font-extrabold text-emerald-800 dark:text-emerald-400">
            Resumen Exprés de Última Vuelta ({topicData.code})
          </h2>
          <p className="text-xs opacity-75">
            Síntesis quirúrgica de alta densidad para repasar 48 horas antes del examen oficial.
          </p>
          <ol className="space-y-3">
            {topicData.expressSummary.map((line, i) => (
              <li
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border-l-4 border-emerald-600 text-sm font-medium"
              >
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400 mr-2">
                  {i + 1}.
                </span>
                {line}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* TAB 3: EXAM RADAR (WHAT SAS ALWAYS ASKS) */}
      {activeTab === 'radar' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-sm">
            <strong>Radar Histórico de Exámenes SAS:</strong> Patrones exactos que se repiten en convocatorias anteriores y distractores habituales.
          </div>
          {topicData.examRadar.map((r, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-base">{r.questionPattern}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                  {r.frequencyTag}
                </span>
              </div>
              <p className="text-sm">
                <strong>Qué pregunta el tribunal:</strong> {r.whatTribunalAsks}
              </p>
              <p className="text-sm text-rose-700 dark:text-rose-400">
                <strong>Trampa clásica en las opciones:</strong> {r.classicTrap}
              </p>
              <p className="text-sm text-emerald-800 dark:text-emerald-300 font-semibold">
                <strong>Respuesta ganadora:</strong> {r.goldenAnswer}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: COMPARISON TABLES & SCHEMAS */}
      {activeTab === 'tablas' && (
        <div className="space-y-6">
          {topicData.comparisonTables.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm">
              Las tablas comparativas específicas de este tema se activarán junto con su lote completo de contenido o al importarlas desde Administración.
            </div>
          ) : (
            topicData.comparisonTables.map((tbl, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto"
              >
                <h3 className="font-extrabold text-base mb-3">{tbl.title}</h3>
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-emerald-800 text-white">
                      {tbl.headers.map((h, hi) => (
                        <th key={hi} className="p-3 font-bold border border-emerald-700">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className="odd:bg-slate-50 even:bg-white dark:odd:bg-slate-800/60 dark:even:bg-slate-900"
                      >
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`p-3 border border-slate-200 dark:border-slate-700 ${
                              ci === 0 ? 'font-bold' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: INTERACTIVE MIND MAP */}
      {activeTab === 'mapa' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 overflow-x-auto">
          <div className="text-xs opacity-75">
            Haz clic en cualquier nodo con ramas para plegar o desplegar conceptos y autoevaluar tu memoria visual.
          </div>
          <InteractiveMindMap node={topicData.mindMap} />
        </div>
      )}

      {/* TAB 6: VISUAL THINKING SVG */}
      {activeTab === 'visual' && (
        <VisualThinkingCanvas type={topicData.visualThinkingType} topicTitle={topicData.title} />
      )}
    </div>
  );
};
