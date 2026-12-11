import React from 'react';
import { Printer } from 'lucide-react';
import { TopicFullData } from '../types/domain';

interface Props {
  type: TopicFullData['visualThinkingType'];
  topicTitle: string;
}

export const VisualThinkingCanvas: React.FC<Props> = ({ type, topicTitle }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800/70 p-4 rounded-xl">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Visual Thinking · Lámina Vectorial Imprimible SAS
          </span>
          <h3 className="font-bold text-base md:text-lg">{topicTitle}</h3>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition"
        >
          <Printer className="w-4 h-4" /> Imprimir Lámina
        </button>
      </div>

      {type === 'constitucion_piramide' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-4 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
              Pirámide de Garantías del Título I (Art. 53 CE)
            </h4>
            <svg viewBox="0 0 520 340" className="w-full h-auto" role="img" aria-label="Pirámide de garantías constitucionales Art. 53 CE">
              <polygon points="260,20 370,120 150,120" fill="#059669" stroke="#065f46" strokeWidth="2" />
              <text x="260" y="72" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">NIVEL 1: MÁXIMO</text>
              <text x="260" y="90" textAnchor="middle" fill="#ecfdf5" fontSize="11">Art. 14 + Secc. 1.ª (15-29)</text>
              <text x="260" y="107" textAnchor="middle" fill="#d1fae5" fontSize="10">Ley Orgánica · AMPARO TC</text>

              <polygon points="145,126 375,126 435,220 85,220" fill="#0284c7" stroke="#075985" strokeWidth="2" />
              <text x="260" y="158" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">NIVEL 2: MEDIO (Sección 2.ª: Arts. 30 a 38)</text>
              <text x="260" y="178" textAnchor="middle" fill="#e0f2fe" fontSize="11">Derechos y deberes de los ciudadanos · Reserva de Ley Ordinaria</text>
              <text x="260" y="198" textAnchor="middle" fill="#bae6fd" fontSize="10">SIN Recurso de Amparo (única excepción: Objeción Conciencia Art. 30.2)</text>

              <polygon points="80,226 440,226 500,322 20,322" fill="#d97706" stroke="#92400e" strokeWidth="2" />
              <text x="260" y="258" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">NIVEL 3: PRINCIPIOS RECTORES (Cap. III: Arts. 39 a 52)</text>
              <text x="260" y="280" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="bold">★ AQUÍ ESTÁ SALUD (Art. 43) y DISCAPACIDAD (Art. 49 Ref. 2024) ★</text>
              <text x="260" y="302" textAnchor="middle" fill="#fffbeb" fontSize="10">SIN Amparo TC · Solo alegables ante Jurisdicción ordinaria según leyes que los desarrollen</text>
            </svg>
          </div>

          <div className="p-4 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
              Reparto Constitucional en Sanidad + 3 Reformas CE
            </h4>
            <svg viewBox="0 0 520 340" className="w-full h-auto" role="img" aria-label="Esquema de competencias sanitarias y reformas CE">
              <rect x="18" y="18" width="232" height="175" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="134" y="45" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="bold">ESTADO (Art. 149.1.16.ª)</text>
              <text x="134" y="65" textAnchor="middle" fill="#047857" fontSize="11">Competencia EXCLUSIVA:</text>
              <text x="34" y="95" fill="#064e3b" fontSize="12" fontWeight="bold">1. Sanidad EXTERIOR</text>
              <text x="34" y="122" fill="#064e3b" fontSize="12" fontWeight="bold">2. BASES y COORDINACIÓN</text>
              <text x="48" y="138" fill="#065f46" fontSize="11">general de la sanidad</text>
              <text x="34" y="164" fill="#064e3b" fontSize="12" fontWeight="bold">3. LEGISLACIÓN sobre</text>
              <text x="48" y="180" fill="#065f46" fontSize="11">productos farmacéuticos</text>

              <rect x="270" y="18" width="232" height="175" rx="14" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
              <text x="386" y="45" textAnchor="middle" fill="#075985" fontSize="13" fontWeight="bold">CC.AA. (Art. 148.1.21.ª)</text>
              <text x="386" y="65" textAnchor="middle" fill="#0369a1" fontSize="11">Andalucía (Art. 55 EAA):</text>
              <text x="286" y="95" fill="#0c4a6e" fontSize="12" fontWeight="bold">• Sanidad e Higiene interior</text>
              <text x="286" y="122" fill="#0c4a6e" fontSize="12" fontWeight="bold">• Organización centros SSPA</text>
              <text x="286" y="149" fill="#0c4a6e" fontSize="12" fontWeight="bold">• Ejecución farmacéutica</text>
              <text x="286" y="176" fill="#0c4a6e" fontSize="11">• Salud pública autonómica</text>

              <rect x="18" y="212" width="484" height="110" rx="14" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
              <text x="260" y="236" textAnchor="middle" fill="#854d0e" fontSize="13" fontWeight="bold">LAS 3 ÚNICAS REFORMAS DE LA CE 1978 (Todas por Vía Art. 167)</text>
              <text x="95" y="268" textAnchor="middle" fill="#713f12" fontSize="12" fontWeight="bold">1992 · Art. 13.2</text>
              <text x="95" y="288" textAnchor="middle" fill="#854d0e" fontSize="10">"y pasivo" municipal</text>
              <text x="260" y="268" textAnchor="middle" fill="#713f12" fontSize="12" fontWeight="bold">2011 · Art. 135</text>
              <text x="260" y="288" textAnchor="middle" fill="#854d0e" fontSize="10">Estabilidad presupuestaria</text>
              <text x="420" y="268" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="bold">2024 · Art. 49 (¡NUEVA!)</text>
              <text x="420" y="288" textAnchor="middle" fill="#991b1b" fontSize="10">"Personas con discapacidad"</text>
            </svg>
          </div>
        </div>
      )}

      {type === 'estatuto_competencias' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Estatuto de Autonomía LO 2/2007 · Triángulo de Salud (Arts. 20, 22 y 55)
          </h4>
          <svg viewBox="0 0 680 270" className="w-full h-auto" role="img" aria-label="Estatuto Andalucía Art. 55 y Art. 22">
            <rect x="14" y="14" width="208" height="242" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="118" y="40" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="bold">ART. 55.1 EXCLUSIVAS</text>
            <text x="28" y="70" fill="#064e3b" fontSize="11" fontWeight="bold">1. Organización, evaluación,</text>
            <text x="28" y="86" fill="#064e3b" fontSize="11">inspección y control centros</text>
            <text x="28" y="114" fill="#064e3b" fontSize="11" fontWeight="bold">2. Ordenación farmacéutica</text>
            <text x="28" y="142" fill="#064e3b" fontSize="11" fontWeight="bold">3. Investigación terapéutica</text>
            <rect x="28" y="192" width="180" height="46" rx="8" fill="#059669" />
            <text x="118" y="212" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">ART. 55.3 EJECUCIÓN:</text>
            <text x="118" y="228" textAnchor="middle" fill="#d1fae5" fontSize="10">Productos farmacéuticos</text>

            <rect x="236" y="14" width="208" height="242" rx="14" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="340" y="40" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="bold">ART. 55.2 COMPARTIDAS</text>
            <text x="250" y="70" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Sanidad INTERIOR</text>
            <text x="250" y="98" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Salud PÚBLICA y vigilancia</text>
            <text x="250" y="126" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Prestaciones sanitarias y</text>
            <text x="250" y="142" fill="#1e3a8a" fontSize="11">salud mental</text>
            <text x="250" y="170" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Régimen estatutario y</text>
            <text x="250" y="186" fill="#1e3a8a" fontSize="11">formación personal SSPA</text>

            <rect x="458" y="14" width="208" height="242" rx="14" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="562" y="40" textAnchor="middle" fill="#854d0e" fontSize="13" fontWeight="bold">DERECHOS Y JUNTA</text>
            <text x="472" y="68" fill="#991b1b" fontSize="11" fontWeight="bold">★ ART. 20: Voluntad Vital</text>
            <text x="472" y="84" fill="#713f12" fontSize="10">Anticipada + Dolor + Muerte digna</text>
            <text x="472" y="112" fill="#854d0e" fontSize="11" fontWeight="bold">★ ART. 22.2: Libre elección,</text>
            <text x="472" y="128" fill="#713f12" fontSize="10">2.ª opinión, tiempos máx., consejo</text>
            <text x="472" y="144" fill="#713f12" fontSize="10">genético, salud mental (22.3)</text>
            <text x="472" y="176" fill="#854d0e" fontSize="11" fontWeight="bold">★ ART. 99 Junta (Sevilla):</text>
            <text x="472" y="194" fill="#713f12" fontSize="10">Parlamento (109+) + Presidencia</text>
            <text x="472" y="210" fill="#713f12" fontSize="10">+ Consejo Gobierno (TSJA Granada)</text>
          </svg>
        </div>
      )}

      {type === 'organizacion_sspa' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Organigrama SAS (Decreto 189/2026) y Circuito del Plan Andaluz de Salud
          </h4>
          <svg viewBox="0 0 680 290" className="w-full h-auto" role="img" aria-label="Organigrama SAS Decreto 189/2026">
            <rect x="180" y="12" width="320" height="42" rx="10" fill="#065f46" />
            <text x="340" y="30" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">CONSEJERÍA DE PRESIDENCIA, SANIDAD Y EMERGENCIAS</text>
            <text x="340" y="45" textAnchor="middle" fill="#a7f3d0" fontSize="10">Viceconsejería de Sanidad y Consumo (Decreto 189/2026)</text>

            <rect x="215" y="68" width="250" height="40" rx="10" fill="#059669" />
            <text x="340" y="86" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">SAS · Agencia Administrativa</text>
            <text x="340" y="100" textAnchor="middle" fill="#ecfdf5" fontSize="10">Dirección Gerencia (Art. 24)</text>

            <rect x="14" y="124" width="154" height="70" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="91" y="148" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">D.G. Asistencia</text>
            <text x="91" y="164" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">Sanitaria y</text>
            <text x="91" y="180" textAnchor="middle" fill="#047857" fontSize="10">Resultados Salud</text>

            <rect x="180" y="124" width="154" height="70" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="257" y="148" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">D.G. Recursos</text>
            <text x="257" y="164" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">Económicos y</text>
            <text x="257" y="180" textAnchor="middle" fill="#047857" fontSize="10">Contratación</text>

            <rect x="346" y="124" width="154" height="70" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="423" y="152" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">D.G. de Personal</text>
            <text x="423" y="172" textAnchor="middle" fill="#047857" fontSize="10">OEP / Bolsa / PRL</text>

            <rect x="512" y="124" width="154" height="70" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="589" y="146" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="bold">★ NUEVA D.G. 2026</text>
            <text x="589" y="163" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="bold">Transformación e</text>
            <text x="589" y="179" textAnchor="middle" fill="#78350f" fontSize="10">Infraestructuras</text>

            <rect x="14" y="212" width="652" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="340" y="234" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">PLAN ANDALUZ DE SALUD (Ley 2/1998 Arts. 31-32)</text>
            <text x="340" y="256" textAnchor="middle" fill="#1e3a8a" fontSize="11">1.º ELABORA: Consejería  ➔  2.º APRUEBA: Consejo de Gobierno  ➔  3.º CONOCE/ESTUDIA: Parlamento Andalucía</text>
          </svg>
        </div>
      )}

      {type === 'estatuto_marco_disciplinario' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Ley 55/2003 Estatuto Marco · Plazos Disciplinarios e Interinidad (RDL 12/2022)
          </h4>
          <svg viewBox="0 0 680 250" className="w-full h-auto" role="img" aria-label="Esquema disciplinario Ley 55/2003">
            <rect x="14" y="14" width="210" height="222" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="119" y="38" textAnchor="middle" fill="#9f1239" fontSize="13" fontWeight="bold">FALTA MUY GRAVE</text>
            <text x="28" y="64" fill="#881337" fontSize="11">• Ausencia &gt;5d seguidos / 7 en 2m</text>
            <text x="28" y="82" fill="#881337" fontSize="11">• Romper secreto clínico Diraya</text>
            <text x="28" y="112" fill="#9f1239" fontSize="11" fontWeight="bold">Prescribe Falta: 4 AÑOS</text>
            <text x="28" y="130" fill="#9f1239" fontSize="11" fontWeight="bold">Prescribe Sanción: 4 AÑOS</text>
            <text x="28" y="158" fill="#881337" fontSize="10">Separación (6a, nunca cancela) /</text>
            <text x="28" y="174" fill="#881337" fontSize="10">Traslado (4a) / Susp. (&gt;2 a 6a)</text>

            <rect x="235" y="14" width="210" height="222" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="340" y="38" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="bold">FALTA GRAVE</text>
            <text x="249" y="64" fill="#78350f" fontSize="11">• Ausencia &gt;3d seguidos (4-5)</text>
            <text x="249" y="82" fill="#78350f" fontSize="11">• O 5-6 faltas en 2 meses</text>
            <text x="249" y="112" fill="#92400e" fontSize="11" fontWeight="bold">Prescribe Falta: 2 AÑOS</text>
            <text x="249" y="130" fill="#92400e" fontSize="11" fontWeight="bold">Prescribe Sanción: 2 AÑOS</text>
            <text x="249" y="158" fill="#991b1b" fontSize="10" fontWeight="bold">Suspensión &le;2a (si &gt;6 meses</text>
            <text x="249" y="174" fill="#991b1b" fontSize="10" fontWeight="bold">PIERDE PUESTO DE TRABAJO)</text>

            <rect x="456" y="14" width="210" height="222" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="561" y="38" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="bold">FALTA LEVE + ART. 9</text>
            <text x="470" y="64" fill="#064e3b" fontSize="11">• Ausencia 1-3d · Apercib. escrito</text>
            <text x="470" y="84" fill="#065f46" fontSize="11" fontWeight="bold">Falta: 6 MESES · Sanción: 1 AÑO</text>
            <line x1="470" y1="102" x2="650" y2="102" stroke="#059669" strokeWidth="1.5" />
            <text x="561" y="124" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">INTERINO ART. 9 (RDL 12/2022)</text>
            <text x="470" y="146" fill="#064e3b" fontSize="10">• Vacante / Programa: máx. 3 años</text>
            <text x="470" y="164" fill="#991b1b" fontSize="10" fontWeight="bold">• Acumulación tareas: máx. 9m/18m</text>
            <text x="470" y="184" fill="#064e3b" fontSize="10">• Exc. interés part.: 5a prev / 2a mín.</text>
          </svg>
        </div>
      )}

      {type === 'aislamientos_epis' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-4 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
              Mapa Visual de los 4 Aislamientos Hospitalarios SAS
            </h4>
            <svg viewBox="0 0 520 340" className="w-full h-auto" role="img" aria-label="Cuadrante de aislamientos hospitalarios">
              <rect x="15" y="15" width="238" height="148" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
              <text x="134" y="38" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="bold">AÉREO (Wells &le; 5 micras)</text>
              <text x="28" y="62" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Presión NEGATIVA + Puerta cerrada</text>
              <text x="28" y="82" fill="#1e3a8a" fontSize="11">• Personal: Respirador FFP2 / FFP3</text>
              <text x="28" y="102" fill="#1e3a8a" fontSize="11">• Traslado paciente: Masc. Quirúrgica</text>
              <text x="28" y="126" fill="#1d4ed8" fontSize="11" fontWeight="bold">Regla TVS: Tuberculosis, Varicela,</text>
              <text x="28" y="142" fill="#1d4ed8" fontSize="11" fontWeight="bold">Sarampión</text>

              <rect x="267" y="15" width="238" height="148" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="386" y="38" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="bold">GOTAS (Flügge &gt; 5 micras)</text>
              <text x="280" y="62" fill="#064e3b" fontSize="11" fontWeight="bold">• Radio corto: 1 - 2 metros</text>
              <text x="280" y="82" fill="#064e3b" fontSize="11">• Presión normal (separación &ge;1,5 m)</text>
              <text x="280" y="102" fill="#064e3b" fontSize="11">• Personal: Mascarilla QUIRÚRGICA</text>
              <text x="280" y="126" fill="#047857" fontSize="11" fontWeight="bold">Meningitis meningocócica, Gripe,</text>
              <text x="280" y="142" fill="#047857" fontSize="11" fontWeight="bold">Tosferina, Parotiditis, Rubéola</text>

              <rect x="15" y="177" width="238" height="148" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
              <text x="134" y="200" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="bold">CONTACTO (Piel / Fómites)</text>
              <text x="28" y="224" fill="#78350f" fontSize="11" fontWeight="bold">• GUANTES + BATA al entrar</text>
              <text x="28" y="244" fill="#78350f" fontSize="11">• Material exclusivo (fonendo/TA)</text>
              <text x="28" y="264" fill="#991b1b" fontSize="11" fontWeight="bold">• ¡Agua y jabón en C. difficile!</text>
              <text x="28" y="288" fill="#92400e" fontSize="11" fontWeight="bold">SARM, BLEE, C. difficile, Sarna,</text>
              <text x="28" y="304" fill="#92400e" fontSize="11" fontWeight="bold">Heridas exudativas, VRS</text>

              <rect x="267" y="177" width="238" height="148" rx="12" fill="#fae8ff" stroke="#9333ea" strokeWidth="2" />
              <text x="386" y="200" textAnchor="middle" fill="#6b21a8" fontSize="13" fontWeight="bold">PROTECTOR / INVERSO</text>
              <text x="280" y="224" fill="#581c87" fontSize="11" fontWeight="bold">• Presión POSITIVA + Filtros HEPA</text>
              <text x="280" y="244" fill="#581c87" fontSize="11">• Puerta cerrada · Sin flores/crudos</text>
              <text x="280" y="264" fill="#581c87" fontSize="11">• Protege al paciente inmunodeprimido</text>
              <text x="280" y="288" fill="#7e22ce" fontSize="11" fontWeight="bold">Neutropenia severa, Trasplante</text>
              <text x="280" y="304" fill="#7e22ce" fontSize="11" fontWeight="bold">hematopoyético, Grandes quemados</text>
            </svg>
          </div>

          <div className="p-4 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
              Secuencia Oficial de EPIs (Donning vs Doffing)
            </h4>
            <svg viewBox="0 0 520 340" className="w-full h-auto" role="img" aria-label="Orden de colocación y retirada de EPIs">
              <rect x="18" y="16" width="230" height="308" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="133" y="42" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="bold">PONER EPI (Antes de entrar)</text>
              <text x="133" y="60" textAnchor="middle" fill="#047857" fontSize="10">Previo: Higiene de manos (20-30s)</text>
              <rect x="38" y="76" width="190" height="44" rx="8" fill="#059669" />
              <text x="133" y="103" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">1.º BATA</text>
              <rect x="38" y="132" width="190" height="44" rx="8" fill="#059669" />
              <text x="133" y="159" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">2.º MASCARILLA / FFP2</text>
              <rect x="38" y="188" width="190" height="44" rx="8" fill="#059669" />
              <text x="133" y="215" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">3.º GAFAS / PANTALLA</text>
              <rect x="38" y="244" width="190" height="54" rx="8" fill="#047857" />
              <text x="133" y="268" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">4.º GUANTES (Últimos)</text>
              <text x="133" y="286" textAnchor="middle" fill="#d1fae5" fontSize="10">Cubriendo el puño de la bata</text>

              <rect x="272" y="16" width="230" height="308" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
              <text x="387" y="42" textAnchor="middle" fill="#9f1239" fontSize="13" fontWeight="bold">QUITAR EPI (De sucio a limpio)</text>
              <text x="387" y="60" textAnchor="middle" fill="#be123c" fontSize="10">Sin tocar nunca la cara frontal</text>
              <rect x="292" y="76" width="190" height="44" rx="8" fill="#e11d48" />
              <text x="387" y="103" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">1.º GUANTES (Primeros)</text>
              <rect x="292" y="132" width="190" height="44" rx="8" fill="#e11d48" />
              <text x="387" y="159" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">2.º GAFAS (Por patillas)</text>
              <rect x="292" y="188" width="190" height="44" rx="8" fill="#e11d48" />
              <text x="387" y="215" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">3.º BATA (Enrollar dentro)</text>
              <rect x="292" y="244" width="190" height="54" rx="8" fill="#9f1239" />
              <text x="387" y="268" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">4.º MASCARILLA (Última)</text>
              <text x="387" y="286" textAnchor="middle" fill="#ffe4e6" fontSize="10">Fuera del box + Higiene Manos</text>
            </svg>
          </div>
        </div>
      )}

      {type === 'residuos_sas_colores' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Código Oficial de Colores del Plan de Gestión de Residuos del SAS (Llenado máx. 75-80 %)
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Colores de envases de residuos en el SAS">
            <rect x="12" y="16" width="124" height="198" rx="12" fill="#1e293b" />
            <text x="74" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">GRUPO I</text>
            <text x="74" y="66" textAnchor="middle" fill="#cbd5e1" fontSize="11">BOLSA NEGRA</text>
            <text x="74" y="102" textAnchor="middle" fill="#f8fafc" fontSize="10">Urbano general</text>
            <text x="74" y="120" textAnchor="middle" fill="#94a3b8" fontSize="10">+ Reciclaje limpio</text>

            <rect x="146" y="16" width="124" height="198" rx="12" fill="#78350f" />
            <text x="208" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">GRUPO II</text>
            <text x="208" y="66" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="bold">BOLSA MARRÓN</text>
            <text x="208" y="102" textAnchor="middle" fill="#fffbeb" fontSize="10">Sanitario NO</text>
            <text x="208" y="118" textAnchor="middle" fill="#fffbeb" fontSize="10">peligroso (curas)</text>
            <text x="208" y="156" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">¡Color propio SAS!</text>

            <rect x="280" y="16" width="124" height="198" rx="12" fill="#059669" />
            <text x="342" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">GRUPO IIIA</text>
            <text x="342" y="66" textAnchor="middle" fill="#d1fae5" fontSize="10" fontWeight="bold">VERDE / AMARILLO</text>
            <text x="342" y="98" textAnchor="middle" fill="#fff" fontSize="10">Amarillo: Punzantes</text>
            <text x="342" y="118" textAnchor="middle" fill="#fff" fontSize="10">Verde: Infecciosos</text>
            <text x="342" y="136" textAnchor="middle" fill="#ecfdf5" fontSize="10">Sangre &gt;100 ml</text>
            <text x="342" y="176" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="bold">Almacén: máx. 72h</text>

            <rect x="414" y="16" width="124" height="198" rx="12" fill="#dc2626" />
            <text x="476" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">GRUPO IIIB</text>
            <text x="476" y="66" textAnchor="middle" fill="#fecaca" fontSize="11" fontWeight="bold">RÍGIDO ROJO</text>
            <text x="476" y="100" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">CITOSTÁTICOS</text>
            <text x="476" y="128" textAnchor="middle" fill="#fff" fontSize="10">Incineración</text>
            <text x="476" y="144" textAnchor="middle" fill="#fff" fontSize="10">&ge; 1.000 ºC</text>

            <rect x="548" y="16" width="120" height="198" rx="12" fill="#4f46e5" />
            <text x="608" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">GRUPO IV / V</text>
            <text x="608" y="72" textAnchor="middle" fill="#e0e7ff" fontSize="10" fontWeight="bold">RADIACTIVOS:</text>
            <text x="608" y="92" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">★ ENRESA ★</text>
            <text x="608" y="132" textAnchor="middle" fill="#e0e7ff" fontSize="10">V: Restos entidad</text>
          </svg>
        </div>
      )}

      {type === 'esterilizacion_spaulding' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Circuito Unidireccional de Esterilización y Esporas Biológicas
          </h4>
          <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Circuito de la Central de Esterilización">
            <rect x="14" y="14" width="200" height="122" rx="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <text x="114" y="38" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="bold">1. ZONA SUCIA (P. Neg.)</text>
            <text x="26" y="66" fill="#7f1d1d" fontSize="10">• Agua inicial &lt;40 ºC + Enzimático</text>
            <text x="26" y="86" fill="#7f1d1d" fontSize="10">• Ultrasonidos (cavitación)</text>
            <text x="26" y="106" fill="#7f1d1d" fontSize="10">• Termodesinfectadora 90-93 ºC</text>

            <rect x="240" y="14" width="200" height="122" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="340" y="38" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">2. ZONA LIMPIA (Carga)</text>
            <text x="252" y="66" fill="#1e3a8a" fontSize="10">• Secado total aire comprimido</text>
            <text x="252" y="86" fill="#1e3a8a" fontSize="10">• Bowie-Dick diario (cámara vacía)</text>
            <text x="252" y="106" fill="#991b1b" fontSize="10" fontWeight="bold">• Plasma H2O2: ¡CERO CELULOSA!</text>

            <rect x="466" y="14" width="200" height="122" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="566" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">3. ZONA ESTÉRIL (P. Pos.)</text>
            <text x="478" y="66" fill="#064e3b" fontSize="10">• HEPA · 18-22 ºC · HR 35-55 %</text>
            <text x="478" y="86" fill="#064e3b" fontSize="10">• 20-25 cm suelo / 40-45 cm techo</text>
            <text x="478" y="106" fill="#064e3b" fontSize="10">• Caído o húmedo = NO estéril</text>

            <rect x="14" y="152" width="652" height="74" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="340" y="176" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">ESPORAS BIOLÓGICAS (Certifican muerte microbiana)</text>
            <text x="175" y="204" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">Vapor y Plasma H2O2: Geobacillus stearothermophilus</text>
            <text x="510" y="204" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="bold">Óxido Etileno y Poupinel: Bacillus atrophaeus (subtilis)</text>
          </svg>
        </div>
      )}

      {type === 'muestras_tubos' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Orden CLSI de Tubos de Sangre y Conservación Microbiológica
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Orden de llenado de tubos sanguíneos">
            <rect x="14" y="14" width="100" height="122" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="64" y="38" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="bold">1.º FRASCOS</text>
            <text x="64" y="60" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="bold">Hemocultivo</text>
            <text x="64" y="114" textAnchor="middle" fill="#dc2626" fontSize="9" fontWeight="bold">¡NO NEVERA!</text>

            <rect x="124" y="14" width="100" height="122" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="174" y="38" textAnchor="middle" fill="#075985" fontSize="11" fontWeight="bold">2.º AZUL</text>
            <text x="174" y="60" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">Citrato 9:1</text>
            <text x="174" y="88" textAnchor="middle" fill="#0c4a6e" fontSize="10">Coagulación</text>

            <rect x="234" y="14" width="100" height="122" rx="10" fill="#fef9c3" stroke="#eab308" strokeWidth="2" />
            <text x="284" y="38" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="bold">3.º ROJO/ORO</text>
            <text x="284" y="60" textAnchor="middle" fill="#a16207" fontSize="11" fontWeight="bold">Gel / Suero</text>
            <text x="284" y="88" textAnchor="middle" fill="#713f12" fontSize="10">Bioquímica</text>

            <rect x="344" y="14" width="100" height="122" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <text x="394" y="38" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="bold">4.º VERDE</text>
            <text x="394" y="60" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="bold">Heparina Li</text>
            <text x="394" y="88" textAnchor="middle" fill="#14532d" fontSize="10">Plasma urg.</text>

            <rect x="454" y="14" width="104" height="122" rx="10" fill="#f3e8ff" stroke="#9333ea" strokeWidth="2" />
            <text x="506" y="38" textAnchor="middle" fill="#6b21a8" fontSize="11" fontWeight="bold">5.º MORADO</text>
            <text x="506" y="60" textAnchor="middle" fill="#7e22ce" fontSize="11" fontWeight="bold">EDTA</text>
            <text x="506" y="88" textAnchor="middle" fill="#581c87" fontSize="10">Hemograma</text>

            <rect x="568" y="14" width="98" height="122" rx="10" fill="#f1f5f9" stroke="#475569" strokeWidth="2" />
            <text x="617" y="38" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">6.º GRIS/NEGRO</text>
            <text x="617" y="66" textAnchor="middle" fill="#334155" fontSize="10">Gris: Glucosa</text>
            <text x="617" y="92" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">Negro: VSG</text>

            <rect x="14" y="152" width="652" height="62" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="340" y="176" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">REGLA TÉRMICA MICROBIOLOGÍA SAS</text>
            <text x="340" y="198" textAnchor="middle" fill="#881337" fontSize="11">NEVERA 4 ºC: Urocultivo, Esputo, Coprocultivo  |  ¡PROHIBIDO NEVERA! (Ambiente / 37 ºC): LCR, Hemocultivos y Gonococo</text>
          </svg>
        </div>
      )}

      {type === 'upp_geriatria' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Estadios GNEAUPP (I a IV), Escalas Inversas (Braden vs Norton) y Regla del 30º
          </h4>
          <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Estadios de Úlceras por Presión y prevención SAS">
            <rect x="14" y="14" width="154" height="124" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
            <text x="91" y="38" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="bold">CATEGORÍA I</text>
            <text x="91" y="64" textAnchor="middle" fill="#7f1d1d" fontSize="11" fontWeight="bold">Piel íntegra roja</text>
            <text x="91" y="82" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="bold">NO blanqueable</text>
            <text x="91" y="114" textAnchor="middle" fill="#991b1b" fontSize="10">¡NO masajear!</text>

            <rect x="180" y="14" width="154" height="124" rx="10" fill="#fff7ed" stroke="#f97316" strokeWidth="2" />
            <text x="257" y="38" textAnchor="middle" fill="#9a3412" fontSize="12" fontWeight="bold">CATEGORÍA II</text>
            <text x="257" y="64" textAnchor="middle" fill="#7c2d12" fontSize="11">Dermis parcial o</text>
            <text x="257" y="84" textAnchor="middle" fill="#ea580c" fontSize="11" fontWeight="bold">★ FLICTENA ★</text>
            <text x="257" y="114" textAnchor="middle" fill="#9a3412" fontSize="10">(Ampolla)</text>

            <rect x="346" y="14" width="154" height="124" rx="10" fill="#fefce8" stroke="#eab308" strokeWidth="2" />
            <text x="423" y="38" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">CATEGORÍA III</text>
            <text x="423" y="64" textAnchor="middle" fill="#713f12" fontSize="11" fontWeight="bold">Llega a GRASA</text>
            <text x="423" y="84" textAnchor="middle" fill="#a16207" fontSize="10">Subcutáneo</text>
            <text x="423" y="114" textAnchor="middle" fill="#854d0e" fontSize="10">SIN ver músculo/hueso</text>

            <rect x="512" y="14" width="154" height="124" rx="10" fill="#faf5ff" stroke="#9333ea" strokeWidth="2" />
            <text x="589" y="38" textAnchor="middle" fill="#6b21a8" fontSize="12" fontWeight="bold">CATEGORÍA IV</text>
            <text x="589" y="66" textAnchor="middle" fill="#7e22ce" fontSize="11" fontWeight="bold">MÚSCULO, TENDÓN</text>
            <text x="589" y="84" textAnchor="middle" fill="#7e22ce" fontSize="11" fontWeight="bold">O HUESO visible</text>

            <rect x="14" y="152" width="652" height="72" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="340" y="176" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">PREVENCIÓN SAS: BRADEN (6-23 pts, &le;12 alto) · NORTON (5-20 pts, &le;14 riesgo)</text>
            <text x="340" y="198" textAnchor="middle" fill="#064e3b" fontSize="11">Cambios cada 2-3h · Lateral 30º · Cabecero &le;30º · AGHO · Talones flotantes · PROHIBIDO: Rodetes/Donuts y Alcohol</text>
          </svg>
        </div>
      )}


      {type === 'proteccion_datos_transparencia' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            RGPD / LOPDGDD (LO 3/2018) y Ley 1/2014 de Transparencia Pública de Andalucía
          </h4>
          <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Esquema visual Protección de Datos y Transparencia">
            <rect x="14" y="14" width="208" height="210" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="118" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">LO 3/2018 LOPDGDD</text>
            <text x="26" y="66" fill="#064e3b" fontSize="11" fontWeight="bold">• Menor datos: 14 AÑOS</text>
            <text x="26" y="84" fill="#047857" fontSize="10">(Clínico Ley 41/2002 = 16 años)</text>
            <text x="26" y="110" fill="#064e3b" fontSize="11" fontWeight="bold">• Derechos ARSULIPO:</text>
            <text x="26" y="126" fill="#064e3b" fontSize="10">Acceso, Rectif., Supresión,</text>
            <text x="26" y="142" fill="#064e3b" fontSize="10">Limitación, Portab., Oposición</text>
            <text x="26" y="168" fill="#065f46" fontSize="10" fontWeight="bold">• Respuesta: 1 mes (+2m)</text>
            <text x="26" y="190" fill="#991b1b" fontSize="10" fontWeight="bold">• Secreto: PERPETUO (Art. 5)</text>

            <rect x="236" y="14" width="208" height="210" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="340" y="38" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">DATOS SALUD Y BRECHAS</text>
            <text x="248" y="66" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Art. 9 RGPD: Categoría</text>
            <text x="248" y="82" fill="#1e3a8a" fontSize="10">especial (asistencia/salud públ.)</text>
            <text x="248" y="110" fill="#1e3a8a" fontSize="11" fontWeight="bold">• DPD Obligatorio en SAS</text>
            <text x="248" y="126" fill="#1d4ed8" fontSize="10">(Salvo consulta individual)</text>
            <rect x="250" y="148" width="180" height="58" rx="8" fill="#dbeafe" />
            <text x="340" y="170" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="bold">BRECHA DE SEGURIDAD:</text>
            <text x="340" y="190" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="bold">Notificar en &le; 72 HORAS</text>

            <rect x="458" y="14" width="208" height="210" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="562" y="38" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">LEY 1/2014 ANDALUCÍA</text>
            <text x="470" y="66" fill="#713f12" fontSize="11" fontWeight="bold">• Solicitud SIN motivar</text>
            <text x="470" y="94" fill="#991b1b" fontSize="11" fontWeight="bold">★ PLAZO RESOLUCIÓN:</text>
            <text x="470" y="112" fill="#991b1b" fontSize="12" fontWeight="bold">20 DÍAS HÁBILES (+20)</text>
            <text x="470" y="138" fill="#713f12" fontSize="11" fontWeight="bold">• Silencio: DESESTIMATORIO</text>
            <text x="470" y="166" fill="#854d0e" fontSize="10">Autoridad: Consejo de</text>
            <text x="470" y="182" fill="#854d0e" fontSize="10">Transparencia y Protección de</text>
            <text x="470" y="198" fill="#854d0e" fontSize="10">Datos de Andalucía</text>
          </svg>
        </div>
      )}

      {type === 'prl_sas_escala' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Ley 31/1995 PRL · Escala Delegados (Art. 35) y Unidades Prevención SAS (Orden 11/03/2004)
          </h4>
          <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Escala de Delegados de Prevención y UPRL SAS">
            <rect x="14" y="14" width="320" height="212" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="174" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">DELEGADOS DE PREVENCIÓN (Art. 35.2)</text>
            <text x="28" y="64" fill="#064e3b" fontSize="11">• Hasta 49 trab.: 1 Delegado</text>
            <text x="28" y="84" fill="#064e3b" fontSize="11" fontWeight="bold">• 50 a 100 trab.: 2  |  101 a 500: 3</text>
            <text x="28" y="104" fill="#064e3b" fontSize="11" fontWeight="bold">• 501 a 1.000: 4     |  1.001 a 2.000: 5</text>
            <text x="28" y="124" fill="#064e3b" fontSize="11" fontWeight="bold">• 2.001 a 3.000: 6   |  3.001 a 4.000: 7</text>
            <text x="28" y="144" fill="#065f46" fontSize="11" fontWeight="bold">• De 4.001 en adelante: 8 (MÁXIMO)</text>
            <rect x="26" y="160" width="296" height="52" rx="8" fill="#059669" />
            <text x="174" y="180" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">COMITÉ SEGURIDAD Y SALUD (Art. 38):</text>
            <text x="174" y="198" textAnchor="middle" fill="#d1fae5" fontSize="10">&ge; 50 trabajadores · PARITARIO (N+N) · TRIMESTRAL</text>

            <rect x="348" y="14" width="318" height="212" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="507" y="38" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">UPRL EN EL SAS (Orden 11/03/2004)</text>
            <text x="362" y="64" fill="#1e3a8a" fontSize="11">• Dependen de la DIRECCIÓN GERENCIA</text>
            <text x="362" y="86" fill="#991b1b" fontSize="11" fontWeight="bold">★ NIVEL 3 (Completa - 4 disciplinas):</text>
            <text x="362" y="104" fill="#1e3a8a" fontSize="10">Seguridad + Higiene Industrial +</text>
            <text x="362" y="120" fill="#1e3a8a" fontSize="10">Ergonomía/Psicosociología + Medicina Trabajo</text>
            <text x="362" y="146" fill="#1e3a8a" fontSize="10">• Art. 15: Protección COLECTIVA &gt; Individual</text>
            <text x="362" y="166" fill="#1e3a8a" fontSize="10">• Art. 4.8: El uniforme común NO es EPI</text>
            <text x="362" y="186" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Accidente SAS: Notificar + Registro CATI</text>
          </svg>
        </div>
      )}

      {type === 'igualdad_violencia_andalucia' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Leyes Andaluzas 12/2007 (Igualdad) y 13/2007 (Violencia de Género) + Protocolo SSPA
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Igualdad y Violencia de Género Andalucía">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#fae8ff" stroke="#9333ea" strokeWidth="2" />
            <text x="119" y="38" textAnchor="middle" fill="#6b21a8" fontSize="12" fontWeight="bold">LEY 12/2007 (Ref. 9/2018)</text>
            <text x="26" y="66" fill="#581c87" fontSize="11" fontWeight="bold">• Regla Equilibrada: 60 / 40 %</text>
            <text x="26" y="88" fill="#581c87" fontSize="10">• Indirecta: criterio neutro lesivo</text>
            <text x="26" y="108" fill="#581c87" fontSize="10">• Transversalidad + Informe Impacto</text>
            <text x="26" y="128" fill="#581c87" fontSize="10" fontWeight="bold">• Plan Estratégico: cada 4 AÑOS</text>
            <text x="26" y="148" fill="#581c87" fontSize="10">(Aprueba Consejo de Gobierno)</text>
            <text x="26" y="174" fill="#6b21a8" fontSize="10" fontWeight="bold">• Órganos: IAM + CAPM + Unidades</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="341" y="38" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">LEY 13/2007 (Ref. 7/2018)</text>
            <text x="248" y="66" fill="#881337" fontSize="10" fontWeight="bold">• Incluye violencia CON o SIN</text>
            <text x="248" y="82" fill="#881337" fontSize="10" fontWeight="bold">relación afectiva/pareja previa</text>
            <text x="248" y="106" fill="#881337" fontSize="10">• Tipos: Física, Psicológica,</text>
            <text x="248" y="122" fill="#9f1239" fontSize="10" fontWeight="bold">ECONÓMICA, Sexual y VICARIA</text>
            <text x="248" y="150" fill="#881337" fontSize="10" fontWeight="bold">• Hijas/os menores = Víctimas</text>
            <text x="248" y="166" fill="#881337" fontSize="10" fontWeight="bold">directas (Art. 1 bis)</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="562" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">PROTOCOLO SSPA (FORMMA)</text>
            <text x="470" y="66" fill="#064e3b" fontSize="11" fontWeight="bold">1. Entrevistar SIEMPRE A SOLAS</text>
            <text x="470" y="88" fill="#064e3b" fontSize="10">2. Valorar riesgo + Parte Juzgado</text>
            <text x="470" y="108" fill="#064e3b" fontSize="10" fontWeight="bold">3. Tel. IAM: 900 200 999 / 016</text>
            <text x="470" y="136" fill="#991b1b" fontSize="10" fontWeight="bold">★ Agresión sexual aguda:</text>
            <text x="470" y="154" fill="#991b1b" fontSize="10">NO lavar antes del forense y</text>
            <text x="470" y="170" fill="#991b1b" fontSize="10">guardar ropa en BOLSA DE PAPEL</text>
          </svg>
        </div>
      )}

      {type === 'autonomia_paciente' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Ley 41/2002 Autonomía del Paciente y Ley 5/2003 Voluntad Vital Anticipada (Andalucía)
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Esquema Ley 41/2002 y Ley 5/2003">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="119" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">CONSENTIMIENTO (Art. 8-9)</text>
            <text x="26" y="64" fill="#064e3b" fontSize="11" fontWeight="bold">• Titular Info: EL PACIENTE</text>
            <text x="26" y="84" fill="#064e3b" fontSize="11" fontWeight="bold">• Regla general: VERBAL</text>
            <text x="26" y="106" fill="#991b1b" fontSize="10" fontWeight="bold">• ESCRITO en 3: Cirugía,</text>
            <text x="26" y="122" fill="#991b1b" fontSize="10" fontWeight="bold">Invasores y Riesgo notorio</text>
            <text x="26" y="146" fill="#064e3b" fontSize="10">• Revocación: siempre ESCRITA</text>
            <text x="26" y="170" fill="#065f46" fontSize="11" fontWeight="bold">• Mayoría sanitaria: 16 AÑOS</text>
            <text x="26" y="186" fill="#047857" fontSize="9">(18a en ensayos y reprod. asistida)</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="38" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">HISTORIA CLÍNICA (Art. 14-19)</text>
            <text x="248" y="68" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Conservación mínima:</text>
            <text x="248" y="88" fill="#991b1b" fontSize="12" fontWeight="bold">5 AÑOS desde el ALTA</text>
            <text x="248" y="104" fill="#1e3a8a" fontSize="10">de cada proceso asistencial</text>
            <text x="248" y="132" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Límites al acceso del paciente:</text>
            <text x="248" y="150" fill="#1e3a8a" fontSize="10">1) Confidencialidad de terceros</text>
            <text x="248" y="168" fill="#1e3a8a" fontSize="10">2) Anotaciones subjetivas prof.</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="562" y="38" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">VVA (Ley 5/2003) Y LEY 2/2010</text>
            <text x="470" y="64" fill="#713f12" fontSize="10" fontWeight="bold">• Otorga: &ge;18a o Emancipado</text>
            <text x="470" y="84" fill="#713f12" fontSize="10">• Registro VVA Andalucía (Diraya,</text>
            <text x="470" y="100" fill="#713f12" fontSize="10">sin sistema de 3 testigos)</text>
            <text x="470" y="124" fill="#991b1b" fontSize="10" fontWeight="bold">★ PREVALECE SIEMPRE sobre</text>
            <text x="470" y="140" fill="#991b1b" fontSize="10" fontWeight="bold">la opinión de los familiares</text>
            <text x="470" y="168" fill="#854d0e" fontSize="10" fontWeight="bold">• Ley 2/2010 Muerte Digna:</text>
            <text x="470" y="184" fill="#713f12" fontSize="10">Derecho a Habitación Individual</text>
          </svg>
        </div>
      )}

      {type === 'tic_ciberseguridad_sas' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Sistemas TIC Corporativos del SAS, ENS (RD 311/2022) y Código de Conducta
          </h4>
          <svg viewBox="0 0 680 220" className="w-full h-auto" role="img" aria-label="Esquema TIC y Ciberseguridad SAS">
            <rect x="14" y="14" width="210" height="192" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="119" y="38" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">ECOSISTEMA TIC SAS</text>
            <text x="26" y="64" fill="#064e3b" fontSize="11" fontWeight="bold">• DIRAYA: Historia Clínica</text>
            <text x="26" y="84" fill="#064e3b" fontSize="11" fontWeight="bold">• GERHONTE: RRHH y Turnos</text>
            <text x="26" y="104" fill="#064e3b" fontSize="11" fontWeight="bold">• SIGLO: Logística y Almacén</text>
            <text x="26" y="124" fill="#064e3b" fontSize="11" fontWeight="bold">• VEC: Oposiciones / Méritos</text>
            <text x="26" y="144" fill="#064e3b" fontSize="10">• CGESIC: Soporte TIC</text>
            <text x="26" y="166" fill="#047857" fontSize="10" fontWeight="bold">• ClicSalud+: Portal ciudadano</text>

            <rect x="236" y="14" width="210" height="192" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="38" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">5 DIMENSIONES ENS ('DAICT')</text>
            <text x="248" y="66" fill="#1e3a8a" fontSize="11" fontWeight="bold">1. Disponibilidad</text>
            <text x="248" y="86" fill="#1e3a8a" fontSize="11" fontWeight="bold">2. Autenticidad</text>
            <text x="248" y="106" fill="#1e3a8a" fontSize="11" fontWeight="bold">3. Integridad</text>
            <text x="248" y="126" fill="#1e3a8a" fontSize="11" fontWeight="bold">4. Confidencialidad</text>
            <text x="248" y="146" fill="#1e3a8a" fontSize="11" fontWeight="bold">5. Trazabilidad (Logs auditoría)</text>
            <text x="248" y="172" fill="#1d4ed8" fontSize="10">Niveles ENS: Básica · Media · Alta</text>

            <rect x="458" y="14" width="208" height="192" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="562" y="38" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">CÓDIGO CONDUCTA TIC</text>
            <text x="470" y="66" fill="#881337" fontSize="10" fontWeight="bold">• Clave DMSAS intransferible</text>
            <text x="470" y="86" fill="#881337" fontSize="10" fontWeight="bold">• Bloquear sesión al levantarse</text>
            <text x="470" y="106" fill="#991b1b" fontSize="10" fontWeight="bold">• PROHIBIDO WhatsApp / nubes</text>
            <text x="470" y="122" fill="#991b1b" fontSize="10" fontWeight="bold">personales con fotos/datos pac.</text>
            <text x="470" y="146" fill="#881337" fontSize="10">• Ransomware: desconectar red</text>
            <text x="470" y="166" fill="#881337" fontSize="10">• Papel clínico a destructora</text>
          </svg>
        </div>
      )}

      {type === 'bano_cama_orden' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Orden Secuencial Exacto del Baño en Cama (Agua 37-40 ºC) y Camas Especiales
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Orden del baño en cama y camas especiales">
            <rect x="14" y="14" width="420" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="224" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">LOS 7 PASOS DEL ASEO EN CAMA (De limpio a sucio)</text>
            <text x="28" y="62" fill="#064e3b" fontSize="11" fontWeight="bold">1.º Ojos (interno ➔ externo, SIN jabón), Cara, Orejas y Cuello</text>
            <text x="28" y="84" fill="#064e3b" fontSize="11" fontWeight="bold">2.º Brazos, Axilas y Manos   |   3.º Tórax y Mamas</text>
            <text x="28" y="106" fill="#064e3b" fontSize="11" fontWeight="bold">4.º Abdomen                  |   5.º Piernas y Pies (uñas rectas)</text>
            <text x="28" y="128" fill="#064e3b" fontSize="11" fontWeight="bold">6.º Espalda y Nalgas (decúbito lateral + hidratación/AGHO)</text>
            <text x="28" y="152" fill="#991b1b" fontSize="11" fontWeight="bold">7.º REGIÓN GENITAL Y ANAL (¡SIEMPRE ÚLTIMA! Cambio agua, pubis➔ano)</text>
            <text x="28" y="182" fill="#047857" fontSize="10" fontWeight="bold">• Pelo en cama = Posición ROSER  |  Boca inconsc. = Lateral + Kocher + Clorhexidina</text>

            <rect x="448" y="14" width="218" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="557" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">CAMAS HOSPITALARIAS</text>
            <text x="460" y="64" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Judet: Traumatológica (Balkan)</text>
            <text x="460" y="88" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Electrocircular / Stryker:</text>
            <text x="460" y="104" fill="#1e3a8a" fontSize="10">Giro 180º (lesión medular)</text>
            <text x="460" y="128" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Levitación (Clinitron):</text>
            <text x="460" y="144" fill="#1e3a8a" fontSize="10">Aire caliente (grandes quemados)</text>
            <text x="460" y="172" fill="#991b1b" fontSize="10" fontWeight="bold">★ Cama Quirúrgica: SIN almohada</text>
            <text x="460" y="188" fill="#991b1b" fontSize="10">y abierta en fuelle/abanico</text>
          </svg>
        </div>
      )}

      {type === 'balance_hidrico_sondas' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Ecuación del Balance Hídrico, Sondas Vesicales y Administración de Enemas
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Balance hídrico y sondas vesicales">
            <rect x="14" y="14" width="320" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="174" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">BALANCE HÍDRICO = ENTRADAS - SALIDAS</text>
            <text x="26" y="62" fill="#065f46" fontSize="11" fontWeight="bold">(+) ENTRADAS 24 h:</text>
            <text x="26" y="80" fill="#064e3b" fontSize="10">• Ingesta oral + SNG + Agua alimentos + Sueros IV</text>
            <text x="26" y="98" fill="#047857" fontSize="11" fontWeight="bold">★ + AGUA ENDÓGENA (Metabólica): +300 ml fijos</text>
            <text x="26" y="126" fill="#991b1b" fontSize="11" fontWeight="bold">(-) SALIDAS 24 h:</text>
            <text x="26" y="144" fill="#7f1d1d" fontSize="10">• Diuresis + Heces (100-200) + Vómitos/Drenajes/Fiebre</text>
            <text x="26" y="162" fill="#991b1b" fontSize="11" fontWeight="bold">★ + PÉRDIDAS INSENSIBLES: 800-900 ml (0,5ml/kg/h)</text>
            <text x="26" y="192" fill="#064e3b" fontSize="10">Anuria &lt;100 ml · Oliguria &lt;400-500 ml · Poliuria &gt;2.000 ml</text>

            <rect x="348" y="14" width="318" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="507" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">SONDAS, ENEMAS Y OSTOMÍAS</text>
            <text x="360" y="64" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Balón Sonda Foley: AGUA DESTILADA ESTÉRIL</text>
            <text x="360" y="80" fill="#991b1b" fontSize="10">(¡Prohibido suero fisiológico! Bolsa siempre abajo)</text>
            <text x="360" y="102" fill="#1e3a8a" fontSize="10">• Tiemann = Punta curva próstata | Nelaton = sin balón</text>
            <text x="360" y="126" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Enema: SIMS IZQUIERDA · 37-40 ºC · 35-45 cm alto</text>
            <text x="360" y="150" fill="#1e3a8a" fontSize="10">• Melenas = Negras (HDA) | Acolia = Blancas (sin bilis)</text>
            <text x="360" y="174" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Ileostomía: líquida corrosiva (bolsa abierta)</text>
          </svg>
        </div>
      )}

      {type === 'nutricion_sondas' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Atwater, Vitaminas, Seguridad en Disfagia y Sondas Digestivas (SNG / PEG)
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Nutrición, disfagia y sondas digestivas">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="119" y="36" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">ATWATER Y VITAMINAS</text>
            <text x="26" y="62" fill="#713f12" fontSize="11" fontWeight="bold">• HC: 4 kcal/g · Lípidos: 9 kcal/g</text>
            <text x="26" y="80" fill="#713f12" fontSize="11" fontWeight="bold">• Proteínas: 4 kcal/g (Plástica)</text>
            <text x="26" y="104" fill="#854d0e" fontSize="10" fontWeight="bold">• Liposolubles: A, D, E, K ('KEDA')</text>
            <text x="26" y="124" fill="#713f12" fontSize="10">• C: Escorbuto | D: Raquitismo</text>
            <text x="26" y="142" fill="#713f12" fontSize="10">• B1: Beriberi | B3: Pelagra (3D)</text>
            <text x="26" y="160" fill="#713f12" fontSize="10">• B9: Espina bífida | B12: Perniciosa</text>
            <text x="26" y="182" fill="#991b1b" fontSize="10" fontWeight="bold">• Celiaquía: Sin T-A-C-C (Arroz SÍ)</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">SEGURIDAD EN DISFAGIA</text>
            <text x="248" y="64" fill="#881337" fontSize="11" fontWeight="bold">• Fowler 90º + Mentón al pecho</text>
            <text x="248" y="86" fill="#881337" fontSize="10">• Espesante (néctar / miel / pudin)</text>
            <text x="248" y="110" fill="#991b1b" fontSize="10" fontWeight="bold">★ PROHIBIDO: Pajitas, Jeringas</text>
            <text x="248" y="126" fill="#991b1b" fontSize="10" fontWeight="bold">orales y Dobles texturas (sopa)</text>
            <text x="248" y="152" fill="#881337" fontSize="10">• Sentado 30-60 min post-ingesta</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="562" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">SONDAS Y NUTR. ENTERAL</text>
            <text x="470" y="62" fill="#064e3b" fontSize="10" fontWeight="bold">• Levin (1 luz) · Salem (2 luces)</text>
            <text x="470" y="80" fill="#064e3b" fontSize="10" fontWeight="bold">• Sengstaken (3 luces, 2 balones:</text>
            <text x="470" y="96" fill="#047857" fontSize="10">varices esofágicas) · Medida NOX</text>
            <text x="470" y="120" fill="#064e3b" fontSize="10" fontWeight="bold">• NE: Fowler 30-45º · T.ª ambiente</text>
            <text x="470" y="138" fill="#991b1b" fontSize="10" fontWeight="bold">• ¡Pausar bomba antes de tumbar!</text>
            <text x="470" y="162" fill="#064e3b" fontSize="10">• NPT (&gt;850 mOsm): Vía CENTRAL</text>
          </svg>
        </div>
      )}

      {type === 'posiciones_movilizacion' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Atlas Completo de Posiciones Clínicas, Uso del Bastón y Escala de Caídas Downton
          </h4>
          <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Atlas de posiciones anatómicas y reglas de movilización">
            <rect x="12" y="14" width="212" height="212" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="118" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">POSICIONES DE EXAMEN (I)</text>
            <text x="24" y="62" fill="#064e3b" fontSize="10" fontWeight="bold">• Fowler (45-60º): Disnea / EPOC</text>
            <text x="24" y="84" fill="#064e3b" fontSize="10" fontWeight="bold">• Sims Izq.: Enemas / Inconsciente</text>
            <text x="24" y="106" fill="#064e3b" fontSize="10" fontWeight="bold">• Trendelenburg: Cabeza BAJA</text>
            <text x="24" y="122" fill="#047857" fontSize="10">(Lipotimia / Cirugía pélvica)</text>
            <text x="24" y="146" fill="#064e3b" fontSize="10" fontWeight="bold">• Morestin (Antitrend.): Cabeza</text>
            <text x="24" y="162" fill="#047857" fontSize="10">ALTA (Hernia hiato / HTIC / Tiroides)</text>
            <text x="24" y="186" fill="#064e3b" fontSize="10" fontWeight="bold">• Roser (Proetz): Cabeza colgando</text>
            <text x="24" y="202" fill="#047857" fontSize="10">(Lavar cabello en cama / Intubar)</text>

            <rect x="234" y="14" width="212" height="212" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="340" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">POSICIONES (II) Y ANATOMÍA</text>
            <text x="246" y="62" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Litotomía: Ginecológica (perneras)</text>
            <text x="246" y="84" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Genupectoral (Mahometana):</text>
            <text x="246" y="100" fill="#1d4ed8" fontSize="10">Rodillas-pecho (Rectal / Próstata)</text>
            <text x="246" y="124" fill="#991b1b" fontSize="10" fontWeight="bold">• Kraske (Navaja Sevillana):</text>
            <text x="246" y="140" fill="#991b1b" fontSize="10">Prono caderas arriba (Hemorroides)</text>
            <text x="246" y="168" fill="#1e3a8a" fontSize="10">• Articulaciones: Sinartrosis (0),</text>
            <text x="246" y="184" fill="#1e3a8a" fontSize="10">Anfiartrosis (semi), Diartrosis (móvil)</text>
            <text x="246" y="204" fill="#1e3a8a" fontSize="10">• Columna: 7C - 12D - 5L - 5S - 4C</text>

            <rect x="456" y="14" width="212" height="212" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="562" y="36" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">MOVILIZACIÓN Y CAÍDAS</text>
            <text x="468" y="64" fill="#991b1b" fontSize="11" fontWeight="bold">★ BASTÓN Y SILLÓN:</text>
            <text x="468" y="82" fill="#991b1b" fontSize="10" fontWeight="bold">Siempre en el LADO SANO</text>
            <text x="468" y="98" fill="#713f12" fontSize="10">(Bastón a altura trocánter mayor)</text>
            <text x="468" y="124" fill="#713f12" fontSize="10" fontWeight="bold">• Escaleras con muletas:</text>
            <text x="468" y="140" fill="#713f12" fontSize="10">Sube 1.º pierna SANA</text>
            <text x="468" y="156" fill="#713f12" fontSize="10">Bajan 1.º muletas + LESIONADA</text>
            <text x="468" y="184" fill="#854d0e" fontSize="10" fontWeight="bold">• Escala Caídas J.H. Downton:</text>
            <text x="468" y="202" fill="#991b1b" fontSize="11" fontWeight="bold">&ge; 3 puntos = ALTO RIESGO</text>
          </svg>
        </div>
      )}


      {type === 'diraya_humanizacion_seguridad' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Arquitectura de Diraya (NUHSA), Humanización (O-E-A-R) y Seguridad del Paciente SSPA
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Diraya, Humanización y Seguridad del Paciente">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="119" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">MÓDULOS DIRAYA</text>
            <text x="26" y="62" fill="#064e3b" fontSize="10" fontWeight="bold">• BDU: Usuarios + NUHSA</text>
            <text x="26" y="78" fill="#047857" fontSize="10">('AN' + 10 dígitos = 12 caract.)</text>
            <text x="26" y="100" fill="#064e3b" fontSize="10" fontWeight="bold">• MACO: Permisos operadores</text>
            <text x="26" y="122" fill="#064e3b" fontSize="10" fontWeight="bold">• AZAHAR: Estación Cuidados</text>
            <text x="26" y="144" fill="#064e3b" fontSize="10" fontWeight="bold">• RECETA XXI: Farmacia electr.</text>
            <text x="26" y="166" fill="#064e3b" fontSize="10">• MPA (Analítica) · PDI (Imagen)</text>
            <text x="26" y="190" fill="#991b1b" fontSize="10" fontWeight="bold">• Logs auditados (Art. 197 CP)</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">HUMANIZACIÓN Y ROL TCAE</text>
            <text x="248" y="62" fill="#1e3a8a" fontSize="10" fontWeight="bold">• 4 Áreas Plan Humanización:</text>
            <text x="248" y="80" fill="#1d4ed8" fontSize="10">1. Organizativa · 2. Estructural</text>
            <text x="248" y="96" fill="#1d4ed8" fontSize="10">3. Asistencial  · 4. Relacional</text>
            <text x="248" y="124" fill="#1e3a8a" fontSize="10">• Escucha activa + Asertividad</text>
            <text x="248" y="150" fill="#991b1b" fontSize="10" fontWeight="bold">★ Límite TCAE: PROHIBIDA vía</text>
            <text x="248" y="166" fill="#991b1b" fontSize="10" fontWeight="bold">parenteral (IV/IM/SC) y sondar</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="562" y="36" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">SEGURIDAD PACIENTE SSPA</text>
            <text x="470" y="62" fill="#713f12" fontSize="10" fontWeight="bold">• Pulsera &ge; 2 identificadores</text>
            <text x="470" y="80" fill="#991b1b" fontSize="10" fontWeight="bold">(¡JAMÁS por n.º de cama!)</text>
            <text x="470" y="104" fill="#713f12" fontSize="10" fontWeight="bold">• Evento Adverso = SÍ hay daño</text>
            <text x="470" y="126" fill="#713f12" fontSize="10">• Cambio turno: SBAR / IDEAS</text>
            <text x="470" y="148" fill="#713f12" fontSize="10">• Checklist Quirúrgico 3 fases:</text>
            <text x="470" y="164" fill="#854d0e" fontSize="10">Entrada · Pausa · Salida (gasas)</text>
            <text x="470" y="188" fill="#065f46" fontSize="10" fontWeight="bold">• Notificación NO punitiva</text>
          </svg>
        </div>
      )}

      {type === 'riesgos_bioetica_tcae' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Riesgos Específicos TCAE (Cargas, Pinchazo Biológico) y Jerarquía Bioética / Biobanco SSPA
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Riesgos específicos TCAE y Bioética">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="119" y="36" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">CARGAS Y PINCHAZO SAS</text>
            <text x="26" y="62" fill="#881337" fontSize="10" fontWeight="bold">• Cargas INSST: Riesgo &gt;3 kg</text>
            <text x="26" y="78" fill="#881337" fontSize="10">Sentado 5 · Mujer 15 · Gral. 25 kg</text>
            <text x="26" y="102" fill="#881337" fontSize="10" fontWeight="bold">• RD 664/97: Grupo 3 (TBC, VHB,</text>
            <text x="26" y="118" fill="#881337" fontSize="10">VHC, VIH) | Grupo 4 (Ébola)</text>
            <text x="26" y="140" fill="#991b1b" fontSize="10" fontWeight="bold">• Regla pinchazo: VHB 30% ·</text>
            <text x="26" y="156" fill="#991b1b" fontSize="10" fontWeight="bold">VHC 3% · VIH 0,3% (PEP &lt;72h)</text>
            <text x="26" y="178" fill="#881337" fontSize="10">• Agua+jabón+antiséptico (NO lejía)</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">BIOÉTICA (DIEGO GRACIA)</text>
            <text x="248" y="64" fill="#991b1b" fontSize="10" fontWeight="bold">★ NIVEL 1: Ética de MÍNIMOS</text>
            <text x="248" y="82" fill="#1e3a8a" fontSize="10" fontWeight="bold">• No Maleficencia + Justicia</text>
            <text x="248" y="98" fill="#1d4ed8" fontSize="9">(Públicos, exigibles por Ley)</text>
            <text x="248" y="124" fill="#065f46" fontSize="10" fontWeight="bold">★ NIVEL 2: Ética de MÁXIMOS</text>
            <text x="248" y="142" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Autonomía + Beneficencia</text>
            <text x="248" y="168" fill="#1e3a8a" fontSize="10">• CEA (Asistencial): NO vinculante</text>
            <text x="248" y="186" fill="#1e3a8a" fontSize="10">• CEIm (Investig.): SÍ vinculante</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="562" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">BIOBANCO Y AGRESIONES</text>
            <text x="470" y="64" fill="#064e3b" fontSize="10" fontWeight="bold">• Biobanco SSPA (D. 1/2013):</text>
            <text x="470" y="80" fill="#064e3b" fontSize="10">Red única · Sede central GRANADA</text>
            <text x="470" y="98" fill="#047857" fontSize="10" fontWeight="bold">SIN ánimo de lucro (gratuito)</text>
            <text x="470" y="126" fill="#064e3b" fontSize="10" fontWeight="bold">• Burnout Maslach (3D): Cansancio,</text>
            <text x="470" y="142" fill="#064e3b" fontSize="10">Despersonalización, Baja realiz.</text>
            <text x="470" y="168" fill="#064e3b" fontSize="10" fontWeight="bold">• Agresiones SAS: RIAC, Guía y</text>
            <text x="470" y="184" fill="#064e3b" fontSize="10">delito de Atentado (Art. 550 CP)</text>
          </svg>
        </div>
      )}

      {type === 'rcp_wallace_urgencias' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            SVB ERC (Adulto vs Pediátrico), Escala de Glasgow (3-15) y Regla de los 9 de Wallace
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="RCP ERC, Glasgow y Regla de Wallace">
            <rect x="14" y="14" width="212" height="202" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="120" y="36" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">SVB ERC Y ATRAGANTAMIENTO</text>
            <text x="26" y="62" fill="#881337" fontSize="11" fontWeight="bold">• Adulto: 30:2 · 5-6 cm · 100-120</text>
            <text x="26" y="84" fill="#991b1b" fontSize="10" fontWeight="bold">• Niño Sanitario: 5 ventilaciones</text>
            <text x="26" y="100" fill="#991b1b" fontSize="10" fontWeight="bold">rescate + 15:2 (4cm bebé / 5cm)</text>
            <text x="26" y="124" fill="#881337" fontSize="10">• DEA desfibrila: FV y TVsp</text>
            <text x="26" y="148" fill="#881337" fontSize="10" fontWeight="bold">• OVACE grave: 5 espalda + 5 Heim.</text>
            <text x="26" y="166" fill="#991b1b" fontSize="10" fontWeight="bold">(Lactante &lt;1a: 5 TORÁCICAS)</text>
            <text x="26" y="190" fill="#881337" fontSize="10">• Si tose fuerte: SOLO animar toser</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">GLASGOW Y HEMORRAGIAS</text>
            <text x="248" y="62" fill="#1e3a8a" fontSize="11" fontWeight="bold">• Glasgow: 3 (mín.) a 15 puntos</text>
            <text x="248" y="80" fill="#1d4ed8" fontSize="10">Ocular (4) + Verbal (5) + Motora (6)</text>
            <text x="248" y="98" fill="#991b1b" fontSize="10" fontWeight="bold">&le; 8 puntos = Coma grave / Intubar</text>
            <text x="248" y="124" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Hemoptisis: TOS, roja espumosa</text>
            <text x="248" y="142" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Hematemesis: VÓMITO, poso café</text>
            <text x="248" y="162" fill="#1e3a8a" fontSize="10">• Epistaxis: cabeza hacia DELANTE</text>
            <text x="248" y="182" fill="#991b1b" fontSize="10" fontWeight="bold">• Otorragia TCE: ¡NO TAPONAR!</text>

            <rect x="456" y="14" width="210" height="202" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="561" y="36" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">QUEMADOS · REGLA WALLACE</text>
            <text x="468" y="62" fill="#713f12" fontSize="10">• Cabeza completa: 9 %</text>
            <text x="468" y="80" fill="#713f12" fontSize="10" fontWeight="bold">• Tronco Ant.: 18 % · Post.: 18 %</text>
            <text x="468" y="98" fill="#713f12" fontSize="10" fontWeight="bold">• Cada Brazo entero: 9 % (x2=18%)</text>
            <text x="468" y="116" fill="#713f12" fontSize="10" fontWeight="bold">• Cada Pierna entera: 18 % (x2=36%)</text>
            <text x="468" y="134" fill="#713f12" fontSize="10">• Periné: 1 % (Palma paciente = 1%)</text>
            <text x="468" y="162" fill="#854d0e" fontSize="10">• 2.º Grado = Flictenas (dolorosa)</text>
            <text x="468" y="182" fill="#991b1b" fontSize="10" fontWeight="bold">• 3.er Grado = Escara INDOLORA</text>
          </svg>
        </div>
      )}

      {type === 'oxigeno_vacunas_farmacos' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Oxigenoterapia (Venturi vs Reservorio), Cadena de Frío Andavac (+2/+8 ºC) y Vías
          </h4>
          <svg viewBox="0 0 680 220" className="w-full h-auto" role="img" aria-label="Oxigenoterapia y cadena de frío de vacunas">
            <rect x="14" y="14" width="212" height="192" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="120" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">OXIGENOTERAPIA SAS</text>
            <text x="26" y="62" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Manómetro: Presión bala (bar)</text>
            <text x="26" y="80" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Caudalímetro: Flujo (L/min)</text>
            <text x="26" y="98" fill="#1e3a8a" fontSize="10">• Humidificador: Agua destilada</text>
            <text x="26" y="124" fill="#065f46" fontSize="10" fontWeight="bold">★ ALTO FLUJO (FiO2 fija, EPOC):</text>
            <text x="26" y="140" fill="#065f46" fontSize="11" fontWeight="bold">Mascarilla VENTURI (24-50 %)</text>
            <text x="26" y="164" fill="#991b1b" fontSize="10" fontWeight="bold">• Reservorio: Bajo flujo (80-95%)</text>

            <rect x="236" y="14" width="210" height="192" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">CADENA DE FRÍO VACUNAS</text>
            <text x="248" y="66" fill="#064e3b" fontSize="12" fontWeight="bold">Rango: +2 ºC a +8 ºC</text>
            <text x="248" y="84" fill="#047857" fontSize="10">(Temperatura ideal consigna +5 ºC)</text>
            <text x="248" y="110" fill="#064e3b" fontSize="10">• Estantes centrales perforados</text>
            <text x="248" y="130" fill="#991b1b" fontSize="10" fontWeight="bold">• PROHIBIDO en la puerta</text>
            <text x="248" y="150" fill="#991b1b" fontSize="10" fontWeight="bold">• PROHIBIDO congelar VHB / Td</text>
            <text x="248" y="172" fill="#064e3b" fontSize="10">• Registro Máx/Mín 2 veces al día</text>

            <rect x="456" y="14" width="210" height="192" rx="12" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />
            <text x="561" y="36" textAnchor="middle" fill="#854d0e" fontSize="12" fontWeight="bold">FÁRMACOS Y VÍAS TCAE</text>
            <text x="468" y="62" fill="#713f12" fontSize="10" fontWeight="bold">• LADME (Hígado met. / Riñón exc.)</text>
            <text x="468" y="82" fill="#713f12" fontSize="10">• (✱) Termolábil · (●) Estupefac.</text>
            <text x="468" y="106" fill="#854d0e" fontSize="10" fontWeight="bold">• Gotas Óticas (pabellón):</text>
            <text x="468" y="122" fill="#713f12" fontSize="10">Adulto: ARRIBA y atrás</text>
            <text x="468" y="138" fill="#713f12" fontSize="10">Niño &lt;3a: ABAJO y atrás</text>
            <text x="468" y="164" fill="#713f12" fontSize="10" fontWeight="bold">• Ojos: 1.º Colirio ➔ (5m) ➔ Pomada</text>
          </svg>
        </div>
      )}

      {type === 'constantes_drenajes_instrumental' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Gráfica de Constantes, Instrumental Quirúrgico y Drenajes (Pasivos vs Activos)
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Constantes vitales, instrumental y drenajes">
            <rect x="14" y="14" width="210" height="202" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
            <text x="119" y="36" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">COLORES GRÁFICA Y VALORES</text>
            <text x="26" y="62" fill="#0f172a" fontSize="11" fontWeight="bold">■ NEGRO: Respiración (12-20)</text>
            <text x="26" y="84" fill="#2563eb" fontSize="11" fontWeight="bold">■ AZUL: Temperatura (36-37 ºC)</text>
            <text x="26" y="106" fill="#dc2626" fontSize="11" fontWeight="bold">■ ROJO: Pulso (60-100 · NO pulgar)</text>
            <text x="26" y="128" fill="#16a34a" fontSize="11" fontWeight="bold">■ VERDE: Tensión Art. (&lt;130/85)</text>
            <text x="26" y="154" fill="#334155" fontSize="10">• 5.ª Constante: Dolor (EVA 0-10)</text>
            <text x="26" y="174" fill="#334155" fontSize="10">• Kussmaul: cetoacidosis diabética</text>
            <text x="26" y="192" fill="#334155" fontSize="10">• Febrícula 37,1-37,9 · Fiebre &ge;38</text>

            <rect x="236" y="14" width="210" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="341" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">INSTRUMENTAL QUIRÚRGICO</text>
            <text x="248" y="62" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Corte: Mayo (fuerte) / Metzenbaum</text>
            <text x="248" y="84" fill="#991b1b" fontSize="10" fontWeight="bold">• Hemostasia: Kocher (CON dientes)</text>
            <text x="248" y="100" fill="#1e3a8a" fontSize="10" fontWeight="bold">vs Pean (SIN) · Mosquito (fino)</text>
            <text x="248" y="124" fill="#1e3a8a" fontSize="10">• Separadores: Farabeuf (manual)</text>
            <text x="248" y="140" fill="#1e3a8a" fontSize="10">vs Gosset/Finochietto (autoestát.)</text>
            <text x="248" y="164" fill="#1e3a8a" fontSize="10">• Campo: Cangrejos Backhaus/Jones</text>
            <text x="248" y="184" fill="#1e3a8a" fontSize="10">• Síntesis: Mayo-Hegar / Michel</text>

            <rect x="458" y="14" width="208" height="202" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="562" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">DRENAJES QUIRÚRGICOS</text>
            <text x="470" y="62" fill="#065f46" fontSize="10" fontWeight="bold">• PASIVOS (Gravedad/Capilaridad):</text>
            <text x="470" y="78" fill="#064e3b" fontSize="10">- Penrose / Tejadillo / Cigarrillo</text>
            <text x="470" y="94" fill="#991b1b" fontSize="10" fontWeight="bold">- Tubo en 'T' de KEHR (Colédoco)</text>
            <text x="470" y="120" fill="#065f46" fontSize="10" fontWeight="bold">• ACTIVOS (Vacío / Aspiración):</text>
            <text x="470" y="136" fill="#064e3b" fontSize="10">- Redón (bote fuelle) · Jackson-P.</text>
            <text x="470" y="162" fill="#064e3b" fontSize="10" fontWeight="bold">• Pleur-evac (3 cámaras sello 2cm):</text>
            <text x="470" y="178" fill="#991b1b" fontSize="10">Vertical bajo tórax · NO pinzar</text>
          </svg>
        </div>
      )}

      {type === 'salud_mental_red' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Red de Salud Mental del SAS (Decreto 77/2008), FAISEM y Contención Mecánica Segura
          </h4>
          <svg viewBox="0 0 680 220" className="w-full h-auto" role="img" aria-label="Red de Salud Mental SAS Decreto 77/2008">
            <rect x="14" y="14" width="330" height="192" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="179" y="36" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="bold">6 DISPOSITIVOS SAS (Decreto 77/2008)</text>
            <text x="26" y="62" fill="#065f46" fontSize="11" fontWeight="bold">★ 1. USMC: Puerta entrada y eje con Primaria</text>
            <text x="26" y="84" fill="#064e3b" fontSize="10">• 2. UHSM: Agudos en Hospital General (Juez 24h/72h)</text>
            <text x="26" y="104" fill="#064e3b" fontSize="10">• 3. USMIJ: Infanto-Juvenil · 4. URSM: Rehabilitación</text>
            <text x="26" y="124" fill="#064e3b" fontSize="10">• 5. HDSM: Hospital de Día (parcial) · 6. CTSM: Residencial</text>
            <rect x="26" y="144" width="306" height="44" rx="8" fill="#d1fae5" />
            <text x="179" y="164" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="bold">FAISEM (Fundación Social Andaluza):</text>
            <text x="179" y="180" textAnchor="middle" fill="#047857" fontSize="10">Casas hogar, viviendas supervisadas y empleo</text>

            <rect x="358" y="14" width="308" height="192" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="512" y="36" textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="bold">SEMIOLOGÍA Y CONTENCIÓN SAS</text>
            <text x="370" y="62" fill="#881337" fontSize="10">• Alucinación = SIN objeto | Ilusión = objeto deformado</text>
            <text x="370" y="84" fill="#881337" fontSize="10" fontWeight="bold">• Contención = ÚLTIMO RECURSO (Orden médica)</text>
            <text x="370" y="106" fill="#881337" fontSize="10">• Equipo 5 personas (1 líder en CABEZA + 4 miembros)</text>
            <text x="370" y="128" fill="#991b1b" fontSize="10" fontWeight="bold">★ Parcial: Cintura + 2 miembros EN DIAGONAL</text>
            <text x="370" y="150" fill="#881337" fontSize="10">• Cabecero 30º · Vigilancia cada 15 - 30 minutos</text>
          </svg>
        </div>
      )}

      {type === 'materno_apgar_paliativos' && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Materno-Neonatal (Apgar, Cordón AVA, Talón) y Cuidados Paliativos / Post-Mortem
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Recién nacido Apgar y Cuidados Paliativos">
            <rect x="14" y="14" width="324" height="202" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="176" y="36" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">PARTO, APGAR Y RECIÉN NACIDO (T28)</text>
            <text x="26" y="60" fill="#1e3a8a" fontSize="10">• Parto: 1.Dilatación(10cm) ➔ 2.Expulsivo ➔ 3.Alumbramiento</text>
            <text x="26" y="80" fill="#1e3a8a" fontSize="10" fontWeight="bold">• APGAR (1' y 5'): Color, FC(100), Gesto, Tono, Resp. (7-10 ok)</text>
            <text x="26" y="100" fill="#991b1b" fontSize="10" fontWeight="bold">• Cordón: 2 ARTERIAS y 1 VENA ('AVA') · Cura seca (NO yodo)</text>
            <text x="26" y="120" fill="#1e3a8a" fontSize="10">• Profilaxis RN: Vitamina K IM + Pomada ocular eritromicina</text>
            <text x="26" y="140" fill="#1e3a8a" fontSize="10" fontWeight="bold">• Prueba Talón: caras LATERALES (48-72 h) · Dormir SUPINO</text>
            <text x="26" y="160" fill="#1e3a8a" fontSize="10">• Calostro (1-4d): +Proteínas y +IgA, -Grasa que madura</text>
            <text x="26" y="180" fill="#1e3a8a" fontSize="10">• Loquios: Rubra (rojos) ➔ Serosa ➔ Alba (blancos)</text>

            <rect x="350" y="14" width="316" height="202" rx="12" fill="#fae8ff" stroke="#9333ea" strokeWidth="2" />
            <text x="508" y="36" textAnchor="middle" fill="#6b21a8" fontSize="12" fontWeight="bold">PALIATIVOS, DUELO Y POST-MORTEM (T29)</text>
            <text x="362" y="60" fill="#581c87" fontSize="10" fontWeight="bold">★ Vía elección Paliativos: SUBCUTÁNEA · Hab. individual</text>
            <text x="362" y="80" fill="#991b1b" fontSize="10" fontWeight="bold">• Escalera OMS: NO mezclar 2.º (Tramadol) + 3.º (Morfina)</text>
            <text x="362" y="100" fill="#581c87" fontSize="10" fontWeight="bold">• Kübler-Ross ('NINDA'): Negación➔Ira➔Negociac.➔Depres.➔Acept.</text>
            <text x="362" y="122" fill="#581c87" fontSize="10">• Algor (frío) · Livor (declives) · Rigor (2-4h mandíbula, 12-24h)</text>
            <text x="362" y="144" fill="#581c87" fontSize="10">• Amortajar SOLO tras certificado médico · Doble etiqueta</text>
            <text x="362" y="166" fill="#991b1b" fontSize="10" fontWeight="bold">★ Caso JUDICIAL / Autopsia: ¡NO retirar vías ni tubos!</text>
          </svg>
        </div>
      )}

      {(type === 'generico' || type === 'cadena_epidemiologica') && (
        <div className="p-5 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-center text-sm uppercase tracking-wide text-emerald-800 mb-3">
            Esquema Visual TCAE · Atlas Rápido de Posiciones y Zonas de Riesgo UPP
          </h4>
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Atlas visual rápido de posiciones anatómicas TCAE">
            <rect x="12" y="15" width="155" height="200" rx="12" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="90" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">FOWLER (45º-60º)</text>
            <line x1="35" y1="150" x2="95" y2="90" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
            <line x1="95" y1="150" x2="145" y2="150" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
            <circle cx="35" cy="78" r="10" fill="#059669" />
            <text x="90" y="182" textAnchor="middle" fill="#334155" fontSize="10">Disnea / SNG / Alimentación</text>
            <text x="90" y="198" textAnchor="middle" fill="#dc2626" fontSize="10" fontWeight="bold">UPP: Sacro e isquion</text>

            <rect x="179" y="15" width="155" height="200" rx="12" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="256" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">SIMS (Semiprona Izq.)</text>
            <line x1="205" y1="130" x2="305" y2="130" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
            <line x1="265" y1="130" x2="295" y2="105" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
            <circle cx="198" cy="126" r="10" fill="#0284c7" />
            <text x="256" y="182" textAnchor="middle" fill="#334155" fontSize="10">Enemas / Exploración rectal</text>
            <text x="256" y="198" textAnchor="middle" fill="#dc2626" fontSize="10" fontWeight="bold">Inconsciente seguridad</text>

            <rect x="346" y="15" width="155" height="200" rx="12" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="423" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">TRENDELENBURG</text>
            <line x1="370" y1="150" x2="475" y2="100" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" />
            <circle cx="365" cy="142" r="10" fill="#7c3aed" />
            <text x="423" y="182" textAnchor="middle" fill="#334155" fontSize="10">Cabeza MÁS BAJA que pies</text>
            <text x="423" y="198" textAnchor="middle" fill="#6d28d9" fontSize="10" fontWeight="bold">Lipotimia / Cirugía pélvica</text>

            <rect x="513" y="15" width="155" height="200" rx="12" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="590" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">MORESTIN (Anti-Trend.)</text>
            <line x1="538" y1="100" x2="642" y2="150" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
            <circle cx="535" cy="90" r="10" fill="#d97706" />
            <text x="590" y="182" textAnchor="middle" fill="#334155" fontSize="10">Cabeza MÁS ALTA que pies</text>
            <text x="590" y="198" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="bold">Hernia hiato / HTIC / Tiroides</text>
          </svg>
        </div>
      )}
    </div>
  );
};
