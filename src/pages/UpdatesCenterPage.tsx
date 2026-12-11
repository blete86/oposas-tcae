import React, { useEffect, useState } from 'react';
import { Bell, ExternalLink, RefreshCw } from 'lucide-react';

interface UpdateFeed {
  lastChecked: string;
  convocatoriaReferencia: string;
  items: {
    id: string;
    date: string;
    source: string;
    title: string;
    summary: string;
    affectedTopics: number[];
    url: string;
    status: string;
  }[];
}

export const UpdatesCenterPage: React.FC = () => {
  const [feed, setFeed] = useState<UpdateFeed | null>(null);

  const fetchFeed = async () => {
    try {
      const baseUrl = import.meta.env.BASE_URL || '/';
      const res = await fetch(`${baseUrl}data/updates-feed.json?t=${Date.now()}`);
      if (res.ok) {
        setFeed((await res.json()) as UpdateFeed);
      }
    } catch {
      // Offline graceful fallback
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-600" /> Centro de Actualizaciones Oficiales (SAS · BOJA · BOE)
          </h1>
          <p className="text-xs md:text-sm opacity-80">
            Alimentado mediante GitHub Actions sin servidor propio y enlaces directos a boletines oficiales para mantener el temario vivo.
          </p>
        </div>
        <button
          onClick={fetchFeed}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
        >
          <RefreshCw className="w-4 h-4" /> Comprobar Feed
        </button>
      </div>

      {feed && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs space-y-1">
          <div>
            <strong>Base Normativa Activa:</strong> {feed.convocatoriaReferencia}
          </div>
          <div className="opacity-75">
            Última verificación registrada por el repositorio: {new Date(feed.lastChecked).toLocaleString('es-ES')}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {feed?.items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">
                {item.source} · {item.date}
              </span>
              <span className="font-bold uppercase text-emerald-700 dark:text-emerald-400">
                Estado: {item.status}
              </span>
            </div>
            <h2 className="font-extrabold text-base">{item.title}</h2>
            <p className="text-xs md:text-sm opacity-85">{item.summary}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
              <span>
                Temas relacionados:{' '}
                <strong>{item.affectedTopics.map((t) => `T${String(t).padStart(2, '0')}`).join(', ')}</strong>
              </span>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 underline"
              >
                Abrir portal oficial <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
