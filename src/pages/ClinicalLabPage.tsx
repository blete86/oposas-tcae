import React, { useState } from 'react';
import { Activity, Calculator, Flame, Baby, Brain, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { calculateBaremoSAS } from '../services/scoringService';

type ScaleTab = 'braden' | 'norton' | 'glasgow' | 'apgar' | 'wallace' | 'baremo';

export const ClinicalLabPage: React.FC = () => {
  const { baremoMerits, setBaremoMerits } = useAppStore();
  const [activeTab, setActiveTab] = useState<ScaleTab>('braden');
  const [simOposicion100, setSimOposicion100] = useState(76);

  // 1. Braden Scale (6 items -> 6 to 23 pts, inverse)
  const [braden, setBraden] = useState({
    percepcion: 4,
    humedad: 4,
    actividad: 4,
    movilidad: 4,
    nutricion: 4,
    roce: 3, // 1 to 3!
  });
  const bradenTotal =
    braden.percepcion +
    braden.humedad +
    braden.actividad +
    braden.movilidad +
    braden.nutricion +
    braden.roce;

  // 2. Norton Scale (5 items -> 5 to 20 pts, inverse)
  const [norton, setNorton] = useState({
    fisico: 4,
    mental: 4,
    actividad: 4,
    movilidad: 4,
    incontinencia: 4,
  });
  const nortonTotal =
    norton.fisico + norton.mental + norton.actividad + norton.movilidad + norton.incontinencia;

  // 3. Glasgow Coma Scale (3 items -> 3 to 15 pts)
  const [glasgow, setGlasgow] = useState({ ocular: 4, verbal: 5, motora: 6 });
  const glasgowTotal = glasgow.ocular + glasgow.verbal + glasgow.motora;

  // 4. Apgar Neonatal Scale (5 items -> 0 to 10 pts)
  const [apgar, setApgar] = useState({
    color: 2,
    pulso: 2,
    gesto: 2,
    tono: 2,
    respiracion: 2,
  });
  const apgarTotal =
    apgar.color + apgar.pulso + apgar.gesto + apgar.tono + apgar.respiracion;

  // 5. Wallace Rule of 9s (Burn Body Surface Area %)
  const [wallaceSelected, setWallaceSelected] = useState<Record<string, boolean>>({});
  const WALLACE_ZONES = [
    { id: 'cabeza_ant', label: 'Cabeza y cuello Anterior', pct: 4.5 },
    { id: 'cabeza_post', label: 'Cabeza y cuello Posterior', pct: 4.5 },
    { id: 'torax_ant', label: 'Tórax Anterior', pct: 9 },
    { id: 'abdomen_ant', label: 'Abdomen Anterior', pct: 9 },
    { id: 'espalda_sup', label: 'Espalda Superior (Dorsal)', pct: 9 },
    { id: 'espalda_inf', label: 'Zona Lumboglútea Posterior', pct: 9 },
    { id: 'msd', label: 'Miembro Superior Derecho completo', pct: 9 },
    { id: 'msi', label: 'Miembro Superior Izquierdo completo', pct: 9 },
    { id: 'mid', label: 'Miembro Inferior Derecho completo', pct: 18 },
    { id: 'mii', label: 'Miembro Inferior Izquierdo completo', pct: 18 },
    { id: 'perine', label: 'Periné / Genitales', pct: 1 },
  ];
  const wallaceTotal = WALLACE_ZONES.reduce(
    (sum, z) => sum + (wallaceSelected[z.id] ? z.pct : 0),
    0
  );

  // 6. SAS Concurso-Oposicion Baremo
  const baremoCalc = calculateBaremoSAS(baremoMerits);
  const globalFinalScore = Number(
    (simOposicion100 * 0.5 + baremoCalc.totalConcurso100 * 0.5).toFixed(2)
  );

  const TABS: { id: ScaleTab; label: string; icon: React.ElementType }[] = [
    { id: 'braden', label: 'Braden UPP (6-23)', icon: ShieldAlert },
    { id: 'norton', label: 'Norton UPP (5-20)', icon: Activity },
    { id: 'glasgow', label: 'Glasgow Coma (3-15)', icon: Brain },
    { id: 'apgar', label: 'Test Apgar (0-10)', icon: Baby },
    { id: 'wallace', label: 'Quemados Wallace (%)', icon: Flame },
    { id: 'baremo', label: 'Baremo Concurso SAS', icon: Calculator },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">
          Laboratorio Clínico Interactivo TCAE y Simulador de Baremo SAS
        </h1>
        <p className="text-xs md:text-sm opacity-80">
          Practica de forma visual e interactiva las escalas clínicas más preguntadas por el tribunal del SAS y calcula tu puntuación estimada de Concurso-Oposición.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition ${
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

      {/* 1. BRADEN SCALE */}
      {activeTab === 'braden' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg">
            Escala de BRADEN — Elección Guía UPP del SAS (Tema 27)
          </h2>
          <p className="text-xs opacity-75">
            Escala INVERSA de 6 ítems (rango 6 a 23 puntos, porque «Roce y peligro de lesiones» puntúa solo de 1 a 3). &le;12 = Alto riesgo | 13-14 = Moderado | 15-16 = Bajo.
          </p>

          {(
            [
              ['percepcion', '1. Percepción Sensorial', ['1 Completamente limitada', '2 Muy limitada', '3 Ligeramente limitada', '4 Sin limitaciones']],
              ['humedad', '2. Exposición a la Humedad', ['1 Constantemente húmeda', '2 A menudo húmeda', '3 Ocasionalmente húmeda', '4 Raramente húmeda']],
              ['actividad', '3. Actividad', ['1 Encamado', '2 En silla', '3 Deambula ocasionalmente', '4 Deambula frecuentemente']],
              ['movilidad', '4. Movilidad', ['1 Completamente inmóvil', '2 Muy limitada', '3 Ligeramente limitada', '4 Sin limitaciones']],
              ['nutricion', '5. Nutrición', ['1 Muy pobre', '2 Probablemente inadecuada', '3 Adecuada', '4 Excelente']],
              ['roce', '6. Roce y Peligro de Lesiones (¡Solo 1 a 3 pts!)', ['1 Problema (cizalla frecuente)', '2 Problema potencial', '3 No existe problema aparente']],
            ] as const
          ).map(([key, label, opts]) => (
            <div key={key} className="space-y-1">
              <div className="text-xs font-bold">{label}</div>
              <div className={`grid grid-cols-1 ${opts.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-1.5`}>
                {opts.map((txt, idx) => {
                  const val = idx + 1;
                  return (
                    <button
                      key={val}
                      onClick={() => setBraden({ ...braden, [key]: val })}
                      className={`p-2 rounded-lg text-xs font-semibold border ${
                        braden[key] === val
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {txt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div
            className={`p-4 rounded-xl font-extrabold text-sm flex flex-wrap items-center justify-between gap-2 ${
              bradenTotal <= 12
                ? 'bg-rose-100 text-rose-900'
                : bradenTotal <= 14
                ? 'bg-amber-100 text-amber-900'
                : bradenTotal <= 16
                ? 'bg-sky-100 text-sky-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <span>Puntuación Braden: {bradenTotal} / 23 puntos</span>
            <span>
              {bradenTotal <= 12
                ? 'ALTO RIESGO DE UPP (<=12)'
                : bradenTotal <= 14
                ? 'RIESGO MODERADO (13-14)'
                : bradenTotal <= 16
                ? 'RIESGO BAJO (15-16)'
                : 'SIN RIESGO APARENTE (>=17)'}
            </span>
          </div>
        </div>
      )}

      {/* 2. NORTON SCALE */}
      {activeTab === 'norton' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg">Escala de NORTON — Riesgo de UPP (Tema 27)</h2>
          <p className="text-xs opacity-75">
            Escala INVERSA de 5 ítems (rango 5 a 20 puntos). &le;14 = Riesgo evidente | &le;12 = Alto riesgo.
          </p>

          {(
            [
              ['fisico', '1. Estado Físico General', ['1 Muy malo', '2 Pobre', '3 Mediano', '4 Bueno']],
              ['mental', '2. Estado Mental', ['1 Estuporoso/Coma', '2 Confuso', '3 Apático', '4 Alerta']],
              ['actividad', '3. Actividad', ['1 Encamado', '2 Sentado', '3 Camina con ayuda', '4 Ambulante']],
              ['movilidad', '4. Movilidad', ['1 Inmóvil', '2 Muy limitada', '3 Disminuida', '4 Total']],
              ['incontinencia', '5. Incontinencia', ['1 Urinaria y fecal', '2 Urinaria o fecal', '3 Ocasional', '4 Ninguna']],
            ] as const
          ).map(([key, label, opts]) => (
            <div key={key} className="space-y-1">
              <div className="text-xs font-bold">{label}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {opts.map((txt, idx) => {
                  const val = idx + 1;
                  return (
                    <button
                      key={val}
                      onClick={() => setNorton({ ...norton, [key]: val })}
                      className={`p-2 rounded-lg text-xs font-semibold border ${
                        norton[key] === val
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {txt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div
            className={`p-4 rounded-xl font-extrabold text-sm flex items-center justify-between ${
              nortonTotal <= 12
                ? 'bg-rose-100 text-rose-900'
                : nortonTotal <= 14
                ? 'bg-amber-100 text-amber-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <span>Puntuación Norton: {nortonTotal} / 20</span>
            <span>
              {nortonTotal <= 12
                ? 'ALTO RIESGO (<=12)'
                : nortonTotal <= 14
                ? 'RIESGO EVIDENTE / MEDIO (13-14)'
                : 'RIESGO MÍNIMO (>14)'}
            </span>
          </div>
        </div>
      )}

      {/* 3. GLASGOW COMA SCALE */}
      {activeTab === 'glasgow' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg">
            Escala de Coma de GLASGOW — Valoración Neurológica (Tema 23)
          </h2>
          <p className="text-xs opacity-75">
            Rango oficial: de 3 (mínimo posible) a 15 puntos (Ocular 4 + Verbal 5 + Motora 6). &le;8 = Coma grave / protección vía aérea.
          </p>

          {(
            [
              ['ocular', 'Apertura Ocular (O: 1 - 4)', ['1 Ninguna', '2 Al dolor/presión', '3 A la orden verbal', '4 Espontánea']],
              ['verbal', 'Respuesta Verbal (V: 1 - 5)', ['1 Ninguna', '2 Sonidos incomprensibles', '3 Palabras inapropiadas', '4 Confuso', '5 Orientado']],
              ['motora', 'Respuesta Motora (M: 1 - 6)', ['1 Ninguna', '2 Extensión (descerebración)', '3 Flexión anormal (decorticación)', '4 Retirada al dolor', '5 Localiza el dolor', '6 Obedece órdenes']],
            ] as const
          ).map(([key, label, opts]) => (
            <div key={key} className="space-y-1">
              <div className="text-xs font-bold">{label}</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {opts.map((txt, idx) => {
                  const val = idx + 1;
                  return (
                    <button
                      key={val}
                      onClick={() => setGlasgow({ ...glasgow, [key]: val })}
                      className={`p-2 rounded-lg text-xs font-semibold border ${
                        glasgow[key] === val
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {txt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div
            className={`p-4 rounded-xl font-extrabold text-sm flex items-center justify-between ${
              glasgowTotal <= 8
                ? 'bg-rose-100 text-rose-900'
                : glasgowTotal <= 12
                ? 'bg-amber-100 text-amber-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <span>
              Glasgow Total: {glasgowTotal} / 15 (O{glasgow.ocular} V{glasgow.verbal} M{glasgow.motora})
            </span>
            <span>
              {glasgowTotal <= 8
                ? 'TCE GRAVE / COMA (<=8)'
                : glasgowTotal <= 12
                ? 'TCE MODERADO (9-12)'
                : 'TCE LEVE / NORMAL (13-15)'}
            </span>
          </div>
        </div>
      )}

      {/* 4. APGAR NEONATAL */}
      {activeTab === 'apgar' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg">
            Test de APGAR — Vitalidad del Recién Nacido al 1' y 5' (Tema 28)
          </h2>
          <p className="text-xs opacity-75">
            5 signos puntuados con 0, 1 o 2 puntos (rango 0 a 10). 7-10 = Normal | 4-6 = Depresión moderada | 0-3 = Depresión grave.
          </p>

          {(
            [
              ['color', 'A · Apariencia (Color)', ['0 Azul o pálido total', '1 Cuerpo rosado, manos/pies azules (acrocianosis)', '2 Completamente rosado']],
              ['pulso', 'P · Pulso (Frecuencia Cardíaca)', ['0 Ausente', '1 < 100 lpm', '2 >= 100 lpm']],
              ['gesto', 'G · Gesto (Irritabilidad refleja)', ['0 Sin respuesta', '1 Mueca débil', '2 Llanto vigoroso / tos / estornudo']],
              ['tono', 'A · Actividad (Tono muscular)', ['0 Flácido', '1 Alguna flexión extremidades', '2 Movimientos activos en flexión']],
              ['respiracion', 'R · Respiración', ['0 Ausente', '1 Lenta, irregular', '2 Buena, llanto fuerte']],
            ] as const
          ).map(([key, label, opts]) => (
            <div key={key} className="space-y-1">
              <div className="text-xs font-bold">{label}</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                {opts.map((txt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setApgar({ ...apgar, [key]: idx })}
                    className={`p-2 rounded-lg text-xs font-semibold border ${
                      apgar[key] === idx
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {txt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div
            className={`p-4 rounded-xl font-extrabold text-sm flex items-center justify-between ${
              apgarTotal <= 3
                ? 'bg-rose-100 text-rose-900'
                : apgarTotal <= 6
                ? 'bg-amber-100 text-amber-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <span>Puntuación Apgar: {apgarTotal} / 10</span>
            <span>
              {apgarTotal <= 3
                ? 'DEPRESIÓN NEONATAL GRAVE (0-3)'
                : apgarTotal <= 6
                ? 'DEPRESIÓN MODERADA (4-6)'
                : 'ADAPTACIÓN NORMAL (7-10)'}
            </span>
          </div>
        </div>
      )}

      {/* 5. WALLACE RULE OF 9s */}
      {activeTab === 'wallace' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-extrabold text-lg">
                Calculadora Interactiva Regla de los 9 de WALLACE — Adulto (Tema 23)
              </h2>
              <p className="text-xs opacity-75">
                Marca las regiones anatómicas afectadas para entrenar cálculos rápidos de Superficie Corporal Quemada (% SCQ).
              </p>
            </div>
            <button
              onClick={() => setWallaceSelected({})}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold"
            >
              Limpiar selección
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {WALLACE_ZONES.map((z) => {
              const active = Boolean(wallaceSelected[z.id]);
              return (
                <button
                  key={z.id}
                  onClick={() =>
                    setWallaceSelected({ ...wallaceSelected, [z.id]: !active })
                  }
                  className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${
                    active
                      ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span>{z.label}</span>
                  <span className="px-2 py-0.5 rounded bg-black/15">{z.pct} %</span>
                </button>
              );
            })}
          </div>

          <div
            className={`p-4 rounded-xl font-extrabold text-sm flex items-center justify-between ${
              wallaceTotal >= 25
                ? 'bg-rose-100 text-rose-900'
                : wallaceTotal >= 15
                ? 'bg-amber-100 text-amber-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <span>Superficie Corporal Quemada Total: {wallaceTotal} % SCQ</span>
            <span>
              {wallaceTotal >= 25
                ? 'GRAN QUEMADO CRÍTICO (>=25 % adulto)'
                : wallaceTotal >= 15
                ? 'QUEMADO MODERADO-GRAVE'
                : 'EXTENSIÓN LOCALIZADA (<15 %)'}
            </span>
          </div>
        </div>
      )}

      {/* 6. SAS BAREMO CONCURSO-OPOSICIÓN */}
      {activeTab === 'baremo' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 max-w-2xl">
          <h2 className="font-extrabold text-lg flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-600" />
            Simulador Privado Concurso-Oposición SAS (0 - 100 pts)
          </h2>
          <p className="text-xs opacity-75">
            Estimación orientativa combinando tu nota de examen sobre 100 con tu autobaremo de méritos guardado localmente (los topes exactos por apartado pueden variar según cada convocatoria BOJA).
          </p>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold block mb-1">
                Nota simulada Fase Oposición (0 - 100 puntos SAS): {simOposicion100} pts
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={simOposicion100}
                onChange={(e) => setSimOposicion100(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">Meses trabajados TCAE en SAS/SNS</label>
                <input
                  type="number"
                  min={0}
                  value={baremoMerits.monthsSAS}
                  onChange={(e) =>
                    setBaremoMerits({ ...baremoMerits, monthsSAS: Number(e.target.value) })
                  }
                  className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Créditos Formación Continuada (CFC)</label>
                <input
                  type="number"
                  min={0}
                  value={baremoMerits.cfcCredits}
                  onChange={(e) =>
                    setBaremoMerits({ ...baremoMerits, cfcCredits: Number(e.target.value) })
                  }
                  className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Títulos académicos oficiales extra</label>
                <input
                  type="number"
                  min={0}
                  value={baremoMerits.officialTitles}
                  onChange={(e) =>
                    setBaremoMerits({ ...baremoMerits, officialTitles: Number(e.target.value) })
                  }
                  className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Exámenes OEP SAS previos superados</label>
                <input
                  type="number"
                  min={0}
                  value={baremoMerits.examsPassedPrevOEP}
                  onChange={(e) =>
                    setBaremoMerits({ ...baremoMerits, examsPassedPrevOEP: Number(e.target.value) })
                  }
                  className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5 text-xs md:text-sm">
            <div className="flex justify-between">
              <span>Puntos estimados Concurso (máx. 100):</span>
              <strong>{baremoCalc.totalConcurso100} pts</strong>
            </div>
            <div className="flex justify-between">
              <span>Puntos Fase Oposición (máx. 100):</span>
              <strong>{simOposicion100} pts</strong>
            </div>
            <div className="flex justify-between text-base font-extrabold text-indigo-900 dark:text-indigo-300 pt-2 border-t border-indigo-200 dark:border-indigo-800">
              <span>Media Ponderada Concurso-Oposición (50/50):</span>
              <span>{globalFinalScore} / 100</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
