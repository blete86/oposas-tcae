import React, { useEffect, useState } from 'react';
import { AlertTriangle, RefreshCw, Trash2, X } from 'lucide-react';
import {
  generateRandomConfirmationCode,
  resetAllStudyProgress,
  ResetProgressSummary,
} from '../services/resetService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onResetComplete?: (summary: ResetProgressSummary) => void;
}

export const ResetProgressModal: React.FC<Props> = ({ isOpen, onClose, onResetComplete }) => {
  const [randomCode, setRandomCode] = useState<string>(() => generateRandomConfirmationCode());
  const [typedCode, setTypedCode] = useState<string>('');
  const [factoryWipe, setFactoryWipe] = useState<boolean>(false);
  const [busy, setBusy] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setRandomCode(generateRandomConfirmationCode());
      setTypedCode('');
      setFactoryWipe(false);
      setBusy(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isCodeMatch = typedCode.trim() === randomCode;

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCodeMatch || busy) return;
    setBusy(true);
    try {
      const summary = await resetAllStudyProgress({ factoryWipeCustomContent: factoryWipe });
      onResetComplete?.(summary);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-2 border-rose-500 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-rose-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h2 id="reset-modal-title" className="font-extrabold text-base">
              Reiniciar Todos los Avances de Estudio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 transition"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleConfirmReset} className="p-5 space-y-4 text-xs md:text-sm">
          <p className="font-medium leading-relaxed text-slate-700 dark:text-slate-200">
            Esta acción pondrá tu preparación a cero en este dispositivo y borrará:
          </p>

          <ul className="space-y-1.5 pl-4 list-disc text-xs text-slate-700 dark:text-slate-300">
            <li>Historial completo de test, simulacros, notas y Mapa de Calor de fallos.</li>
            <li>Estados de estudio/dominio de los 29 temas y racha de días activos.</li>
            <li>Subrayados tricolores, notas al margen y post-its fijados.</li>
            <li>Intervalos de repetición espaciada (SM-2) de todas las tarjetas de memoria.</li>
          </ul>

          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={factoryWipe}
              onChange={(e) => setFactoryWipe(e.target.checked)}
              className="mt-0.5"
            />
            <span className="text-rose-950 dark:text-rose-200">
              <strong>Restauración total de fábrica (opcional):</strong> borrar también las preguntas personalizadas y los PDFs privados que hayas importado manualmente.
            </span>
          </label>

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              Código aleatorio de seguridad requerido
            </div>
            <div className="flex items-center justify-center gap-3">
              <span
                data-testid="reset-random-code"
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-950 text-amber-400 font-mono text-2xl font-black tracking-[0.25em] select-all border border-slate-700"
              >
                {randomCode}
              </span>
              <button
                type="button"
                onClick={() => {
                  setRandomCode(generateRandomConfirmationCode());
                  setTypedCode('');
                }}
                className="p-2 rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                title="Generar otro número aleatorio"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Introduce exactamente los 5 dígitos mostrados arriba para desbloquear el borrado:
            </p>
            <input
              type="text"
              inputMode="numeric"
              autoFocus
              value={typedCode}
              onChange={(e) => setTypedCode(e.target.value)}
              placeholder="Escribe el número de 5 cifras..."
              className="w-full text-center font-mono text-lg font-extrabold tracking-widest p-2.5 rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-rose-500 outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!isCodeMatch || busy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 text-white font-extrabold text-xs hover:bg-rose-700 disabled:opacity-35 disabled:cursor-not-allowed transition shadow"
            >
              <Trash2 className="w-4 h-4" />
              {busy ? 'Borrando avances...' : 'Confirmar y Borrar Avances'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
