import { QuestionItem } from '../types/domain';

export const EXTRA_QUESTIONS_PART1: QuestionItem[] = [
  // TEMA 01 (Constitución Española)
  {
    id: 'q-mb1-t01-01',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Parte Común',
    difficulty: 'intermedio',
    statement: '¿En qué fechas exactas fue aprobada por los Plenos de las Cortes Generales, ratificada en referéndum y publicada/entrada en vigor la Constitución Española de 1978?',
    options: [
      'Aprobada el 31 de octubre de 1978, ratificada el 6 de diciembre de 1978 y publicada/en vigor el 29 de diciembre de 1978.',
      'Aprobada el 6 de diciembre de 1978, sancionada el 20 de diciembre y en vigor el 1 de enero de 1979.',
      'Aprobada el 27 de diciembre de 1978 y en vigor a los 20 días de su publicación.',
      'Aprobada el 28 de febrero de 1978 y publicada el 6 de diciembre de 1978.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Las cuatro fechas históricas son: 31 octubre 1978 (Cortes), 6 diciembre 1978 (Referéndum), 27 diciembre 1978 (Sanción real) y 29 diciembre 1978 (BOE y entrada en vigor el mismo día por su Disposición Final).',
    explanationDistractors: 'No tuvo vacatio legis de 20 días: entró en vigor el mismo día 29 de diciembre de 1978.',
    normativeRef: 'Disposición Final CE 1978'
  },
  {
    id: 'q-mb1-t01-02',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: '¿Cuántas disposiciones adicionales, transitorias, derogatorias y finales integran exactamente la estructura formal de la Constitución Española de 1978?',
    options: [
      '5 adicionales, 2 transitorias, 1 derogatoria y 3 finales.',
      '4 adicionales, 9 transitorias, 1 derogatoria y 1 final (junto a 169 artículos).',
      '9 adicionales, 4 transitorias, 2 derogatorias y 1 final.',
      '3 adicionales, 6 transitorias, 1 derogatoria y 2 finales.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La CE consta de Preámbulo, 169 artículos (Título Preliminar + 10 Títulos) y disposiciones 4-9-1-1 (4 Adicionales, 9 Transitorias, 1 Derogatoria y 1 Final).',
    explanationDistractors: 'La estructura 5-2-1-3 con 250 artículos corresponde al Estatuto de Autonomía de Andalucía (LO 2/2007).',
    normativeRef: 'Estructura CE 1978'
  },
  {
    id: 'q-mb1-t01-03',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Constitución',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 9.3 de la Constitución Española, la Constitución garantiza una serie de principios jurídicos. Señale cuál de los siguientes pertenece al artículo 9.3 y NO a los valores superiores del artículo 1.1:',
    options: [
      'El pluralismo político.',
      'La irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales, la jerarquía normativa y la seguridad jurídica.',
      'La libertad y la igualdad.',
      'La monarquía parlamentaria.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 9.3 garantiza legalidad, jerarquía normativa, publicidad de las normas, irretroactividad sancionadora no favorable, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.',
    explanationDistractors: 'Libertad, justicia, igualdad y pluralismo político son los 4 valores superiores del Art. 1.1 CE.',
    normativeRef: 'Art. 9.3 CE 1978'
  },
  {
    id: 'q-mb1-t01-04',
    topicId: 1,
    epigraphId: 'T01-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Derechos Fundamentales',
    difficulty: 'avanzado',
    statement: '¿Cuál es el único derecho ubicado en la Sección 2.ª del Capítulo II del Título I de la Constitución (Arts. 30 a 38) que goza excepcionalmente de protección mediante Recurso de Amparo ante el Tribunal Constitucional según el artículo 53.2?',
    options: [
      'El derecho a la propiedad privada (Art. 33).',
      'La objeción de conciencia reconocida en el artículo 30.2.',
      'El derecho a la protección de la salud (Art. 43).',
      'La libertad de empresa (Art. 38).'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 53.2 CE circunscribe el Recurso de Amparo al Art. 14 (igualdad), a toda la Sección 1.ª (Arts. 15 a 29) y, únicamente fuera de ella, a la objeción de conciencia del Art. 30.2.',
    explanationDistractors: 'El Art. 43 (salud) está en el Capítulo III y carece de recurso de amparo.',
    normativeRef: 'Art. 53.2 CE 1978'
  },
  {
    id: 'q-mb1-t01-05',
    topicId: 1,
    epigraphId: 'T01-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Según el artículo 54 de la Constitución Española, el Defensor del Pueblo es designado para la defensa de los derechos comprendidos en el Título I como:',
    options: [
      'Alto comisionado del Gobierno, regulado por Real Decreto.',
      'Alto comisionado de las Cortes Generales, regulado por una Ley Orgánica.',
      'Magistrado delegado del Consejo General del Poder Judicial.',
      'Órgano dependiente del Ministerio de Sanidad.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 54 CE define al Defensor del Pueblo como alto comisionado de las Cortes Generales, designado por estas para supervisar la actividad de la Administración y regulado mediante Ley Orgánica (LO 3/1981).',
    explanationDistractors: 'No depende del Gobierno, sino del Parlamento (Cortes Generales).',
    normativeRef: 'Art. 54 CE 1978'
  },

  // TEMA 02 (Estatuto de Autonomía LO 2/2007)
  {
    id: 'q-mb1-t02-01',
    topicId: 2,
    epigraphId: 'T02-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Andalucía',
    difficulty: 'intermedio',
    statement: '¿Mediante qué vía constitucional accedió originalmente Andalucía a su autonomía y qué norma aprueba su vigente Estatuto de Autonomía?',
    options: [
      'Por la vía ordinaria del artículo 143 CE; vigente Ley Orgánica 6/1981.',
      'Por la vía especial o rápida del artículo 151 CE; vigente Ley Orgánica 2/2007, de 19 de marzo (en vigor el 20 de marzo de 2007).',
      'Por Carta Otorgada; vigente Ley ordinaria 2/1998.',
      'Por la Disposición Adicional Primera; vigente Decreto 189/2026.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Andalucía fue la única Comunidad que culminó el procedimiento agravado del Art. 151 CE tras el referéndum del 28 de febrero de 1980. Su Estatuto vigente es la LO 2/2007, de 19 de marzo.',
    explanationDistractors: 'La LO 6/1981 fue el primer Estatuto (de Carmona), derogado por la LO 2/2007.',
    normativeRef: 'Preámbulo y Disp. Derogatoria LO 2/2007'
  },
  {
    id: 'q-mb1-t02-02',
    topicId: 2,
    epigraphId: 'T02-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Art. 22 EAA',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 22.2 del Estatuto de Autonomía para Andalucía (LO 2/2007), ¿cuál de los siguientes derechos se garantiza expresamente a los pacientes y usuarios del sistema andaluz de salud?',
    options: [
      'El consejo genético y la medicina predictiva, la garantía de un tiempo máximo para el acceso a los servicios y tratamientos, y disponer de una segunda opinión facultativa.',
      'La gratuidad absoluta de todos los medicamentos cosméticos privados sin receta.',
      'El reembolso automático de cualquier clínica extranjera sin autorización previa.',
      'La exención del deber de respetar las normas de los centros sanitarios.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 22.2 LO 2/2007 blinda expresamente libre elección, segunda opinión facultativa, tiempos máximos de respuesta, consejo genético y medicina predictiva, cuidados paliativos, confidencialidad genética y asistencia geriátrica.',
    explanationDistractors: 'El Art. 22.4 remite a la ley los deberes inherentes de respeto y uso adecuado.',
    normativeRef: 'Art. 22.2 LO 2/2007'
  },
  {
    id: 'q-mb1-t02-03',
    topicId: 2,
    epigraphId: 'T02-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Art. 22.3 EAA',
    difficulty: 'intermedio',
    statement: 'De conformidad con el artículo 22.3 del Estatuto de Autonomía para Andalucía, ¿qué colectivos tendrán derecho a actuaciones y programas sanitarios especiales y preferentes?',
    options: [
      'Únicamente los deportistas federados de alto rendimiento.',
      'Las personas con enfermedad mental, las que padezcan enfermedades crónicas e invalidantes y las que pertenezcan a grupos específicos reconocidos sanitariamente como de riesgo.',
      'Exclusivamente las personas mayores de 90 años.',
      'Solo los turistas extranjeros no residentes.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 22.3 menciona literalmente esos tres colectivos: enfermedad mental, enfermedades crónicas e invalidantes, y grupos específicos reconocidos sanitariamente como de riesgo.',
    explanationDistractors: 'Es una pregunta literal muy frecuente en los exámenes de Parte Común del SAS.',
    normativeRef: 'Art. 22.3 LO 2/2007'
  },
  {
    id: 'q-mb1-t02-04',
    topicId: 2,
    epigraphId: 'T02-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Instituciones Junta',
    difficulty: 'oposicion_sas',
    statement: 'Según los artículos 99 y 101 de la Ley Orgánica 2/2007, ¿qué instituciones integran la Junta de Andalucía y cuál es el número mínimo de Diputados y Diputadas del Parlamento de Andalucía?',
    options: [
      'El Parlamento, el TSJA y el Defensor del Pueblo Andaluz; mínimo 100 diputados.',
      'El Parlamento de Andalucía, la Presidencia de la Junta y el Consejo de Gobierno; y el Parlamento estará compuesto por un mínimo de 109 Diputados y Diputadas.',
      'Solo el Presidente y los Alcaldes; 150 diputados.',
      'El Consejo Consultivo y la Cámara de Cuentas; 95 diputados.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 99.1 define la Junta de Andalucía por esas tres instituciones (Parlamento, Presidencia y Consejo de Gobierno), y el Art. 101.1 fija un mínimo de 109 Diputados/as.',
    explanationDistractors: 'El TSJA integra el Poder Judicial (Título V), no la Junta de Andalucía del Art. 99.1.',
    normativeRef: 'Arts. 99.1 y 101.1 LO 2/2007'
  },
  {
    id: 'q-mb1-t02-05',
    topicId: 2,
    epigraphId: 'T02-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'En el artículo 55.1 del Estatuto de Autonomía de Andalucía, se atribuye como competencia EXCLUSIVA de la Comunidad Autónoma (en el marco del Art. 149.1.16.ª CE):',
    options: [
      'La sanidad exterior de puertos y aeropuertos andaluces.',
      'La legislación sobre productos farmacéuticos.',
      'La organización, funcionamiento interno, evaluación, inspección y control de centros, servicios y establecimientos sanitarios, así como la ordenación farmacéutica.',
      'Las bases y coordinación general de la sanidad española.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El Art. 55.1 recoge como exclusivas la organización/inspección de centros sanitarios, la ordenación farmacéutica (oficinas de farmacia) y la investigación con fines terapéuticos.',
    explanationDistractors: 'Sanidad exterior, bases/coordinación y legislación de productos farmacéuticos son exclusivas del Estado (sobre productos farmacéuticos Andalucía solo tiene ejecución, Art. 55.3).',
    normativeRef: 'Art. 55.1 LO 2/2007'
  },

  // TEMA 03 (Ley 14/1986 LGS y Ley 2/1998 Salud Andalucía)
  {
    id: 'q-mb1-t03-01',
    topicId: 3,
    epigraphId: 'T03-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley General Sanidad',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 57 de la Ley 14/1986, General de Sanidad, ¿cuáles son los órganos de dirección, de gestión y de participación de cada Área de Salud respectivamente?',
    options: [
      'Dirección: Gerente de Área; Gestión: Junta de Enfermería; Participación: Sindicatos.',
      'Dirección: Consejo de Dirección de Área; Gestión: Gerente de Área; Participación: Consejo de Salud de Área.',
      'Dirección: Ministro de Sanidad; Gestión: Alcalde; Participación: Defensor del Paciente.',
      'Dirección: Consejo Interterritorial; Gestión: Director Médico; Participación: Comisión Central.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 57 LGS estructura tres órganos en cada Área de Salud: 1) Participación = Consejo de Salud de Área; 2) Dirección = Consejo de Dirección de Área; y 3) Gestión = El Gerente de Área.',
    explanationDistractors: 'El Consejo Interterritorial del SNS es el órgano estatal-autonómico de coordinación general (Art. 47 LGS).',
    normativeRef: 'Art. 57 Ley 14/1986'
  },
  {
    id: 'q-mb1-t03-02',
    topicId: 3,
    epigraphId: 'T03-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS LGS',
    difficulty: 'intermedio',
    statement: 'Conforme al artículo 3.1 de la Ley 14/1986, General de Sanidad, los medios y actuaciones del sistema sanitario estarán orientados prioritariamente a:',
    options: [
      'La cirugía robótica terciaria exclusivamente.',
      'La promoción de la salud y a la prevención de las enfermedades.',
      'La privatización progresiva de la atención primaria.',
      'La atención exclusiva de accidentes laborales.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 3.1 LGS dispone literalmente que los medios y actuaciones del sistema sanitario estarán orientados prioritariamente a la promoción de la salud y a la prevención de las enfermedades.',
    explanationDistractors: 'Principio inspirador clásico heredado del Art. 43.2 de la Constitución.',
    normativeRef: 'Art. 3.1 Ley 14/1986'
  },
  {
    id: 'q-mb1-t03-03',
    topicId: 3,
    epigraphId: 'T03-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 2/1998',
    difficulty: 'intermedio',
    statement: 'Según el artículo 50 de la Ley 2/1998, de Salud de Andalucía, los servicios sanitarios del Sistema Sanitario Público de Andalucía se organizan en los siguientes niveles asistenciales:',
    options: [
      'Tres niveles: Municipal, Provincial y Regional.',
      'Dos niveles integrados y coordinados: Atención Primaria y Atención Especializada.',
      'Cuatro niveles: Preventivo, Curativo, Rehabilitador y Paliativo.',
      'Un único nivel hospitalario centralizado.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 50 de la Ley 2/1998 establece dos niveles asistenciales interrelacionados: Atención Primaria (puerta ordinaria de entrada) y Atención Especializada.',
    explanationDistractors: 'La continuidad entre ambos niveles puede articularse de forma unitaria en las Áreas de Gestión Sanitaria (Art. 54).',
    normativeRef: 'Art. 50 Ley 2/1998'
  },
  {
    id: 'q-mb1-t03-04',
    topicId: 3,
    epigraphId: 'T03-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: '¿Cuántos Títulos y artículos componen la Ley 2/1998, de 15 de junio, de Salud de Andalucía, y en cuál de sus Títulos se regula el Plan Andaluz de Salud?',
    options: [
      '8 Títulos y 81 artículos; el Plan Andaluz de Salud se regula en el Título VI (Arts. 30 a 37).',
      '10 Títulos y 250 artículos; Título I.',
      '7 Títulos y 113 artículos; Título Preliminar.',
      '14 Capítulos y 80 artículos; Capítulo XII.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La Ley 2/1998 consta de 81 artículos en 8 Títulos (Título VI: Del Plan Andaluz de Salud; Título VII: Del SSPA).',
    explanationDistractors: '113 artículos es la Ley 14/1986; 250 artículos el Estatuto LO 2/2007; y 80 artículos el Estatuto Marco Ley 55/2003.',
    normativeRef: 'Estructura Ley 2/1998'
  },
  {
    id: 'q-mb1-t03-05',
    topicId: 3,
    epigraphId: 'T03-EP3',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: 'Dentro de la planificación sanitaria vigente en Andalucía (2025-2030), ¿a qué patologías o ámbitos corresponden respectivamente las siglas PIDMA, PESMA-A y PAdAC?',
    options: [
      'PIDMA: Diabetes; PESMA-A: Salud Mental y Adicciones; PAdAC: Atención a la Cronicidad.',
      'PIDMA: Dermatología; PESMA-A: Emergencias; PAdAC: Accidentes de tráfico.',
      'Son tres módulos informáticos de nóminas del SAS.',
      'Corresponden a tres tipos de ambulancias medicalizadas.'
    ],
    correctIndex: 0,
    explanationCorrect: 'PIDMA (III Plan Integral de Diabetes de Andalucía 2026-2030), PESMA-A (Plan Estratégico de Salud Mental y Adicciones 2026-2029) y PAdAC (Plan Andaluz de Atención a la Cronicidad 2025-2028).',
    explanationDistractors: 'Conocer las siglas de los Planes Integrales vigentes del SSPA evita sorpresas en preguntas de actualidad sanitaria.',
    normativeRef: 'Planes Integrales y Estratégicos SSPA'
  },

  // TEMA 04 (Estructura Consejería/SAS D. 189/2026, Primaria D. 197/2007 y Hospitales D. 105/1986)
  {
    id: 'q-mb1-t04-01',
    topicId: 4,
    epigraphId: 'T04-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Decreto 197/2007',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 13 del Decreto 197/2007 por el que se regula la Atención Primaria en el SAS, ¿cuáles son los CUATRO órganos directivos unipersonales de cada Distrito de Atención Primaria?',
    options: [
      'Dirección Gerencia, Dirección Médica, Dirección de Enfermería y Dirección de Servicios Generales.',
      'Dirección Gerencia, Dirección de Salud, Dirección de Cuidados de Enfermería, y Dirección de Gestión Económica y de Desarrollo Profesional.',
      'Presidente, Secretario, Tesorero y Vocal de Zona Básica.',
      'Director de UGC, Coordinador de Cuidados, Trabajador Social y Jefe de Celadores.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En Distrito AP (Art. 13 D. 197/2007) la nomenclatura exacta es: Dirección Gerencia, Dirección de Salud, Dirección de Cuidados de Enfermería y Dirección de Gestión Económica y de Desarrollo Profesional.',
    explanationDistractors: 'La primera opción (Dirección Médica / Dirección de Enfermería / Económico-Administrativa) corresponde a los Hospitales según el Decreto 105/1986.',
    normativeRef: 'Art. 13 Decreto 197/2007'
  },
  {
    id: 'q-mb1-t04-02',
    topicId: 4,
    epigraphId: 'T04-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Decreto 105/1986',
    difficulty: 'oposicion_sas',
    statement: 'Conforme al Decreto 105/1986 de ordenación de la asistencia especializada en Andalucía, ¿en qué órgano colegiado de participación profesional del hospital está representado el personal Técnico en Cuidados Auxiliares de Enfermería (TCAE)?',
    options: [
      'En la Junta Facultativa.',
      'En la Junta de Enfermería.',
      'En el Consejo de Administración de la Junta.',
      'El personal TCAE no tiene representación en ningún órgano colegiado hospitalario.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Junta de Enfermería es el órgano colegiado asesor de la Dirección de Enfermería del hospital y cuenta expresamente con vocales electos en representación de los TCAE.',
    explanationDistractors: 'La Junta Facultativa agrupa exclusivamente al personal médico/facultativo del hospital.',
    normativeRef: 'Decreto 105/1986'
  },
  {
    id: 'q-mb1-t04-03',
    topicId: 4,
    epigraphId: 'T04-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Áreas Gestión Sanitaria',
    difficulty: 'intermedio',
    statement: '¿Qué caracteriza esencialmente a un «Área de Gestión Sanitaria» (AGS) dentro del Servicio Andaluz de Salud?',
    options: [
      'Gestiona únicamente las farmacias privadas rurales.',
      'Es la organización que integra bajo una única estructura gerencial unitaria tanto la Atención Primaria (Distrito) como la Atención Especializada (Hospital) y la Salud Pública en una demarcación territorial.',
      'Es sinónimo exacto de Consultorio Auxiliar de pedanía.',
      'Solo atiende urgencias extrahospitalarias del 061.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Las AGS (basadas en el Art. 54 Ley 2/1998) unifican bajo una sola Dirección Gerencia el hospital de referencia y los centros de atención primaria de su territorio.',
    explanationDistractors: 'Superan la separación gerencial clásica entre Distrito AP y Hospital.',
    normativeRef: 'Art. 54 Ley 2/1998'
  },
  {
    id: 'q-mb1-t04-04',
    topicId: 4,
    epigraphId: 'T04-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'avanzado',
    statement: 'Según el Decreto 189/2026, de 30 de julio, de estructura orgánica de la Consejería de Presidencia, Sanidad y Emergencias y del SAS, ¿a qué Dirección General del SAS compete la planificación de recursos humanos, Ofertas de Empleo Público (OEP), Bolsa, traslados y prevención de riesgos laborales?',
    options: [
      'A la Dirección General de Personal.',
      'A la Dirección General de Consumo.',
      'A la Dirección General de Recursos Económicos y Financieros, y Contratación.',
      'A la Secretaría General Técnica.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 27 del Decreto 189/2026 asigna a la Dirección General de Personal del SAS toda la política de RRHH, selección, provisión, retribuciones y PRL.',
    explanationDistractors: 'Las otras tres DD.GG. del SAS son Asistencia Sanitaria y Resultados en Salud (Art. 25), Recursos Económicos y Contratación (Art. 26) y Transformación e Infraestructuras Sanitarias (Art. 28).',
    normativeRef: 'Art. 27 Decreto 189/2026'
  },
  {
    id: 'q-mb1-t04-05',
    topicId: 4,
    epigraphId: 'T04-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS UGC',
    difficulty: 'basico',
    statement: 'En una Unidad de Gestión Clínica (UGC) de Atención Primaria del SAS, ¿quién actúa como referente directo para la organización funcional de los cuidados y del personal TCAE?',
    options: [
      'La persona titular de la Coordinación de Cuidados de Enfermería de la UGC.',
      'El Alcalde del municipio.',
      'El Inspector de Farmacia.',
      'El Delegado Territorial de Hacienda.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Dentro de cada UGC de Atención Primaria existe la figura del/de la Coordinador/a de Cuidados de Enfermería (homólogo funcional de la Supervisión de Enfermería hospitalaria).',
    explanationDistractors: 'Depende funcionalmente de la Dirección de Cuidados de Enfermería del Distrito y de la Dirección de la UGC.',
    normativeRef: 'Decreto 197/2007 (UGC AP)'
  },

  // TEMA 05 (Protección de Datos LO 3/2018 y Transparencia Ley 1/2014)
  {
    id: 'q-mb1-t05-01',
    topicId: 5,
    epigraphId: 'T05-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS RGPD y LOPDGDD',
    difficulty: 'intermedio',
    statement: 'Según el artículo 5 del Reglamento General de Protección de Datos (RGPD), el principio según el cual los datos personales recogidos deben ser «adecuados, pertinentes y limitados a lo necesario en relación con los fines para los que son tratados» se denomina:',
    options: [
      'Principio de maximización comercial.',
      'Principio de minimización de datos.',
      'Principio de portabilidad irrestricta.',
      'Principio de publicidad activa.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 5.1.c RGPD define literalmente así el principio de minimización de datos (no recabar ni consultar más datos clínicos de los estrictamente precisos para la asistencia).',
    explanationDistractors: 'La publicidad activa es un concepto de la Ley de Transparencia, nunca aplicable a datos personales de salud.',
    normativeRef: 'Art. 5.1.c RGPD'
  },
  {
    id: 'q-mb1-t05-02',
    topicId: 5,
    epigraphId: 'T05-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Conforme al artículo 34.1.l de la Ley Orgánica 3/2018 (LOPDGDD), la designación de un Delegado de Protección de Datos (DPD) es obligatoria en los centros sanitarios legalmente obligados al mantenimiento de historias clínicas, CON LA ÚNICA EXCEPCIÓN de:',
    options: [
      'Los hospitales regionales de más de 1.000 camas.',
      'Los profesionales de la salud que, aun estando legalmente obligados al mantenimiento de las historias clínicas, ejerzan su actividad a título individual.',
      'Las agencias administrativas públicas como el SAS.',
      'Los centros concertados de cirugía mayor.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 34.1.l LOPDGDD exceptúa únicamente del DPD obligatorio a los profesionales sanitarios que ejerzan su actividad a título individual.',
    explanationDistractors: 'En el SAS y en cualquier hospital o clínica colectiva el DPD es obligatorio sin excepción.',
    normativeRef: 'Art. 34.1.l LO 3/2018'
  },
  {
    id: 'q-mb1-t05-03',
    topicId: 5,
    epigraphId: 'T05-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Transparencia Ley 1/2014',
    difficulty: 'oposicion_sas',
    statement: 'En el ámbito de la Junta de Andalucía y del Servicio Andaluz de Salud, ¿cuál es la autoridad independiente encargada tanto de velar por la transparencia pública como de ejercer de autoridad autonómica de control en materia de protección de datos?',
    options: [
      'La Cámara de Cuentas de Andalucía.',
      'El Consejo de Transparencia y Protección de Datos de Andalucía.',
      'El Consejo Audiovisual de Andalucía.',
      'La Junta Electoral de Andalucía.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Creado por la Ley 1/2014 (Arts. 43-49), el Consejo de Transparencia y Protección de Datos de Andalucía asume ambas competencias sobre el sector público andaluz.',
    explanationDistractors: 'Su Dirección es nombrada por el Consejo de Gobierno previo informe favorable del Parlamento por un mandato de 5 años.',
    normativeRef: 'Arts. 43-49 Ley 1/2014 Andalucía'
  },
  {
    id: 'q-mb1-t05-04',
    topicId: 5,
    epigraphId: 'T05-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 1/2014',
    difficulty: 'intermedio',
    statement: 'Para ejercer el derecho de acceso a la información pública conforme a la Ley 1/2014 de Transparencia Pública de Andalucía, la persona solicitante:',
    options: [
      'No está obligada a motivar su solicitud de acceso (aunque podrá exponer los motivos si lo desea).',
      'Debe actuar obligatoriamente representada por abogado y procurador.',
      'Debe acreditar ser funcionario fijo de la Junta de Andalucía.',
      'Puede acceder libremente a las historias clínicas nominativas de otros ciudadanos sin su consentimiento.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El ejercicio del derecho de acceso no requiere motivar la solicitud ni acreditar interés legítimo; ahora bien, los datos de salud (categoría especial) están protegidos y solo se entregarían con consentimiento expreso y escrito del afectado o totalmente anonimizados.',
    explanationDistractors: 'La protección de datos de salud actúa como límite estricto frente al acceso público.',
    normativeRef: 'Arts. 24-26 Ley 1/2014 y Art. 15 Ley 19/2013'
  },
  {
    id: 'q-mb1-t05-05',
    topicId: 5,
    epigraphId: 'T05-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: 'Según el artículo 12.3 del RGPD, ¿en qué plazo general debe responder el responsable del tratamiento a una solicitud de ejercicio de los derechos de acceso, rectificación o supresión?',
    options: [
      'En el plazo de 1 mes a partir de la recepción de la solicitud (prorrogable otros 2 meses en casos complejos o numerosos).',
      'En 24 horas naturales improrrogables.',
      'En 1 año.',
      'Nunca está obligado a contestar por escrito.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El plazo general RGPD para contestar derechos ARSULIPO es de 1 mes (ampliable 2 meses más informando al interesado dentro del primer mes).',
    explanationDistractors: 'No confundir con las 72 horas para notificar brechas de seguridad ni con los 20 días hábiles de Transparencia en Andalucía.',
    normativeRef: 'Art. 12.3 RGPD'
  },

  // TEMA 06 (PRL Ley 31/1995 y UPRL SAS)
  {
    id: 'q-mb1-t06-01',
    topicId: 6,
    epigraphId: 'T06-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 31/1995',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 4.2 de la Ley 31/1995, de Prevención de Riesgos Laborales, para calificar un riesgo laboral desde el punto de vista de su gravedad se valorarán conjuntamente:',
    options: [
      'El sueldo del trabajador y su antigüedad en el SAS.',
      'La probabilidad de que se produzca el daño y la severidad del mismo.',
      'El número de camas del hospital y el turno de noche.',
      'Únicamente el coste económico de la reparación.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 4.2 LPRL establece literalmente esas dos variables conjuntas: probabilidad de que se produzca el daño y severidad (consecuencias) del mismo.',
    explanationDistractors: 'Definición literal que se repite en múltiples convocatorias del SAS.',
    normativeRef: 'Art. 4.2 Ley 31/1995'
  },
  {
    id: 'q-mb1-t06-02',
    topicId: 6,
    epigraphId: 'T06-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Art. 15 LPRL',
    difficulty: 'intermedio',
    statement: 'Entre los principios de la acción preventiva del artículo 15 de la Ley 31/1995, señale cuál es el PRIMER principio jerárquico y qué relación rige entre protección colectiva e individual:',
    options: [
      '1.º Repartir EPIs baratos; anteponer siempre la protección individual a la colectiva.',
      '1.º Evitar los riesgos (y evaluar los que no se puedan evitar, combatiéndolos en su origen); adoptando medidas que antepongan la protección COLECTIVA a la individual.',
      '1.º Sancionar al trabajador accidentado; eliminar las medidas colectivas.',
      '1.º Contratar un seguro privado.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 15.1 LPRL comienza con: a) Evitar los riesgos, b) Evaluar los que no se puedan evitar, c) Combatir los riesgos en su origen, y h) Anteponer la protección colectiva a la individual.',
    explanationDistractors: 'El EPI individual es siempre la última barrera cuando el riesgo no ha podido eliminarse mediante protección colectiva.',
    normativeRef: 'Art. 15.1 Ley 31/1995'
  },
  {
    id: 'q-mb1-t06-03',
    topicId: 6,
    epigraphId: 'T06-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Vigilancia Salud',
    difficulty: 'oposicion_sas',
    statement: 'Respecto a la vigilancia de la salud regulada en el artículo 22 de la Ley 31/1995 de Prevención de Riesgos Laborales, señale la afirmación CORRECTA:',
    options: [
      'Todos los diagnósticos médicos detallados se publican en el tablón de anuncios de la planta.',
      'Como regla general solo podrá llevarse a cabo cuando el trabajador preste su consentimiento (salvo las 3 excepciones legales previo informe de representantes), respetando siempre la intimidad y comunicando a la dirección únicamente las conclusiones de aptitud o necesidad de adaptación.',
      'El coste de los reconocimientos médicos obligatorios se descuenta de la nómina del TCAE.',
      'El uniforme de tela ordinario está clasificado como EPI de categoría III en el Art. 4.8.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La vigilancia de la salud es voluntaria por regla general y estrictamente confidencial (el empleador solo conoce la conclusión de aptitud/adaptación, nunca la historia clínica laboral). El coste preventivo nunca recae sobre el trabajador (Art. 14.5).',
    explanationDistractors: 'El Art. 4.8 LPRL excluye expresamente la ropa de trabajo corriente y los uniformes no destinados específicamente a proteger frente a un riesgo.',
    normativeRef: 'Arts. 14.5 y 22 Ley 31/1995'
  },
  {
    id: 'q-mb1-t06-04',
    topicId: 6,
    epigraphId: 'T06-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Según el artículo 35.2 de la Ley 31/1995, ¿cuántos Delegados de Prevención corresponden a un Distrito o Hospital que tenga una plantilla de 750 trabajadores, y cuál es el número máximo de Delegados previsto en la escala legal?',
    options: [
      'Corresponden 4 Delegados de Prevención (tramo 501 a 1.000); el máximo legal de la escala es 8 Delegados (a partir de 4.001 trabajadores).',
      'Corresponden 2 Delegados; el máximo legal es 15.',
      'Corresponden 7 Delegados; no existe máximo.',
      'Corresponde 1 solo Delegado.'
    ],
    correctIndex: 0,
    explanationCorrect: 'En el tramo de 501 a 1.000 trabajadores corresponden 4 Delegados de Prevención, siendo 8 el tope máximo de la tabla legal para empresas/centros de 4.001 en adelante.',
    explanationDistractors: '2 delegados corresponde a 50-100; 3 a 101-500; 5 a 1.001-2.000.',
    normativeRef: 'Art. 35.2 Ley 31/1995'
  },
  {
    id: 'q-mb1-t06-05',
    topicId: 6,
    epigraphId: 'T06-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Art. 26 LPRL Maternidad',
    difficulty: 'avanzado',
    statement: 'En la protección de la maternidad regulada en el artículo 26 de la Ley 31/1995, si la evaluación revela un riesgo para el embarazo o la lactancia natural y NO resulta posible adaptar las condiciones o el tiempo de trabajo del puesto actual, ¿cuál es el paso inmediatamente siguiente antes de pasar a suspensión del contrato?',
    options: [
      'El despido disciplinario sin indemnización.',
      'El cambio temporal a un puesto de trabajo o función diferente y compatible con su estado (conservando el conjunto de retribuciones de su puesto de origen si fuera a categoría inferior).',
      'Obligarla a realizar exclusivamente turnos de noche.',
      'Reducir su salario un 50 %.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El escalonamiento del Art. 26 LPRL es: 1.º Adaptar condiciones/tiempo (evitando nocturnidad/turnos si es necesario) -> 2.º Cambio temporal a puesto compatible -> 3.º Solo si no existe puesto compatible, suspensión por riesgo durante el embarazo o lactancia.',
    explanationDistractors: 'En movilidad a puesto compatible conserva las retribuciones de su puesto de origen.',
    normativeRef: 'Art. 26 Ley 31/1995'
  },

  // TEMA 07 (Igualdad Ley 12/2007 y Violencia Género Ley 13/2007)
  {
    id: 'q-mb1-t07-01',
    topicId: 7,
    epigraphId: 'T07-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 12/2007',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 3 de la Ley 12/2007 de Igualdad de Género en Andalucía, la situación en que la aplicación de una disposición, criterio o práctica APARENTEMENTE NEUTROS pone a las personas de un sexo en desventaja particular respecto a las del otro sexo se denomina:',
    options: [
      'Discriminación directa por razón de sexo.',
      'Discriminación indirecta por razón de sexo.',
      'Acción positiva.',
      'Transversalidad presupuestaria.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La clave literal en el examen es «aparentemente neutros»: define siempre la discriminación INDIRECTA (mientras que el trato directo menos favorable por razón de sexo o embarazo/maternidad es discriminación DIRECTA).',
    explanationDistractors: 'Las acciones positivas son medidas temporales favorables para corregir desigualdades de hecho.',
    normativeRef: 'Art. 3.2 Ley 12/2007'
  },
  {
    id: 'q-mb1-t07-02',
    topicId: 7,
    epigraphId: 'T07-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Plan Igualdad Andalucía',
    difficulty: 'intermedio',
    statement: 'Conforme al artículo 7 de la Ley 12/2007 (modificada por Ley 9/2018), ¿qué órgano aprueba el Plan Estratégico para la Igualdad de Mujeres y Hombres en Andalucía y con qué periodicidad?',
    options: [
      'El Consejo de Gobierno de la Junta de Andalucía, cada 4 años.',
      'El Parlamento Europeo, cada 10 años.',
      'Cada Ayuntamiento, mensualmente.',
      'El Tribunal Superior de Justicia, cada año.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Plan Estratégico para la Igualdad de Mujeres y Hombres en Andalucía se aprueba por el Consejo de Gobierno con una periodicidad de cuatro años, a propuesta de la Consejería competente en igualdad.',
    explanationDistractors: 'Recuerda: al igual que el Plan Andaluz de Salud, lo aprueba el Consejo de Gobierno.',
    normativeRef: 'Art. 7 Ley 12/2007'
  },
  {
    id: 'q-mb1-t07-03',
    topicId: 7,
    epigraphId: 'T07-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 13/2007 Ref. 2018',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 3.4 de la Ley 13/2007 de Andalucía (tras su reforma por la Ley 7/2018), ¿cómo se denomina la violencia ejercida sobre las hijas e hijos (u otras personas allegadas) como instrumento con la finalidad de causar daño o sufrimiento psicológico extremo a la mujer?',
    options: [
      'Violencia simbólica.',
      'Violencia vicaria.',
      'Violencia institucional.',
      'Acoso por razón de sexo laboral.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Ley 7/2018 incorporó expresamente en Andalucía la definición legal de violencia vicaria dentro de las formas de violencia de género, reconociendo además a los hijos menores como víctimas directas.',
    explanationDistractors: 'La violencia económica es la privación intencionada y no justificada de recursos financieros.',
    normativeRef: 'Art. 3.4 Ley 13/2007 (mod. Ley 7/2018)'
  },
  {
    id: 'q-mb1-t07-04',
    topicId: 7,
    epigraphId: 'T07-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Protocolo Violencia Género',
    difficulty: 'intermedio',
    statement: 'Acude a Urgencias una mujer acompañada de su pareja presentando lesiones contusas en distintas fases evolutivas y actitud temerosa. Según el Protocolo Andaluz para la Actuación Sanitaria ante la Violencia de Género del SSPA, ¿cuál es la pauta obligatoria para la entrevista clínica?',
    options: [
      'Interrogarla directamente sobre si su marido le pega delante de él para observar cómo reacciona este.',
      'Garantizar privacidad entrevistando SIEMPRE a la mujer A SOLAS (invitando al acompañante a esperar fuera con naturalidad asistencial y sin usar jamás a los hijos menores como intérpretes).',
      'Negarse a atenderla si no trae interpuesta previamente una denuncia policial en comisaría.',
      'Darle el alta inmediata sin registrar las lesiones en Diraya.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La entrevista a solas es una regla de seguridad vital (preguntar delante del agresor pone en grave peligro la vida de la mujer al volver a casa).',
    explanationDistractors: 'La atención sanitaria, el registro en Diraya y el parte de lesiones al Juzgado no exigen que la mujer haya denunciado antes en comisaría.',
    normativeRef: 'Protocolo Andaluz Actuación Sanitaria VG (Red FORMMA)'
  },
  {
    id: 'q-mb1-t07-05',
    topicId: 7,
    epigraphId: 'T07-EP3',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: '¿Cuál es el número de teléfono específico, gratuito, confidencial y operativo las 24 horas de atención a las mujeres en Andalucía (Instituto Andaluz de la Mujer), complementario al 016 estatal?',
    options: [
      '900 200 999.',
      '091.',
      '062.',
      '118 88.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El 900 200 999 es la línea gratuita 24 h del Instituto Andaluz de la Mujer (IAM) para información y atención urgente ante violencia de género en Andalucía.',
    explanationDistractors: 'No deja rastro en la factura telefónica, al igual que el 016 estatal.',
    normativeRef: 'Instituto Andaluz de la Mujer (IAM)'
  },

  // TEMA 08 (Estatuto Marco Ley 55/2003)
  {
    id: 'q-mb1-t08-01',
    topicId: 8,
    epigraphId: 'T08-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Estatuto Marco',
    difficulty: 'intermedio',
    statement: 'Conforme al artículo 6.2.b de la Ley 55/2003, del Estatuto Marco, la categoría de Técnico en Cuidados Auxiliares de Enfermería (TCAE) se clasifica legalmente como:',
    options: [
      'Personal estatutario de gestión y servicios de formación profesional.',
      'Personal estatutario sanitario de formación profesional de grado medio (Técnico, Subgrupo C2).',
      'Personal estatutario sanitario de formación profesional de grado superior (Técnico Superior, Subgrupo C1).',
      'Personal laboral eventual fuera del Estatuto Marco.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El TCAE es Personal Estatutario SANITARIO de Formación Profesional (Art. 6.2.b: Técnicos -> título de FP de Grado Medio -> Subgrupo C2).',
    explanationDistractors: 'Los Técnicos Superiores (Laboratorio, Rayos, Anatomía Patológica) son FP Grado Superior (C1), y Celadores/Administrativos son personal de Gestión y Servicios (Art. 7).',
    normativeRef: 'Art. 6.2.b Ley 55/2003'
  },
  {
    id: 'q-mb1-t08-02',
    topicId: 8,
    epigraphId: 'T08-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Renuncia y Jubilación',
    difficulty: 'avanzado',
    statement: 'Según los artículos 22 y 26 de la Ley 55/2003 del Estatuto Marco, ¿con qué antelación mínima debe solicitarse por escrito la renuncia voluntaria a la condición de personal estatutario y hasta qué edad máxima puede autorizarse la prolongación voluntaria en el servicio activo?',
    options: [
      'Renuncia con 15 días de antelación mínima (y no inhabilita para volver a opositar); prolongación voluntaria del servicio activo hasta cumplir, como máximo, los 70 años de edad (si conserva capacidad funcional).',
      'Renuncia con 3 meses de antelación e inhabilitación perpetua; jubilación máxima improrrogable a los 65 años.',
      'Renuncia verbal el mismo día; jubilación hasta los 75 años.',
      'En el Estatuto Marco está prohibido renunciar.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 22 exige escrito con al menos 15 días de antelación sin que inhabilite para nuevo ingreso por selección; y el Art. 26.2 fija la jubilación forzosa a los 65 años permitiendo solicitar prolongación voluntaria hasta los 70 años.',
    explanationDistractors: 'Ambas cifras (15 días y tope de 70 años) son preguntas directas habituales en Parte Común.',
    normativeRef: 'Arts. 22 y 26.2 Ley 55/2003'
  },
  {
    id: 'q-mb1-t08-03',
    topicId: 8,
    epigraphId: 'T08-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Promoción Interna Temporal',
    difficulty: 'oposicion_sas',
    statement: 'Un TCAE fijo con título de Enfermería o de Técnico Superior de Laboratorio desempeña funciones de esa categoría superior mediante Promoción Interna Temporal (artículo 35 Ley 55/2003). ¿Qué retribuciones percibirá durante dicha situación?',
    options: [
      'Seguirá cobrando íntegramente el sueldo de TCAE sin ninguna diferencia.',
      'Percibirá las retribuciones correspondientes a las funciones efectivamente desempeñadas, CON EXCEPCIÓN de los trienios, que serán los correspondientes a su nombramiento original como TCAE fijo.',
      'Cobrará ambos sueldos completos sumados.',
      'Perderá su plaza fija de TCAE desde el primer día.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 35.2 Ley 55/2003 dispone que durante la promoción interna temporal se mantienen en servicio activo con reserva de plaza y se perciben las retribuciones de la función desempeñada, con excepción de los trienios (que siguen siendo los del nombramiento original).',
    explanationDistractors: 'Tampoco supone por sí sola la consolidación automática de derechos retributivos ni de la nueva categoría sin superar OEP.',
    normativeRef: 'Art. 35.2 Ley 55/2003'
  },
  {
    id: 'q-mb1-t08-04',
    topicId: 8,
    epigraphId: 'T08-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Régimen Disciplinario',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 72 de la Ley 55/2003 del Estatuto Marco, la falta injustificada de asistencia durante 4 días continuados (es decir, más de 3 sin superar 5) y el quebranto de la reserva sobre la intimidad/proceso clínico de un usuario se califican respectivamente como:',
    options: [
      'Falta leve y falta grave.',
      'Falta GRAVE (ausencia >3 días continuados o 5 faltas en 2 meses) y falta MUY GRAVE (quebranto de la debida reserva sobre intimidad y proceso de los usuarios).',
      'Ambas son faltas leves sancionables con apercibimiento verbal.',
      'Falta muy grave y falta leve.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En el Art. 72 Ley 55/2003: ausencia injustificada de 1-3 días = leve; >3 días seguidos (4 o 5) o 5-6 en dos meses = GRAVE; >5 días seguidos (6+) o 7 en dos meses = MUY GRAVE. Vulnerar la confidencialidad clínica del usuario es siempre MUY GRAVE (Art. 72.2.c).',
    explanationDistractors: 'Además, el apercibimiento por falta leve en la Ley 55/2003 es siempre POR ESCRITO (nunca verbal).',
    normativeRef: 'Art. 72 Ley 55/2003'
  },
  {
    id: 'q-mb1-t08-05',
    topicId: 8,
    epigraphId: 'T08-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'De acuerdo con el artículo 75.3 de la Ley 55/2003, las sanciones disciplinarias firmes anotadas en el expediente personal se cancelarán de oficio (computado desde el cumplimiento de la sanción) en los plazos de 6 meses (leves), 2 años (graves) y 4 años (muy graves), CON EXCEPCIÓN de:',
    options: [
      'El apercibimiento escrito, que nunca se cancela.',
      'La sanción de separación del servicio, cuya anotación NO será objeto de cancelación en ningún caso.',
      'La suspensión de funciones de 10 días.',
      'El traslado forzoso.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 75.4 Ley 55/2003 establece expresamente que en ningún caso se computarán a efectos de reincidencia las anotaciones canceladas, y que la sanción de separación del servicio NO se cancela nunca.',
    explanationDistractors: 'La separación del servicio conlleva pérdida definitiva de la condición e impide ingresar en el SNS durante los 6 años siguientes.',
    normativeRef: 'Arts. 73.1.a y 75.3 Ley 55/2003'
  },

  // TEMA 09 (Ley 41/2002 Autonomía y Ley 5/2003 VVA / Ley 2/2010)
  {
    id: 'q-mb1-t09-01',
    topicId: 9,
    epigraphId: 'T09-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 41/2002',
    difficulty: 'intermedio',
    statement: 'Según el artículo 5.4 de la Ley 41/2002 de autonomía del paciente, cuando el médico actúa profesionalmente sin informar antes al paciente porque, por razones objetivas, el conocimiento de su propia situación puede perjudicar su salud de manera grave, concurre:',
    options: [
      'Abandono del servicio.',
      'Estado de necesidad terapéutica (debiendo el médico dejar constancia razonada en la historia clínica y comunicar su decisión a las personas vinculadas al paciente).',
      'Objeción de conciencia administrativa.',
      'Revocación tácita del alta.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 5.4 Ley 41/2002 define exactamente así la limitación del derecho a la información por «estado de necesidad terapéutica».',
    explanationDistractors: 'Exige motivación objetiva anotada en la historia clínica y comunicación a los familiares/allegados.',
    normativeRef: 'Art. 5.4 Ley 41/2002'
  },
  {
    id: 'q-mb1-t09-02',
    topicId: 9,
    epigraphId: 'T09-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Mayoría Sanitaria',
    difficulty: 'oposicion_sas',
    statement: 'Conforme al artículo 9.4 de la Ley 41/2002, ¿a partir de qué edad general NO cabe prestar el consentimiento informado por representación (mayoría de edad sanitaria), y en qué dos supuestos del artículo 9.5 se sigue exigiendo mayoría de edad general de 18 años?',
    options: [
      'A partir de los 14 años; excepciones: odontología y podología.',
      'A partir de los 16 años cumplidos (o menores emancipados); rigiéndose por la mayoría de edad general de 18 años la práctica de ensayos clínicos y la práctica de técnicas de reproducción humana asistida.',
      'Siempre se exige permiso paterno hasta los 21 años.',
      'A partir de los 12 años para cualquier cirugía estética.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La mayoría de edad sanitaria clínica es a los 16 años (Art. 9.4), manteniendo el Art. 9.5 la exigencia de 18 años para participar en ensayos clínicos y técnicas de reproducción humana asistida.',
    explanationDistractors: 'Los 14 años son para protección de datos personales (LO 3/2018), no para actos clínicos.',
    normativeRef: 'Arts. 9.4 y 9.5 Ley 41/2002'
  },
  {
    id: 'q-mb1-t09-03',
    topicId: 9,
    epigraphId: 'T09-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Acceso Historia Clínica',
    difficulty: 'avanzado',
    statement: 'Cuando un paciente ejerce su derecho de acceso a la documentación de su Historia Clínica (artículo 18 de la Ley 41/2002), ¿qué dos elementos quedan excluidos o limitados de la entrega?',
    options: [
      'El informe de alta y los resultados de su propio hemograma.',
      'Los datos que afecten al derecho de terceras personas a la confidencialidad recogidos en interés terapéutico del paciente, y las anotaciones subjetivas de los profesionales cuando estos opongan reserva.',
      'Las radiografías de tórax y la hoja de constantes.',
      'El consentimiento informado que él mismo firmó.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 18.3 Ley 41/2002 establece esos dos límites exactos al acceso del paciente: confidencialidad de datos aportados por/sobre terceras personas y reserva de las anotaciones subjetivas de los profesionales.',
    explanationDistractors: 'Todo el resto de documentación objetiva asistencial es accesible por el paciente.',
    normativeRef: 'Art. 18.3 Ley 41/2002'
  },
  {
    id: 'q-mb1-t09-04',
    topicId: 9,
    epigraphId: 'T09-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 2/2010 Muerte Digna',
    difficulty: 'intermedio',
    statement: 'Según la Ley 2/2010, de 8 de abril, de derechos y garantías de la dignidad de la persona en el proceso de la muerte en Andalucía, los pacientes atendidos en régimen de hospitalización durante la fase final de su vida tienen derecho expreso en materia de alojamiento hospitalario a:',
    options: [
      'Compartir sala abierta de al menos 6 camas sin acompañantes.',
      'Disponer de una habitación individual para preservar su intimidad y facilitar el acompañamiento familiar permanente.',
      'Permanecer en los pasillos de observación sin visitas.',
      'Abonar una tasa diaria por el uso de sillón de acompañante.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Ley 2/2010 de Andalucía garantiza expresamente a las personas en proceso de muerte ingresadas en hospitales el derecho a habitación individual y acompañamiento familiar.',
    explanationDistractors: 'Asimismo garantiza sedación paliativa ante síntomas refractarios y rechazo a la obstinación terapéutica.',
    normativeRef: 'Art. 14 Ley 2/2010 Andalucía'
  },
  {
    id: 'q-mb1-t09-05',
    topicId: 9,
    epigraphId: 'T09-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Según el artículo 4 de la Ley 5/2003 de declaración de voluntad vital anticipada de Andalucía, ¿quiénes tienen capacidad para emitir válidamente dicha declaración en Andalucía?',
    options: [
      'Solo las personas mayores de 65 años jubiladas.',
      'Toda persona mayor de edad (18 años) o menor emancipada que actúe libremente (así como personas con discapacidad/apoyos cuya resolución judicial no lo impida), inscribiéndola en el Registro de Andalucía.',
      'Cualquier niño a partir de los 10 años ante tres amigos.',
      'Sus hijos en nombre del paciente cuando este ya está en coma.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En Andalucía (Art. 4 Ley 5/2003) pueden otorgar Voluntad Vital Anticipada los mayores de edad y los menores emancipados con capacidad, formalizándose ante el Registro de VVA de Andalucía (sin el sistema privado de 3 testigos).',
    explanationDistractors: 'Es un acto personalísimo: nadie puede otorgar testamento vital en nombre de otro que ya perdió la capacidad.',
    normativeRef: 'Art. 4 Ley 5/2003 y Decreto 59/2012'
  },

  // TEMA 10 (TIC SAS, Ciberseguridad ENS y Código Conducta)
  {
    id: 'q-mb1-t10-01',
    topicId: 10,
    epigraphId: 'T10-EP1',
    type: 'concepto_gemelo',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: 'Relacione correctamente cada plataforma digital del Servicio Andaluz de Salud con su función específica:',
    options: [
      'GERHONTE: gestión de recursos humanos, turnos y planillas; VEC: Ventanilla Electrónica de Profesionales para OEP y méritos; ClicSalud+: portal ciudadano de acceso a historia y citas; CGESIC: soporte de incidencias TIC.',
      'GERHONTE: receta electrónica de farmacia; ClicSalud+: pedidos de almacén.',
      'VEC: radiología digital; SIGLO: turnos de vacaciones.',
      'CGESIC: base de datos de donantes de sangre.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Cada acrónimo tiene una función nítida: GERHONTE (RRHH/turnos), SIGLO (Logística/compras), DIRAYA (Clínica), VEC (OEP/méritos), CGESIC (Soporte informático) y ClicSalud+ (Ciudadanía).',
    explanationDistractors: 'Confundir GERHONTE con SIGLO o VEC es el distractor más frecuente en el Tema 10.',
    normativeRef: 'Sistemas Corporativos TIC SAS'
  },
  {
    id: 'q-mb1-t10-02',
    topicId: 10,
    epigraphId: 'T10-EP2',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: 'En ciberseguridad hospitalaria, ¿cómo se denomina el ataque de código malicioso que cifra los archivos y sistemas informáticos impidiendo el acceso asistencial para exigir un rescate económico, y qué debe hacerse de inmediato ante su sospecha en un ordenador de planta?',
    options: [
      'Se denomina Ransomware; se debe desconectar inmediatamente el equipo de la red (cable de red / Wi-Fi) para frenar su propagación lateral y avisar de urgencia a soporte de seguridad TIC (CGESIC).',
      'Se denomina Ergonomía; se debe pagar el rescate con tarjeta personal.',
      'Se denomina Cookies; se debe reenviar el archivo infectado por correo a todo el hospital.',
      'Se denomina Firewall; no requiere ninguna actuación.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Ransomware secuestra/cifra los datos; aislar el equipo desconectándolo de la red evita que infecte servidores compartidos del hospital.',
    explanationDistractors: 'El Phishing es el engaño por correo suplantando identidad para robar credenciales (Smishing por SMS, Vishing por voz).',
    normativeRef: 'Guía Higiene Digital CCN-CERT / Seguridad TIC SAS'
  },
  {
    id: 'q-mb1-t10-03',
    topicId: 10,
    epigraphId: 'T10-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Según el Real Decreto 311/2022 por el que se regula el Esquema Nacional de Seguridad (ENS), ¿en qué tres categorías de seguridad se clasifican los sistemas de información públicos según el impacto de un incidente sobre sus dimensiones?',
    options: [
      'Leve, Grave y Muy Grave.',
      'Básica, Media y Alta.',
      'Nivel 1, Nivel 2 y Nivel 3.',
      'Verde, Amarilla y Roja.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El ENS clasifica los sistemas de información en tres categorías de seguridad: BÁSICA, MEDIA y ALTA.',
    explanationDistractors: 'Leve/Grave/Muy Grave son faltas disciplinarias; Nivel 1/2/3 son las Unidades de Prevención del SAS.',
    normativeRef: 'Anexo I RD 311/2022 (ENS)'
  },
  {
    id: 'q-mb1-t10-04',
    topicId: 10,
    epigraphId: 'T10-EP2',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: 'Dentro de las 5 dimensiones del Esquema Nacional de Seguridad (DAICT), ¿qué dimensión garantiza que en todo momento se pueda auditar y demostrar qué usuario accedió a una historia clínica concreta de Diraya y en qué fecha y hora exactas?',
    options: [
      'Disponibilidad.',
      'Trazabilidad.',
      'Velocidad de ancho de banda.',
      'Portabilidad.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Trazabilidad asegura el seguimiento y auditoría inalterable de las actuaciones de una entidad o usuario en el sistema.',
    explanationDistractors: 'La Disponibilidad garantiza que el sistema esté operativo cuando se necesita.',
    normativeRef: 'RD 311/2022 ENS'
  },

  // TEMA 11 (Diraya y BDU)
  {
    id: 'q-mb1-t11-01',
    topicId: 11,
    epigraphId: 'T11-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Diraya',
    difficulty: 'basico',
    statement: '¿Qué módulos de Diraya gestionan respectivamente la petición/recepción electrónica de pruebas de laboratorio, la imagen médica radiológica digital y la prescripción farmacéutica electrónica continuada?',
    options: [
      'MPA (Módulo de Pruebas Analíticas), PDI (Pruebas Diagnósticas por Imagen) y Receta XXI.',
      'BDU, MACO y GERHONTE.',
      'SIGLO, VEC y Surcos.',
      'Norton, Braden y Barthel.'
    ],
    correctIndex: 0,
    explanationCorrect: 'MPA integra los laboratorios clínicos, PDI integra la imagen médica digital (PACS/DICOM) y Receta XXI gestiona la prescripción y dispensación electrónica en farmacias.',
    explanationDistractors: 'BDU identifica usuarios y MACO gestiona permisos de operadores.',
    normativeRef: 'Módulos Diraya SAS'
  },
  {
    id: 'q-mb1-t11-02',
    topicId: 11,
    epigraphId: 'T11-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS BDU y NUHSA',
    difficulty: 'intermedio',
    statement: 'Respecto al Número Único de Historia de Salud de Andalucía (NUHSA) asignado por la Base de Datos de Usuarios (BDU), señale la característica VERDADERA:',
    options: [
      'El paciente tiene un NUHSA diferente en cada hospital comarcal y otro distinto en su centro de salud.',
      'Es único, exclusivo y vitalicio para cada ciudadano en todo el Sistema Sanitario Público de Andalucía, vinculando en una sola Historia Digital sus episodios de Primaria, Especializada y Urgencias.',
      'Caduca cada 12 meses obligando a abrir una historia nueva desde cero.',
      'Solo se asigna a pacientes quirúrgicos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El principio nuclear de Diraya y de la Ley 2/1998 es una única Historia de Salud por ciudadano en todo el SSPA indexada sobre su NUHSA vitalicio (AN + 10 dígitos).',
    explanationDistractors: 'Evita duplicidades clínicas y pérdida de antecedentes entre niveles asistenciales.',
    normativeRef: 'Ley 2/1998 y BDU Diraya'
  },
  {
    id: 'q-mb1-t11-03',
    topicId: 11,
    epigraphId: 'T11-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'Caso Confidencialidad Diraya',
    difficulty: 'oposicion_sas',
    statement: 'Una TCAE aprovecha su turno en hospitalización para buscar por curiosidad en el ordenador los informes clínicos de su vecina, ingresada en otro hospital del SAS con quien no guarda ninguna relación asistencial. ¿Qué consecuencias tiene esta acción?',
    options: [
      'Ninguna, porque todo trabajador del SAS tiene permiso legal para consultar a cualquier ciudadano andaluz.',
      'El acceso queda grabado en los registros de trazabilidad de Diraya y constituye una falta disciplinaria MUY GRAVE del Estatuto Marco (Art. 72.2.c Ley 55/2003), además de un presunto delito penal de descubrimiento de secretos (Art. 197 CP).',
      'Solo constituye una recomendación ética sin sanción posible.',
      'El sistema Diraya no guarda registro de quién consulta sin modificar texto.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Diraya audita incluso los accesos de solo lectura; acceder a datos de salud sin vínculo asistencial justificado ha conllevado condenas penales firmes de prisión e inhabilitación y separación del servicio.',
    explanationDistractors: 'Tener permiso técnico en pantalla nunca equivale a autorización legal si no existe vínculo asistencial.',
    normativeRef: 'Art. 72.2.c Ley 55/2003 y Art. 197 Código Penal'
  },

  // TEMA 12 (Equipo, Comunicación, Humanización y Seguridad del Paciente)
  {
    id: 'q-mb1-t12-01',
    topicId: 12,
    epigraphId: 'T12-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Competencias',
    difficulty: 'oposicion_sas',
    statement: 'Dentro del equipo multidisciplinar de una unidad de hospitalización del SAS, ¿cuál de las siguientes actuaciones SÍ entra dentro de las funciones propias o delegadas del TCAE, frente a las que tiene expresamente prohibidas?',
    options: [
      'Canalizar vías venosas periféricas y administrar insulina subcutánea.',
      'Administrar enemas de limpieza, realizar el baño en cama y cambios posturales, recoger muestras de orina/heces no invasivas y preparar/limpiar el instrumental, teniendo expresamente excluida la administración de medicación parenteral y las punciones venosas.',
      'Realizar punciones arteriales para gasometría y suturar heridas profundas.',
      'Insertar sondas nasogástricas y sondas vesicales de Foley en pacientes prostáticos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El TCAE administra enemas de limpieza y colabora en medicación oral/rectal/tópica bajo supervisión, pero tiene vedada toda vía parenteral (IV, IM, SC, ID), escarificaciones, punciones vasculares e inserción técnica de sondas.',
    explanationDistractors: 'Distinguir qué puede hacer solo, en colaboración o qué tiene prohibido el TCAE es esencial en los supuestos del SAS.',
    normativeRef: 'Funciones TCAE Estatuto Personal Sanitario no Facultativo / RD 546/1995'
  },
  {
    id: 'q-mb1-t12-02',
    topicId: 12,
    epigraphId: 'T12-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En comunicación no verbal con el paciente, ¿qué estudian respectivamente la «Kinesia», la «Proxémica» y la «Paralingüística»?',
    options: [
      'Kinesia: gestos, postura y expresión facial; Proxémica: uso de las distancias y el espacio interpersonal/íntimo; Paralingüística: elementos vocales no verbales como tono, volumen, ritmo y silencios.',
      'Las tres significan hablar en voz muy alta.',
      'Kinesia: análisis de sangre; Proxémica: radiología; Paralingüística: idiomas extranjeros.',
      'Proxémica estudia los gestos de las manos y Kinesia los metros de distancia.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Kinesia = movimiento corporal/gestos/mirada; Proxémica = espacio/distancia (íntima <45 cm en cuidados personales, exigiendo pedir permiso previo); Paralingüística = cómo se dice (tono, timbre, velocidad, pausas).',
    explanationDistractors: 'Invertir Kinesia y Proxémica es una pregunta habitual de editoriales tipo MAD.',
    normativeRef: 'Comunicación Terapéutica y Humanización SSPA'
  },
  {
    id: 'q-mb1-t12-03',
    topicId: 12,
    epigraphId: 'T12-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Cirugía Segura OMS',
    difficulty: 'intermedio',
    statement: '¿Cuáles son los TRES momentos o fases exactas en que se aplica el Listado de Verificación de Seguridad Quirúrgica (Checklist de la OMS / Estrategia de Seguridad del Paciente del SSPA)?',
    options: [
      '1.º Entrada (antes de la inducción de la anestesia), 2.º Pausa quirúrgica (antes de la incisión cutánea) y 3.º Salida (antes de que el paciente salga del quirófano, verificando recuento de gasas/instrumental y etiquetado de muestras).',
      'Solo una vez al mes cuando llega la inspección.',
      '1.º En admisión de calle, 2.º al mes del alta y 3.º al año.',
      'Únicamente después de cerrar la piel si sobró alguna pinza.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El LVQ de la OMS divide los controles críticos en esos tres hitos: Entrada (Sign in), Pausa quirúrgica (Time out) y Salida (Sign out).',
    explanationDistractors: 'Previene cirugía en sitio/paciente erróneo y olvido de cuerpos extraños (oblitos).',
    normativeRef: 'Listado Verificación Seguridad Quirúrgica OMS / SSPA'
  },

  // TEMA 13 (Riesgos específicos TCAE)
  {
    id: 'q-mb1-t13-01',
    topicId: 13,
    epigraphId: 'T13-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Radioprotección',
    difficulty: 'intermedio',
    statement: 'En protección radiológica operacional frente a radiaciones ionizantes (criterio ALARA) durante exploraciones portátiles de rayos X en planta o quirófano, ¿cuáles son las TRES medidas físicas básicas de protección?',
    options: [
      'Aumentar el tiempo de exposición, acercarse al tubo y quitarse el delantal.',
      'Menor TIEMPO de exposición, mayor DISTANCIA a la fuente emisora y uso de BLINDAJE adecuado (delantal y protector tiroideo plomados / mamparas).',
      'Ponerse mascarilla FFP2, doble guante de látex y calzas.',
      'Ventilar la habitación abriendo las ventanas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La tríada de radioprotección externa es Tiempo (mínimo), Distancia (máxima: ley de la inversa del cuadrado) y Blindaje (plomo).',
    explanationDistractors: 'Las mascarillas FFP2 protegen de bioaerosoles, no detienen rayos X ni radiación gamma.',
    normativeRef: 'Reglamento Protección Sanitaria Radiaciones Ionizantes'
  },
  {
    id: 'q-mb1-t13-02',
    topicId: 13,
    epigraphId: 'T13-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Plan Agresiones SSPA',
    difficulty: 'intermedio',
    statement: 'Conforme al Plan de Prevención y Atención frente a Agresiones a Profesionales del SSPA, cuando un TCAE sufre una agresión en el ejercicio de sus funciones públicas en un centro del SAS:',
    options: [
      'Debe contratar y pagar de su bolsillo un abogado particular sin apoyo del SAS.',
      'Se activa el protocolo con asistencia sanitaria y psicológica, registro en RIAC, acompañamiento por la figura del «Profesional Guía» y asistencia jurídica gratuita del SAS (pudiendo constituir la agresión física o intimidación grave delito de atentado del Art. 550 del Código Penal).',
      'Solo se considera agresión si produce fracturas óseas con más de 30 días de ingreso.',
      'El profesional agredido es sancionado automáticamente.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Plan de Agresiones del SSPA cubre agresiones tanto físicas como verbales/amenazas, dotando al trabajador de Profesional Guía, asesoramiento jurídico gratuito y apoyo psicológico.',
    explanationDistractors: 'Desde la reforma penal de 2015, los profesionales sanitarios públicos en ejercicio están protegidos bajo el tipo de atentado (Art. 550 CP).',
    normativeRef: 'Plan Prevención y Atención Agresiones SSPA / Art. 550 CP'
  },

  // TEMA 14 (Bioética y Biobanco SSPA)
  {
    id: 'q-mb1-t14-01',
    topicId: 14,
    epigraphId: 'T14-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: '¿Qué autor acuñó por primera vez el término «Bioética» a comienzos de los años 70 y qué documento de 1978 sentó las bases éticas de protección de sujetos humanos en investigación biomédica antes de los 4 principios de Beauchamp y Childress?',
    options: [
      'Van Rensselaer Potter acuñó el término Bioética; y el Informe Belmont (1978) formuló respeto a las personas, beneficencia y justicia.',
      'Florence Nightingale y el Tratado de Maastricht.',
      'Doreen Norton y el Informe Lalonde.',
      'Virginia Apgar y el Código de Comercio.'
    ],
    correctIndex: 0,
    explanationCorrect: 'V.R. Potter (Bioethics: Bridge to the Future, 1970/71) acuñó el término, y el Informe Belmont (1978) fijó los principios de investigación que Beauchamp y Childress ampliaron en 1979 a los 4 principios clínicos.',
    explanationDistractors: 'El Informe Lalonde (1974, Canadá) trata sobre los 4 determinantes de la salud pública (estilo de vida, biología, medio ambiente y sistema sanitario).',
    normativeRef: 'Fundamentos de Bioética Clínica'
  },
  {
    id: 'q-mb1-t14-02',
    topicId: 14,
    epigraphId: 'T14-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Biobanco Decreto 1/2013',
    difficulty: 'avanzado',
    statement: 'Según el Real Decreto 1716/2011 y el Decreto 1/2013 del Biobanco del SSPA, todo biobanco autorizado deberá estar adscrito obligatoriamente a dos comités externos, que son:',
    options: [
      'Un Comité de Empresa sindical y una Junta Electoral.',
      'Un Comité Científico y un Comité de Ética.',
      'Un Comité de Compras y un Comité de Deportes.',
      'Una Comisión de Festejos y un Tribunal Económico.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La normativa básica y autonómica exige para autorizar un Biobanco un Director Científico, un Responsable del Fichero y la adscripción a dos comités externos: Comité Científico y Comité de Ética.',
    explanationDistractors: 'Ambos comités evalúan la calidad científica y las garantías éticas antes de autorizar cualquier cesión gratuita de muestras a investigadores.',
    normativeRef: 'RD 1716/2011 y Decreto 1/2013 Andalucía'
  }
];
