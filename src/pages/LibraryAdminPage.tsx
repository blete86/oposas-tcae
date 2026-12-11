import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  FolderLock,
  Upload,
  Download,
  ShieldCheck,
  FileText,
  Trash2,
  PlusSquare,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  Search,
  Database,
  FileSpreadsheet,
  Ban,
  RotateCcw,
  Cloud,
  RefreshCw,
  KeyRound,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { findExistingOpoSASGist, syncTwoWayWithGist } from '../services/gistSyncService';
import { db } from '../db/database';
import { CATALOG_29_TOPICS } from '../data/catalog29';
import { createFullBackup, validateAndRestoreBackup } from '../services/backupService';
import { ResetProgressModal } from '../components/ResetProgressModal';
import {
  generateQuestionCSVTemplate,
  parseAndValidateQuestionsCSV,
  parseAndValidateQuestionsJSON,
  auditQuestionBank,
  QuestionImportPreview,
  QualityAuditReport,
} from '../services/importQualityService';
import { QuestionItem, ContentOrigin } from '../types/domain';

type AdminTab = 'crud_banco' | 'importador_csv' | 'boveda_pdf' | 'backups_sha256' | 'nube_gist';

const EMPTY_FORM: Omit<QuestionItem, 'id'> = {
  topicId: 1,
  epigraphId: 'T01-EP1',
  type: 'test_4',
  origin: 'didactico_propio',
  difficulty: 'oposicion_sas',
  statement: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  explanationCorrect: '',
  explanationDistractors: '',
  normativeRef: '',
  issueStatus: 'ninguna',
  issueNote: '',
  excludedFromExams: false,
};

export const LibraryAdminPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as AdminTab) || 'crud_banco';
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const {
    githubGistTokenLocal,
    githubGistIdLocal,
    autoSyncGistOnExam,
    lastGistSyncAt,
    setGithubGistConfig,
    clearGithubGistConfig,
  } = useAppStore();
  const [tokenDraft, setTokenDraft] = useState(githubGistTokenLocal);
  const [gistIdDraft, setGistIdDraft] = useState(githubGistIdLocal);
  const [gistBusy, setGistBusy] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useEffect(() => {
    const t = searchParams.get('tab') as AdminTab | null;
    if (t) setActiveTab(t);
  }, [searchParams]);
  const [statusMsg, setStatusMsg] = useState<string>('');

  const allQuestions = useLiveQuery(() => db.questions.toArray(), []) || [];
  const docs = useLiveQuery(() => db.documents.reverse().toArray(), []) || [];

  // Storage quota estimation
  const [storageInfo, setStorageInfo] = useState<{ usedMB: string; quotaMB: string } | null>(null);
  useEffect(() => {
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then((est) => {
        const used = ((est.usage || 0) / (1024 * 1024)).toFixed(2);
        const quota = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
        setStorageInfo({ usedMB: used, quotaMB: quota });
      });
    }
  }, [docs.length, allQuestions.length]);

  // --- TAB 1: CRUD & QUALITY AUDIT STATE ---
  const [searchQ, setSearchQ] = useState('');
  const [filterTopic, setFilterTopic] = useState<number>(0);
  const [filterIssuesOnly, setFilterIssuesOnly] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditorForm, setShowEditorForm] = useState(false);
  const [formState, setFormState] = useState<Omit<QuestionItem, 'id'>>(EMPTY_FORM);
  const [auditReport, setAuditReport] = useState<QualityAuditReport | null>(null);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (filterTopic > 0 && q.topicId !== filterTopic) return false;
      if (filterIssuesOnly && !q.excludedFromExams && (!q.issueStatus || q.issueStatus === 'ninguna')) {
        return false;
      }
      if (!searchQ.trim()) return true;
      const s = searchQ.toLowerCase();
      return (
        q.statement.toLowerCase().includes(s) ||
        q.epigraphId.toLowerCase().includes(s) ||
        q.id.toLowerCase().includes(s)
      );
    });
  }, [allQuestions, filterTopic, filterIssuesOnly, searchQ]);

  const openCreateQuestion = () => {
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setShowEditorForm(true);
  };

  const openEditQuestion = (q: QuestionItem) => {
    setEditingId(q.id);
    setFormState({
      topicId: q.topicId,
      epigraphId: q.epigraphId,
      type: q.type,
      origin: q.origin,
      convocatoria: q.convocatoria || '',
      difficulty: q.difficulty,
      statement: q.statement,
      options: [...q.options],
      correctIndex: q.correctIndex,
      explanationCorrect: q.explanationCorrect,
      explanationDistractors: q.explanationDistractors,
      normativeRef: q.normativeRef || '',
      issueStatus: q.issueStatus || 'ninguna',
      issueNote: q.issueNote || '',
      excludedFromExams: Boolean(q.excludedFromExams),
    });
    setShowEditorForm(true);
  };

  const handleSaveQuestionForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.statement.trim().length < 10 || formState.options.some((o) => !o.trim())) {
      setStatusMsg('Completa el enunciado (mín. 10 caracteres) y las 4 opciones de respuesta.');
      return;
    }
    const id = editingId || `q-manual-${Date.now()}`;
    await db.questions.put({
      ...formState,
      id,
      updatedAt: new Date().toISOString(),
    });
    setShowEditorForm(false);
    setEditingId(null);
    setStatusMsg(
      editingId
        ? `Pregunta ${id} actualizada y validada en tu IndexedDB.`
        : `Nueva pregunta ${id} creada en tu banco local.`
    );
  };

  const toggleExcludeQuestion = async (q: QuestionItem) => {
    const nextExcluded = !q.excludedFromExams;
    await db.questions.put({
      ...q,
      excludedFromExams: nextExcluded,
      issueStatus: nextExcluded ? 'pendiente' : 'corregido',
      updatedAt: new Date().toISOString(),
    });
    setStatusMsg(
      nextExcluded
        ? `Pregunta ${q.id} marcada con incidencia y excluida temporalmente de test/simulacros (sin borrarla).`
        : `Pregunta ${q.id} restaurada y habilitada de nuevo para exámenes.`
    );
  };

  const handleDeleteQuestion = async (id: string) => {
    if (!window.confirm('¿Seguro que deseas eliminar permanentemente esta pregunta de tu banco local?')) {
      return;
    }
    await db.questions.delete(id);
    setStatusMsg(`Pregunta ${id} eliminada.`);
  };

  // --- TAB 2: CSV / JSON PREVIEW IMPORTER & TEXT PASTE STATE ---
  const [importPreview, setImportPreview] = useState<QuestionImportPreview | null>(null);
  const [rawPasteText, setRawPasteText] = useState<string>('');
  const [pasteTopicId, setPasteTopicId] = useState<number>(1);

  const handleDownloadCSVTemplate = () => {
    const csv = generateQuestionCSVTemplate();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plantilla-oposas-tcae-preguntas.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePreviewStructuredFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    if (file.name.toLowerCase().endsWith('.csv')) {
      const preview = parseAndValidateQuestionsCSV(text);
      setImportPreview(preview);
      setStatusMsg(
        `Vista previa CSV generada: ${preview.validQuestions.length} válidas y ${preview.issues.length} incidencia(s). Revisa y confirma abajo para importar.`
      );
    } else if (file.name.toLowerCase().endsWith('.json')) {
      const preview = parseAndValidateQuestionsJSON(text);
      setImportPreview(preview);
      setStatusMsg(
        `Vista previa JSON generada: ${preview.validQuestions.length} válidas y ${preview.issues.length} incidencia(s). Revisa y confirma abajo.`
      );
    } else {
      setStatusMsg('Selecciona un archivo .csv o .json para el validador estructurado.');
    }
    e.target.value = '';
  };

  const handleConfirmPreviewImport = async () => {
    if (!importPreview || importPreview.validQuestions.length === 0) return;
    await db.questions.bulkPut(importPreview.validQuestions);
    const count = importPreview.validQuestions.length;
    const skipped = importPreview.issues.length;
    setImportPreview(null);
    setStatusMsg(
      `Informe final de importación: ${count} preguntas incorporadas con éxito a IndexedDB (${skipped} filas con error descartadas).`
    );
  };

  const handleParsePastedQuestions = async () => {
    if (!rawPasteText.trim()) return;
    const blocks = rawPasteText
      .trim()
      .split(/\n\s*\n/)
      .filter((b) => b.trim().length > 20);

    const imported: QuestionItem[] = [];
    blocks.forEach((block, idx) => {
      const lines = block
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length >= 5) {
        const statement = lines[0].replace(/^\d+[\.\)\-]\s*/, '');
        const opts = lines.slice(1, 5).map((o) => o.replace(/^[a-dA-D][\.\)\-]\s*/, ''));
        const ansLine = lines.find((l) => /^respuesta|^correcta/i.test(l));
        let correctIndex = 0;
        if (ansLine) {
          if (/B/i.test(ansLine.slice(-3))) correctIndex = 1;
          if (/C/i.test(ansLine.slice(-3))) correctIndex = 2;
          if (/D/i.test(ansLine.slice(-3))) correctIndex = 3;
        }
        imported.push({
          id: `q-imp-${Date.now()}-${idx}`,
          topicId: pasteTopicId,
          epigraphId: `T${String(pasteTopicId).padStart(2, '0')}-EP1`,
          type: 'test_4',
          origin: 'importado_usuario',
          difficulty: 'oposicion_sas',
          statement,
          options: opts,
          correctIndex,
          explanationCorrect: 'Pregunta importada localmente por texto.',
          explanationDistractors: 'Revisar apuntes privados vinculados al tema.',
        });
      }
    });

    if (imported.length === 0) {
      setStatusMsg(
        'Formato no reconocido: separa cada pregunta con una línea en blanco (1 línea enunciado + 4 líneas opciones A/B/C/D + línea opcional "Correcta: B").'
      );
      return;
    }

    await db.questions.bulkPut(imported);
    setRawPasteText('');
    setStatusMsg(`Importadas ${imported.length} pregunta(s) por texto pegado al banco local.`);
  };

  // --- TAB 3: PRIVATE PDF & TOPIC PACKAGE VAULT ---
  const [docTopicId, setDocTopicId] = useState<number>(1);
  const handlePrivateFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isJson = file.name.endsWith('.json');
    let textContent: string | undefined;
    let mime = file.type || 'application/octet-stream';

    if (isJson) {
      textContent = await file.text();
      try {
        const parsed = JSON.parse(textContent);
        if (parsed.sections && parsed.code) {
          mime = 'application/oposas-topic+json';
        }
      } catch {
        // Store as generic file
      }
    }

    await db.documents.put({
      id: `doc-${Date.now()}`,
      title: file.name,
      category: mime === 'application/oposas-topic+json' ? 'apuntes' : 'manual_privado',
      topicId: docTopicId,
      mimeType: mime,
      sizeBytes: file.size,
      textContent,
      blobData: file,
      createdAt: new Date().toISOString(),
    });

    setStatusMsg(
      `Documento "${file.name}" almacenado en el IndexedDB local de este navegador (no se sube a GitHub).`
    );
    e.target.value = '';
  };

  const openStoredBlob = (blob?: Blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  // --- TAB 4: SHA-256 BACKUPS ---
  const handleExportBackup = async () => {
    const payload = await createFullBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oposas-tcae-backup-${new Date().toISOString().slice(0, 10)}.oposas.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Copia de seguridad completa exportada con huella de integridad SHA-256.');
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!window.confirm('¿Verificar firma SHA-256 y fusionar los datos de esta copia en tu navegador?')) {
      return;
    }
    const text = await file.text();
    const res = await validateAndRestoreBackup(text);
    setStatusMsg(res.message);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">
            Administración Local, Editor Visual CRUD, Importador CSV y Biblioteca
          </h1>
          <p className="text-xs md:text-sm opacity-80">
            Gestiona sin login tus {allQuestions.length} preguntas, audita su calidad, importa hojas CSV/Excel con vista previa Zod y guarda tus PDFs privados en IndexedDB.
          </p>
        </div>
        {storageInfo && (
          <div className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 shrink-0">
            <Database className="w-4 h-4 text-emerald-600" />
            <span>
              Espacio local usado: {storageInfo.usedMB} MB / {storageInfo.quotaMB} MB
            </span>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['crud_banco', `1. Editor Visual Banco (${allQuestions.length})`, Edit3],
            ['importador_csv', '2. Importador CSV / JSON (Vista Previa)', FileSpreadsheet],
            ['boveda_pdf', `3. Bóveda PDFs Privados (${docs.length})`, FolderLock],
            ['backups_sha256', '4. Copias Archivo SHA-256', ShieldCheck],
            ['nube_gist', '5. Sync PC / Móvil (GitHub Gist)', Cloud],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold border transition ${
              activeTab === id
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {statusMsg && (
        <div className="p-4 rounded-xl bg-emerald-700 text-white text-xs md:text-sm font-bold shadow flex items-center justify-between gap-3">
          <span>{statusMsg}</span>
          <button onClick={() => setStatusMsg('')} className="underline text-xs">
            Cerrar
          </button>
        </div>
      )}

      {/* TAB 1: VISUAL CRUD & QUALITY AUDITOR */}
      {activeTab === 'crud_banco' && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 flex-1">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Buscar pregunta por texto, código o epígrafe..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
                <select
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(Number(e.target.value))}
                  className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                >
                  <option value={0}>Todos los temas (29)</option>
                  {CATALOG_29_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code} — {t.category}
                    </option>
                  ))}
                </select>
                <label className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer px-2">
                  <input
                    type="checkbox"
                    checked={filterIssuesOnly}
                    onChange={(e) => setFilterIssuesOnly(e.target.checked)}
                  />
                  Solo marcadas / excluidas
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setAuditReport(auditQuestionBank(allQuestions))}
                  className="px-3.5 py-2 rounded-xl border border-amber-500 text-amber-800 dark:text-amber-300 text-xs font-extrabold"
                >
                  Ejecutar Auditoría de Calidad
                </button>
                <button
                  onClick={openCreateQuestion}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
                >
                  <PlusSquare className="w-4 h-4" /> Nueva Pregunta
                </button>
              </div>
            </div>

            {auditReport && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs space-y-1.5">
                <div className="font-extrabold text-amber-900 dark:text-amber-300 flex items-center justify-between">
                  <span>Informe Automático de Control de Calidad del Contenido:</span>
                  <button onClick={() => setAuditReport(null)} className="underline">
                    Ocultar
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  <div>• Preguntas auditadas: <strong>{auditReport.totalAudited}</strong></div>
                  <div>• Duplicados detectados: <strong>{auditReport.duplicateIds.length}</strong></div>
                  <div>• Excluidas temporalmente: <strong>{auditReport.excludedCount}</strong></div>
                  <div>• Sin referencia normativa: <strong>{auditReport.missingNormativeRefCount}</strong></div>
                  <div>• Explicación corta (&lt;15 caract.): <strong>{auditReport.shortExplanationIds.length}</strong></div>
                  <div>
                    • Temas sin preguntas (1-29):{' '}
                    <strong>
                      {auditReport.uncoveredTopics.length === 0
                        ? '0 (29/29 cubiertos)'
                        : auditReport.uncoveredTopics.join(', ')}
                    </strong>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Visual Create / Edit Form Modal-Card */}
          {showEditorForm && (
            <form
              onSubmit={handleSaveQuestionForm}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-600 shadow-lg space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="font-extrabold text-base">
                  {editingId ? `Editando Pregunta (${editingId})` : 'Crear Nueva Pregunta en el Banco Local'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowEditorForm(false)}
                  className="text-xs font-bold opacity-75 hover:opacity-100"
                >
                  Cancelar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Tema (1-29)</label>
                  <select
                    value={formState.topicId}
                    onChange={(e) => {
                      const tid = Number(e.target.value);
                      setFormState({
                        ...formState,
                        topicId: tid,
                        epigraphId: `T${String(tid).padStart(2, '0')}-EP1`,
                      });
                    }}
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    {CATALOG_29_TOPICS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.code} — {t.category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">Código Epígrafe</label>
                  <input
                    type="text"
                    value={formState.epigraphId}
                    onChange={(e) => setFormState({ ...formState, epigraphId: e.target.value })}
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Origen</label>
                  <select
                    value={formState.origin}
                    onChange={(e) =>
                      setFormState({ ...formState, origin: e.target.value as ContentOrigin })
                    }
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="didactico_propio">Didáctico propio</option>
                    <option value="oficial_sas">Oficial SAS verificada</option>
                    <option value="editorial_academia">Estilo Editorial / Academia</option>
                    <option value="importado_usuario">Importado usuario</option>
                    <option value="ia_generado">Generado por IA</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">Formato</label>
                  <select
                    value={formState.type}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        type: e.target.value as QuestionItem['type'],
                      })
                    }
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="test_4">Test 4 opciones</option>
                    <option value="caso_clinico">Caso clínico</option>
                    <option value="concepto_gemelo">Conceptos gemelos</option>
                  </select>
                </div>
              </div>

              <div className="text-xs">
                <label className="font-bold block mb-1">Enunciado de la Pregunta</label>
                <textarea
                  rows={2}
                  value={formState.statement}
                  onChange={(e) => setFormState({ ...formState, statement: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {formState.options.map((opt, idx) => (
                  <div key={idx}>
                    <label className="font-bold flex items-center justify-between mb-1">
                      <span>Opción {String.fromCharCode(65 + idx)}</span>
                      <span className="inline-flex items-center gap-1">
                        <input
                          type="radio"
                          name="correctOpt"
                          checked={formState.correctIndex === idx}
                          onChange={() => setFormState({ ...formState, correctIndex: idx })}
                        />
                        Correcta
                      </span>
                    </label>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const copy = [...formState.options];
                        copy[idx] = e.target.value;
                        setFormState({ ...formState, options: copy });
                      }}
                      className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Justificación de la correcta</label>
                  <textarea
                    rows={2}
                    value={formState.explanationCorrect}
                    onChange={(e) =>
                      setFormState({ ...formState, explanationCorrect: e.target.value })
                    }
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Por qué fallan los distractores</label>
                  <textarea
                    rows={2}
                    value={formState.explanationDistractors}
                    onChange={(e) =>
                      setFormState({ ...formState, explanationDistractors: e.target.value })
                    }
                    className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>
                <div className="space-y-2">
                  <div>
                    <label className="font-bold block mb-1">Referencia Normativa / Clínica</label>
                    <input
                      type="text"
                      value={formState.normativeRef || ''}
                      onChange={(e) => setFormState({ ...formState, normativeRef: e.target.value })}
                      placeholder="Ej. Art. 55 LO 2/2007 / Guía UPP SAS"
                      className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 font-bold text-rose-700 dark:text-rose-400 pt-1">
                    <input
                      type="checkbox"
                      checked={Boolean(formState.excludedFromExams)}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          excludedFromExams: e.target.checked,
                          issueStatus: e.target.checked ? 'en_revision' : 'corregido',
                        })
                      }
                    />
                    Excluir temporalmente de exámenes por revisión
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
                >
                  Guardar Pregunta en IndexedDB
                </button>
              </div>
            </form>
          )}

          {/* Paginated/Scrollable Question List */}
          <div className="space-y-2.5">
            <div className="text-xs opacity-75">
              Mostrando {Math.min(40, filteredQuestions.length)} de {filteredQuestions.length} preguntas coincidentes:
            </div>
            {filteredQuestions.slice(0, 40).map((q) => (
              <div
                key={q.id}
                className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                  q.excludedFromExams
                    ? 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold">
                      {q.epigraphId}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                      {q.origin}
                    </span>
                    {q.excludedFromExams && (
                      <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold">
                        EXCLUIDA TEMPORALMENTE ({q.issueStatus || 'en revisión'})
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-sm">{q.statement}</div>
                  <div className="opacity-75">
                    Correcta: <strong>{String.fromCharCode(65 + q.correctIndex)})</strong>{' '}
                    {q.options[q.correctIndex]}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openEditQuestion(q)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Editar
                  </button>
                  <button
                    onClick={() => toggleExcludeQuestion(q)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                      q.excludedFromExams
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                    title="Marcar error para excluir de test sin eliminarla, o restaurar"
                  >
                    {q.excludedFromExams ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" /> Restaurar
                      </>
                    ) : (
                      <>
                        <Ban className="w-3.5 h-3.5" /> Excluir
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950"
                    title="Eliminar pregunta"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CSV / EXCEL & JSON IMPORTER WITH ZOD PREVIEW */}
      {activeTab === 'importador_csv' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-extrabold text-lg flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                Importador Validado CSV (Excel) y JSON con Vista Previa
              </h2>
              <button
                onClick={handleDownloadCSVTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-extrabold"
              >
                <Download className="w-3.5 h-3.5" /> Descargar Plantilla CSV (Excel)
              </button>
            </div>

            <p className="text-xs opacity-80">
              Flujo seguro obligatorio: 1.º Seleccionar CSV/JSON → 2.º Lectura y validación Zod → 3.º Vista previa e informe de errores por fila → 4.º Confirmación manual antes de guardar.
            </p>

            <label className="cursor-pointer flex flex-col items-center justify-center p-6 border-2 border-dashed border-emerald-500/60 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50 transition text-center">
              <Upload className="w-7 h-7 text-emerald-600 mb-2" />
              <span className="text-xs md:text-sm font-bold">
                Cargar archivo .CSV (separado por «;» o «,») o .JSON para Vista Previa
              </span>
              <input
                type="file"
                accept=".csv,.json"
                onChange={handlePreviewStructuredFile}
                className="hidden"
              />
            </label>

            {importPreview && (
              <div className="p-4 rounded-2xl border-2 border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 space-y-3 text-xs">
                <div className="font-extrabold text-sm flex items-center justify-between">
                  <span>
                    Vista Previa ({importPreview.sourceFormat.toUpperCase()}):{' '}
                    {importPreview.validQuestions.length} válidas de {importPreview.totalRowsRead} leídas
                  </span>
                  <button
                    onClick={() => setImportPreview(null)}
                    className="text-rose-600 underline text-xs"
                  >
                    Cancelar
                  </button>
                </div>

                {importPreview.issues.length > 0 && (
                  <div className="p-3 rounded-xl bg-rose-100 text-rose-950 space-y-1 max-h-36 overflow-y-auto">
                    <div className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" /> Incidencias detectadas (no se importarán):
                    </div>
                    {importPreview.issues.map((iss, idx) => (
                      <div key={idx}>
                        • Fila {iss.rowNumber} ({iss.identifier}): {iss.reason}
                      </div>
                    ))}
                  </div>
                )}

                {importPreview.validQuestions.length > 0 && (
                  <>
                    <div className="max-h-48 overflow-y-auto space-y-1.5">
                      {importPreview.validQuestions.slice(0, 8).map((vq, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          <strong>[{vq.epigraphId}]</strong> {vq.statement} →{' '}
                          <span className="text-emerald-700 font-bold">
                            Correcta: {String.fromCharCode(65 + vq.correctIndex)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleConfirmPreviewImport}
                      className="w-full py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold inline-flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Confirmar e Importar{' '}
                      {importPreview.validQuestions.length} Preguntas Validadas
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Quick Paste Text Importer */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="font-extrabold text-lg flex items-center gap-2">
              <PlusSquare className="w-5 h-5 text-amber-600" />
              Importador Rápido por Texto Copiado (Cuadernillos / Apuntes)
            </h2>
            <select
              value={pasteTopicId}
              onChange={(e) => setPasteTopicId(Number(e.target.value))}
              className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
            >
              {CATALOG_29_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  Asignar a {t.code} — {t.category}
                </option>
              ))}
            </select>
            <textarea
              rows={7}
              value={rawPasteText}
              onChange={(e) => setRawPasteText(e.target.value)}
              placeholder={`Pega preguntas separadas por una línea en blanco:
1. ¿Cuál es el plazo máximo de detención preventiva (Art. 17.2 CE)?
A) 24 horas
B) 48 horas
C) 72 horas
D) 96 horas
Correcta: C`}
              className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono"
            />
            <button
              onClick={handleParsePastedQuestions}
              className="px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700"
            >
              Analizar e Importar Texto al Banco Local
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: PRIVATE PDF VAULT */}
      {activeTab === 'boveda_pdf' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg flex items-center gap-2">
            <FolderLock className="w-5 h-5 text-emerald-600" />
            Bóveda Privada IndexedDB de Manuales PDF, Protocolos y Temas Personalizados
          </h2>
          <p className="text-xs opacity-80">
            Cualquier PDF o manual privado que selecciones aquí se guarda como Blob binario dentro del IndexedDB de tu navegador para consulta offline, sin salir jamás a internet ni a GitHub.
          </p>

          <div className="flex flex-wrap gap-2 items-center text-xs">
            <span className="font-bold">Vincular documento al tema:</span>
            <select
              value={docTopicId}
              onChange={(e) => setDocTopicId(Number(e.target.value))}
              className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              {CATALOG_29_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} — {t.title.slice(0, 65)}
                </option>
              ))}
            </select>
          </div>

          <label className="cursor-pointer flex flex-col items-center justify-center p-6 border-2 border-dashed border-emerald-500/60 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50 transition text-center">
            <Upload className="w-7 h-7 text-emerald-600 mb-2" />
            <span className="text-xs md:text-sm font-bold">
              Guardar PDF, Word o Paquete JSON de Tema en mi IndexedDB
            </span>
            <input
              type="file"
              accept=".pdf,.json,.txt,.doc,.docx"
              onChange={handlePrivateFileUpload}
              className="hidden"
            />
          </label>

          <div className="space-y-2">
            {docs.length === 0 ? (
              <p className="text-xs opacity-70">No hay documentos privados almacenados todavía.</p>
            ) : (
              docs.map((d) => (
                <div
                  key={d.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="truncate">
                      <div className="font-bold truncate">{d.title}</div>
                      <div className="opacity-70">
                        Tema {d.topicId} · {(d.sizeBytes / 1024).toFixed(1)} KB ·{' '}
                        {new Date(d.createdAt).toLocaleDateString('es-ES')}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {d.blobData && (
                      <button
                        onClick={() => openStoredBlob(d.blobData)}
                        className="px-3 py-1 rounded-lg bg-emerald-700 text-white font-bold"
                      >
                        Abrir Offline
                      </button>
                    )}
                    <button
                      onClick={() => db.documents.delete(d.id)}
                      className="p-1 text-rose-600"
                      title="Eliminar documento"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: SHA-256 BACKUPS */}
      {activeTab === 'backups_sha256' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 max-w-2xl">
          <h2 className="font-extrabold text-lg flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            Copias de Seguridad Completas con Verificación SHA-256
          </h2>
          <p className="text-xs opacity-80 leading-relaxed">
            Exporta en un único fichero <code>.oposas.json</code> todo tu banco de preguntas ({allQuestions.length}), historial de simulacros, mapa de calor de fallos, subrayados tricolores, tarjetas SM-2 y progreso por tema. Antes de restaurar una copia en otro dispositivo (PC, tablet o móvil), el sistema recalcula la huella criptográfica SHA-256 para impedir corrupciones o pérdida de datos.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={handleExportBackup}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700"
            >
              <Download className="w-4 h-4" /> Exportar Copia Verificada (.oposas.json)
            </button>
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold">
              <Upload className="w-4 h-4" /> Validar SHA-256 y Fusionar Copia
              <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
            </label>
          </div>

          <div className="mt-6 pt-5 border-t border-rose-200 dark:border-rose-900/60 space-y-2">
            <h3 className="font-extrabold text-sm text-rose-700 dark:text-rose-400">
              Zona de Peligro · Poner Preparación a Cero
            </h3>
            <p className="text-xs opacity-80">
              Si quieres empezar una nueva vuelta limpia borrando todos tus resultados de test, mapa de calor, subrayados y estado de los temas (protegido mediante código numérico aleatorio):
            </p>
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-700 transition"
            >
              <RotateCcw className="w-4 h-4" /> Reiniciar Todos los Avances de Estudio...
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: CLOUD SYNC PC / MOBILE VIA SECRET GITHUB GIST */}
      {activeTab === 'nube_gist' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-extrabold text-lg flex items-center gap-2">
              <Cloud className="w-5 h-5 text-indigo-600" />
              Sincronización Bidireccional PC ↔ Móvil (GitHub Gist Secreto)
            </h2>
            <p className="text-xs opacity-85 leading-relaxed">
              Guarda y fusiona automáticamente todos tus simulacros, mapa de calor de fallos, subrayados tricolores, tarjetas SM-2 y progreso en un <strong>Gist Secreto</strong> de tu propia cuenta de GitHub. Tu token se almacena <strong>exclusivamente en el navegador local</strong> de tu PC y de tu móvil (jamás en el código del repositorio).
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold flex items-center gap-1.5 mb-1">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
                  Personal Access Token de GitHub (con permiso único <code>gist</code>)
                </label>
                <input
                  type="password"
                  value={tokenDraft}
                  onChange={(e) => setTokenDraft(e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">
                  ID del Gist Secreto (Opcional: déjalo vacío y la app lo detectará o creará sola)
                </label>
                <input
                  type="text"
                  value={gistIdDraft}
                  onChange={(e) => setGistIdDraft(e.target.value)}
                  placeholder="Se autocompleta al pulsar Conectar / Sincronizar..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono"
                />
              </div>

              <label className="inline-flex items-center gap-2 font-bold pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSyncGistOnExam}
                  onChange={(e) => setGithubGistConfig({ autoSync: e.target.checked })}
                />
                Sincronizar automáticamente en segundo plano al entregar cada test o simulacro
              </label>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                disabled={gistBusy}
                onClick={async () => {
                  setGistBusy(true);
                  const cleanTok = tokenDraft.trim();
                  setGithubGistConfig({ token: cleanTok, gistId: gistIdDraft.trim() });
                  const res = await syncTwoWayWithGist(cleanTok, gistIdDraft.trim());
                  setGistBusy(false);
                  if (res.ok && res.gistId) {
                    setGistIdDraft(res.gistId);
                    setGithubGistConfig({
                      token: cleanTok,
                      gistId: res.gistId,
                      lastSyncAt: res.syncedAt,
                    });
                  }
                  setStatusMsg(res.message);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 disabled:opacity-40"
              >
                <RefreshCw className={`w-4 h-4 ${gistBusy ? 'animate-spin' : ''}`} />
                {gistBusy ? 'Sincronizando...' : 'Guardar y Sincronizar Ahora (Fusión Inteligente)'}
              </button>

              <button
                disabled={gistBusy}
                onClick={async () => {
                  setGistBusy(true);
                  const res = await findExistingOpoSASGist(tokenDraft.trim());
                  setGistBusy(false);
                  if (res.ok && res.gistId) {
                    setGistIdDraft(res.gistId);
                    setGithubGistConfig({ token: tokenDraft.trim(), gistId: res.gistId });
                  }
                  setStatusMsg(res.message);
                }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold"
              >
                Probar Token / Buscar Gist
              </button>

              {githubGistTokenLocal && (
                <button
                  onClick={() => {
                    clearGithubGistConfig();
                    setTokenDraft('');
                    setGistIdDraft('');
                    setStatusMsg('Credenciales locales de GitHub Gist eliminadas de este navegador.');
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-rose-100 text-rose-900 text-xs font-bold"
                >
                  Desvincular en este dispositivo
                </button>
              )}
            </div>

            {lastGistSyncAt && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs">
                <strong>● Conectado.</strong> Última sincronización exitosa:{' '}
                {new Date(lastGistSyncAt).toLocaleString('es-ES')} · Gist ID:{' '}
                <code>{githubGistIdLocal}</code>
              </div>
            )}
          </div>

          {/* Step-by-step In-App Guide */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs">
            <h3 className="font-extrabold text-base">
              Cómo funciona la Fusión Inteligente sin perder avances
            </h3>
            <ul className="space-y-2 opacity-90 leading-relaxed">
              <li>
                • <strong>1.º Descarga y verifica SHA-256:</strong> Antes de subir nada, la app descarga lo que hiciste en el otro dispositivo y comprueba su firma criptográfica.
              </li>
              <li>
                • <strong>2.º Unión sin borrados:</strong> Une los exámenes hechos en el móvil con los del PC, une todos tus subrayados/post-its y conserva en cada tarjeta SM-2 y en cada tema el nivel de avance más alto o reciente.
              </li>
              <li>
                • <strong>3.º Subida cifrada/verificada al Gist Secreto:</strong> Sube el estado unificado y habilita el botón rápido <strong>«Sincronizar Nube»</strong> en la barra superior de toda la app.
              </li>
              <li>
                • <strong>Nota sobre PDFs pesados:</strong> Los manuales PDF grandes de la Pestaña 3 permanecen solo en el dispositivo donde los subiste para que la sincronización del progreso entre móvil y PC tarde menos de 1 segundo.
              </li>
            </ul>
          </div>
        </div>
      )}

      <ResetProgressModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onResetComplete={(s) =>
          setStatusMsg(
            `Preparación reiniciada con éxito: ${s.examsCleared} exámenes, ${s.topicsCleared} temas y ${s.highlightsCleared} notas borradas.`
          )
        }
      />
    </div>
  );
};
