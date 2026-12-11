import { CATALOG_29_TOPICS } from '../data/catalog29';
import { TopicFullData } from '../types/domain';
import { db } from '../db/database';

export async function loadTopicData(topicId: number): Promise<TopicFullData> {
  // 1. Check if user imported an updated custom JSON version of this topic in IndexedDB documents
  const customDoc = await db.documents
    .where('topicId')
    .equals(topicId)
    .filter((d) => d.mimeType === 'application/oposas-topic+json' && Boolean(d.textContent))
    .first();

  if (customDoc && customDoc.textContent) {
    try {
      return JSON.parse(customDoc.textContent) as TopicFullData;
    } catch {
      // Fall back to static bundle if corrupted
    }
  }

  // 2. Try loading official static JSON file from public/data/temas/tema-XX.json
  const padded = String(topicId).padStart(2, '0');
  const catalogEntry = CATALOG_29_TOPICS.find((t) => t.id === topicId) || CATALOG_29_TOPICS[0];

  if (catalogEntry.hasFullContent) {
    try {
      const baseUrl = import.meta.env.BASE_URL || '/';
      const res = await fetch(`${baseUrl}data/temas/tema-${padded}.json`);
      if (res.ok) {
        return (await res.json()) as TopicFullData;
      }
    } catch {
      // Fallback below
    }
  }

  // 3. Honest structured BOJA nº 153 blueprint for topics scheduled in upcoming content batches
  return {
    id: catalogEntry.id,
    code: catalogEntry.code,
    title: catalogEntry.title,
    block: catalogEntry.block,
    version: '0.9-estructura-boja',
    lastReviewed: catalogEntry.lastUpdated,
    status: catalogEntry.status,
    sources: [
      'Programa Oficial TCAE Servicio Andaluz de Salud — Resolución 31/07/2024 (BOJA n.º 153, Anexo VIII)'
    ],
    objectives: catalogEntry.officialEpigraphs.map(
      (ep) => `Dominar los contenidos oficiales y preguntas frecuentes de: ${ep}`
    ),
    sections: catalogEntry.officialEpigraphs.map((ep) => {
      const [epCode, ...rest] = ep.split(':');
      return {
        id: epCode.trim(),
        title: ep,
        contentHtml: `<div class="p-4 rounded-xl border border-amber-300 bg-amber-50/80 text-amber-950">
          <p class="font-semibold mb-1">Estado honesto de validación: Epígrafe oficial estructurado (Pendiente de lote completo)</p>
          <p class="text-sm">Siguiendo las reglas de rigor de OpoSAS Andalucía, este tema no contiene texto genérico de relleno. Su estructura oficial del <strong>BOJA n.º 153</strong> (${rest.join(':').trim()}) ya está indexada y conectada al banco de test, subrayador, notas y biblioteca privada.</p>
          <p class="text-sm mt-2">Puedes cargar ya tus propios apuntes/PDFs de este tema en <strong>Biblioteca / Administración</strong> (se guardan solo en tu IndexedDB local) o inyectar el siguiente paquete JSON de contenido validado.</p>
        </div>`,
        normativeRefs: ['BOJA n.º 153 (07/08/2024) — Anexo VIII TCAE']
      };
    }),
    expressSummary: catalogEntry.officialEpigraphs,
    examRadar: [
      {
        questionPattern: `Puntos clave del ${catalogEntry.code} (${catalogEntry.category})`,
        whatTribunalAsks: 'Conceptos normativos y protocolos asistenciales del SSPA incluidos en los epígrafes oficiales del BOJA n.º 153.',
        classicTrap: 'Confundir escalas, plazos legales o límites competenciales entre TCAE y Enfermería.',
        goldenAnswer: 'Revisa las preguntas vinculadas de este tema en el módulo Entrenamiento y Simulacros.',
        frequencyTag: `Frecuencia ${catalogEntry.examFrequency.replace('_', ' ')}`
      }
    ],
    comparisonTables: [],
    mindMap: {
      id: `mm-${catalogEntry.code}`,
      label: `${catalogEntry.code}: ${catalogEntry.category}`,
      detail: catalogEntry.block === 'comun' ? 'Temario Común SAS' : 'Temario Específico TCAE',
      children: catalogEntry.officialEpigraphs.map((ep, idx) => ({
        id: `mm-${catalogEntry.code}-${idx}`,
        label: ep
      }))
    },
    visualThinkingType: 'generico'
  };
}
