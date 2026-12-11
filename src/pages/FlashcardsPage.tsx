import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Layers, Plus, RotateCw, Check } from 'lucide-react';
import { db } from '../db/database';
import { reviewFlashcardSM2 } from '../services/scoringService';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { FlashcardItem } from '../types/domain';

export const FlashcardsPage: React.FC = () => {
  const cards = useLiveQuery(() => db.flashcards.toArray(), []) || [];
  const [flipped, setFlipped] = useState(false);
  const [showAll, setShowAll] = useState(false);

  // New card form
  const [topicId, setTopicId] = useState(15);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [category, setCategory] = useState<FlashcardItem['category']>('trampa_sas');

  const nowIso = new Date().toISOString();
  const queue = showAll ? cards : cards.filter((c) => c.nextReviewDate <= nowIso);
  const currentCard = queue[0] || null;

  const handleRate = async (rating: 'no_recordada' | 'dificil' | 'facil') => {
    if (!currentCard) return;
    const updated = reviewFlashcardSM2(currentCard, rating);
    await db.flashcards.put(updated);
    setFlipped(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    const code = `T${String(topicId).padStart(2, '0')}-EP1`;
    await db.flashcards.put({
      id: `fc-${Date.now()}`,
      topicId,
      epigraphId: code,
      category,
      front: front.trim(),
      back: back.trim(),
      origin: 'importado_usuario',
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: new Date().toISOString(),
    });
    setFront('');
    setBack('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Repetición Espaciada SM-2 · Tarjetas SAS</h1>
          <p className="text-xs md:text-sm opacity-80">
            Memorización activa de plazos legales, escalas clínicas, aislamientos y trampas del tribunal.
          </p>
        </div>
        <button
          onClick={() => {
            setShowAll(!showAll);
            setFlipped(false);
          }}
          className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold"
        >
          {showAll ? 'Ver solo pendientes de hoy' : `Practicar todo el mazo (${cards.length})`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {!currentCard ? (
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <Check className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="text-lg font-extrabold">¡Repaso diario al día!</h2>
              <p className="text-sm opacity-75">
                No tienes tarjetas vencidas ahora mismo. Pulsa «Practicar todo el mazo» arriba o crea tarjetas nuevas desde el subrayador del temario.
              </p>
            </div>
          ) : (
            <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-600/40 shadow-md space-y-6">
              <div className="flex items-center justify-between text-xs font-bold opacity-75">
                <span>
                  {currentCard.epigraphId} · {currentCard.category.toUpperCase()}
                </span>
                <span>En cola: {queue.length}</span>
              </div>

              <div
                onClick={() => setFlipped(!flipped)}
                className="cursor-pointer min-h-[190px] flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
              >
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                  {flipped ? 'Respuesta / Regla de Oro' : 'Pregunta (Haz clic para girar)'}
                </span>
                <p className="text-base md:text-lg font-bold whitespace-pre-line">
                  {flipped ? currentCard.back : currentCard.front}
                </p>
              </div>

              {!flipped ? (
                <button
                  onClick={() => setFlipped(true)}
                  className="w-full py-3 rounded-xl bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <RotateCw className="w-4 h-4" /> Mostrar Respuesta
                </button>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleRate('no_recordada')}
                    className="py-2.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold"
                  >
                    No recordada (1d)
                  </button>
                  <button
                    onClick={() => handleRate('dificil')}
                    className="py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold"
                  >
                    Difícil (+días)
                  </button>
                  <button
                    onClick={() => handleRate('facil')}
                    className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
                  >
                    Fácil (SM-2 x{currentCard.easeFactor})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Create custom card */}
        <form
          onSubmit={handleCreate}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
        >
          <h2 className="font-bold text-base flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-600" /> Crear Tarjeta Propia
          </h2>
          <select
            value={topicId}
            onChange={(e) => setTopicId(Number(e.target.value))}
            className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            {CATALOG_29_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.code} — {t.category}
              </option>
            ))}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FlashcardItem['category'])}
            className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="trampa_sas">Trampa Tribunal SAS</option>
            <option value="legislacion">Legislación / Plazos</option>
            <option value="procedimiento">Procedimiento TCAE</option>
            <option value="valores">Escalas y Valores Clínicos</option>
            <option value="concepto">Concepto General</option>
          </select>
          <textarea
            value={front}
            onChange={(e) => setFront(e.target.value)}
            placeholder="Anverso (Pregunta o artículo)..."
            rows={2}
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />
          <textarea
            value={back}
            onChange={(e) => setBack(e.target.value)}
            placeholder="Reverso (Respuesta exacta y regla mnemotécnica)..."
            rows={3}
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
          >
            <Layers className="w-4 h-4" /> Guardar en IndexedDB
          </button>
        </form>
      </div>
    </div>
  );
};
