import React, { useState } from 'react';
import {
  Bot,
  KeyRound,
  Trash2,
  Send,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { db } from '../db/database';
import {
  extractJSONBlock,
  parseAndValidateQuestionsJSON,
  validateGeneratedFlashcards,
} from '../services/importQualityService';
import { QuestionItem, FlashcardItem } from '../types/domain';

export const TutorGeminiPage: React.FC = () => {
  const { geminiApiKeyLocal, setGeminiApiKeyLocal } = useAppStore();
  const [keyInput, setKeyInput] = useState('');
  const [mode, setMode] = useState<'chat' | 'factory'>('chat');

  // Chat state
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  // Assisted Factory state
  const [sourceText, setSourceText] = useState('');
  const [targetTopicId, setTargetTopicId] = useState<number>(15);
  const [genKind, setGenKind] = useState<'questions' | 'flashcards'>('questions');
  const [genCount, setGenCount] = useState<number>(3);
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState('');
  const [previewQuestions, setPreviewQuestions] = useState<QuestionItem[]>([]);
  const [previewCards, setPreviewCards] = useState<FlashcardItem[]>([]);
  const [savedNotice, setSavedNotice] = useState('');

  const handleSaveKey = () => {
    if (!keyInput.trim()) return;
    setGeminiApiKeyLocal(keyInput.trim());
    setKeyInput('');
  };

  const askTutor = async () => {
    if (!geminiApiKeyLocal || !prompt.trim()) return;
    setLoading(true);
    setAnswer('');
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiApiKeyLocal
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Actúa como preparador experto en oposiciones TCAE del Servicio Andaluz de Salud (SAS, temario oficial BOJA n.º 153). Sé riguroso, cita ley/artículo o protocolo clínico vigente del SSPA y advierte si algo es material didáctico generado por IA. Consulta del opositor: ${prompt}`,
                  },
                ],
              },
            ],
          }),
        }
      );
      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.error?.message ||
        'Sin respuesta recibida.';
      setAnswer(text);
    } catch (err) {
      setAnswer(`Error de conexión con la API de Gemini: ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateStructured = async () => {
    if (!geminiApiKeyLocal || sourceText.trim().length < 25) {
      setGenError('Pega al menos un párrafo de normativa, protocolo SAS o apuntes (mín. 25 caracteres).');
      return;
    }
    setGenLoading(true);
    setGenError('');
    setSavedNotice('');
    setPreviewQuestions([]);
    setPreviewCards([]);

    const epCode = `T${String(targetTopicId).padStart(2, '0')}-EP1`;
    const systemPrompt =
      genKind === 'questions'
        ? `Eres un tribunal experto en oposiciones TCAE del Servicio Andaluz de Salud (SAS). A partir EXCLUSIVAMENTE del texto proporcionado, genera exactamente ${genCount} preguntas tipo test rigurosas de nivel oposición SAS. Devuelve ÚNICAMENTE un array JSON válido (sin texto adicional) donde cada objeto tenga: {"topicId": ${targetTopicId}, "epigraphId": "${epCode}", "type": "test_4", "origin": "ia_generado", "difficulty": "oposicion_sas", "statement": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanationCorrect": "...", "explanationDistractors": "...", "normativeRef": "Generado desde texto aportado"}. Texto base:\n${sourceText}`
        : `Eres un preparador experto en oposiciones TCAE del SAS. A partir EXCLUSIVAMENTE del texto proporcionado, genera exactamente ${genCount} tarjetas de memoria (flashcards). Devuelve ÚNICAMENTE un array JSON válido donde cada objeto tenga: {"topicId": ${targetTopicId}, "epigraphId": "${epCode}", "category": "concepto", "front": "Pregunta directa...", "back": "Respuesta rigurosa y mnemotecnia..."}. Texto base:\n${sourceText}`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiApiKeyLocal
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt }] }],
          }),
        }
      );
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!rawText) {
        setGenError(data?.error?.message || 'La API no devolvió contenido.');
        return;
      }

      if (genKind === 'questions') {
        const cleanJson = extractJSONBlock(rawText);
        const validated = parseAndValidateQuestionsJSON(cleanJson, 'ia_generado');
        if (validated.validQuestions.length === 0) {
          setGenError(
            `Ninguna pregunta superó la validación Zod: ${validated.issues.map((i) => i.reason).join('; ')}`
          );
        } else {
          setPreviewQuestions(validated.validQuestions);
        }
      } else {
        const validatedCards = validateGeneratedFlashcards(rawText, targetTopicId);
        if (validatedCards.valid.length === 0) {
          setGenError(validatedCards.errors.join('; '));
        } else {
          setPreviewCards(validatedCards.valid);
        }
      }
    } catch (err) {
      setGenError(`Error al conectar con Gemini: ${(err as Error).message}`);
    } finally {
      setGenLoading(false);
    }
  };

  const confirmSaveGeneratedQuestions = async () => {
    if (previewQuestions.length === 0) return;
    await db.questions.bulkPut(previewQuestions);
    const n = previewQuestions.length;
    setPreviewQuestions([]);
    setSavedNotice(
      `Guardadas ${n} preguntas en tu IndexedDB etiquetadas honestamente como "ia_generado" (nunca como oficiales).`
    );
  };

  const confirmSaveGeneratedCards = async () => {
    if (previewCards.length === 0) return;
    await db.flashcards.bulkPut(previewCards);
    const n = previewCards.length;
    setPreviewCards([]);
    setSavedNotice(`Guardadas ${n} tarjetas SM-2 en tu mazo local etiquetadas como "ia_generado".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Bot className="w-7 h-7 text-emerald-600" /> Tutor IA y Fábrica Asistida de Test (Cero Claves en GitHub)
          </h1>
          <p className="text-xs md:text-sm opacity-80">
            Opcional: la app funciona completa sin IA. Con tu clave local puedes resolver dudas o transformar cualquier texto/protocolo en test y tarjetas previa validación Zod y confirmación manual.
          </p>
        </div>

        {geminiApiKeyLocal && (
          <div className="flex gap-2">
            <button
              onClick={() => setMode('chat')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                mode === 'chat'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
              }`}
            >
              Tutor de Dudas
            </button>
            <button
              onClick={() => setMode('factory')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                mode === 'factory'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Generador Test / Tarjetas
            </button>
          </div>
        )}
      </div>

      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs flex items-start gap-2.5">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Aviso transparente de seguridad:</strong> Tu clave API vive solo en el almacenamiento local de este navegador y jamás en el repositorio de GitHub. No la introduzcas en equipos compartidos; todo material creado por IA se etiqueta como <code>ia_generado</code> y requiere tu revisión y confirmación antes de guardarse.
        </div>
      </div>

      {!geminiApiKeyLocal ? (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 max-w-xl">
          <h2 className="font-bold text-base flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-emerald-600" /> Configurar Clave Personal Gemini (Solo Local)
          </h2>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="Pega tu API Key de Google AI Studio (AIza...)"
            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />
          <button
            onClick={handleSaveKey}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
          >
            Guardar solo en este navegador
          </button>
        </div>
      ) : mode === 'chat' ? (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              ● Clave configurada localmente en este dispositivo
            </span>
            <button
              onClick={() => setGeminiApiKeyLocal('')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-100 text-rose-900 text-xs font-bold"
            >
              <Trash2 className="w-3.5 h-3.5" /> Eliminar Clave Local
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              'Explícame con una tabla las diferencias entre Escala de Norton y Braden para el SAS',
              'Ponme un caso clínico difícil de TCAE sobre aislamiento aéreo y retirada de EPIs',
              'Hazme una regla mnemotécnica para los plazos disciplinarios de la Ley 55/2003',
            ].map((sug, i) => (
              <button
                key={i}
                onClick={() => setPrompt(sug)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs hover:bg-emerald-100 dark:hover:bg-emerald-950 transition"
              >
                {sug}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && askTutor()}
              placeholder="Pregunta una duda de legislación, técnica TCAE o pide explicaciones..."
              className="flex-1 p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
            <button
              disabled={loading}
              onClick={askTutor}
              className="px-5 py-3 rounded-xl bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Send className="w-4 h-4" /> {loading ? 'Consultando...' : 'Consultar'}
            </button>
          </div>

          {answer && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs md:text-sm whitespace-pre-wrap leading-relaxed">
              <div className="text-[11px] font-extrabold uppercase text-indigo-600 mb-2">
                Respuesta generada por IA (Contrastar frente al temario validado BOJA/BOE):
              </div>
              {answer}
            </div>
          )}
        </div>
      ) : (
        /* ASSISTED QUESTION & FLASHCARD GENERATOR WITH MANDATORY ZOD PREVIEW */
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            Fábrica Asistida de Preguntas Test y Tarjetas SM-2 desde Texto / Apuntes
          </h2>
          <p className="text-xs opacity-80">
            Pega aquí cualquier fragmento de ley del BOE/BOJA, protocolo del SAS o párrafo de tus apuntes privados. Gemini propondrá un borrador estructurado validado con Zod que solo entrará en tu IndexedDB si tú lo apruebas.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-bold block mb-1">Vincular al Tema Oficial</label>
              <select
                value={targetTopicId}
                onChange={(e) => setTargetTopicId(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                {CATALOG_29_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.code} — {t.category}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Tipo de Material a Generar</label>
              <select
                value={genKind}
                onChange={(e) => setGenKind(e.target.value as 'questions' | 'flashcards')}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="questions">Preguntas Tipo Test 4 opciones justificadas</option>
                <option value="flashcards">Tarjetas de Memoria Espaciada (SM-2)</option>
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Cantidad por lote</label>
              <select
                value={genCount}
                onChange={(e) => setGenCount(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value={3}>3 elementos</option>
                <option value={5}>5 elementos</option>
                <option value={10}>10 elementos</option>
              </select>
            </div>
          </div>

          <textarea
            rows={5}
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Pega aquí el texto del artículo legal, protocolo clínico del SAS o resumen del que quieras extraer preguntas de examen o flashcards..."
            className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />

          <button
            disabled={genLoading}
            onClick={handleGenerateStructured}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-40"
          >
            {genLoading ? 'Generando y validando con Zod...' : 'Generar Vista Previa para Revisión'}
          </button>

          {genError && (
            <div className="p-3.5 rounded-xl bg-rose-100 text-rose-900 text-xs font-bold">
              {genError}
            </div>
          )}

          {savedNotice && (
            <div className="p-3.5 rounded-xl bg-emerald-100 text-emerald-950 text-xs font-extrabold">
              {savedNotice}
            </div>
          )}

          {/* Preview Questions Approval */}
          {previewQuestions.length > 0 && (
            <div className="p-4 rounded-2xl border-2 border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-3 text-xs">
              <div className="font-extrabold text-sm">
                Revisión previa obligatoria ({previewQuestions.length} preguntas etiquetadas como <code>ia_generado</code>):
              </div>
              {previewQuestions.map((pq, idx) => (
                <div
                  key={pq.id}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1"
                >
                  <div className="flex justify-between font-bold">
                    <span>
                      {idx + 1}. [{pq.epigraphId}] {pq.statement}
                    </span>
                    <button
                      onClick={() =>
                        setPreviewQuestions(previewQuestions.filter((_, i) => i !== idx))
                      }
                      className="text-rose-600 underline ml-2 shrink-0"
                    >
                      Descartar
                    </button>
                  </div>
                  <div className="pl-3 space-y-0.5">
                    {pq.options.map((o, oi) => (
                      <div
                        key={oi}
                        className={oi === pq.correctIndex ? 'text-emerald-700 font-bold' : ''}
                      >
                        {String.fromCharCode(65 + oi)}) {o}
                      </div>
                    ))}
                  </div>
                  <div className="opacity-80 pt-1">
                    <strong>Explicación:</strong> {pq.explanationCorrect}
                  </div>
                </div>
              ))}
              <button
                onClick={confirmSaveGeneratedQuestions}
                className="w-full py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Aprobar y Guardar en Mi Banco Local IndexedDB
              </button>
            </div>
          )}

          {/* Preview Flashcards Approval */}
          {previewCards.length > 0 && (
            <div className="p-4 rounded-2xl border-2 border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-3 text-xs">
              <div className="font-extrabold text-sm">
                Revisión previa obligatoria ({previewCards.length} tarjetas SM-2 etiquetadas como <code>ia_generado</code>):
              </div>
              {previewCards.map((fc, idx) => (
                <div
                  key={fc.id}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1"
                >
                  <div className="flex justify-between font-bold">
                    <span>Anverso: {fc.front}</span>
                    <button
                      onClick={() => setPreviewCards(previewCards.filter((_, i) => i !== idx))}
                      className="text-rose-600 underline ml-2"
                    >
                      Descartar
                    </button>
                  </div>
                  <div className="text-emerald-800 dark:text-emerald-300">Reverso: {fc.back}</div>
                </div>
              ))}
              <button
                onClick={confirmSaveGeneratedCards}
                className="w-full py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Aprobar y Guardar Tarjetas en IndexedDB
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
