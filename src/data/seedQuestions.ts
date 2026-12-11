import { QuestionItem } from '../types/domain';
import { EXTRA_QUESTIONS_PART1 } from './extraQuestionsPart1';
import { EXTRA_QUESTIONS_PART2 } from './extraQuestionsPart2';
import { EXTRA_QUESTIONS_PART3 } from './extraQuestionsPart3';
import { EXTRA_QUESTIONS_PART4 } from './extraQuestionsPart4';

const BASE_SEED_QUESTIONS: QuestionItem[] = [
  {
    id: 'q-t01-01',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'Examen Oficial SAS TCAE (Histórico verificado)',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 1.1 de la Constitución Española de 1978, España se constituye en un Estado social y democrático de Derecho, que propugna como valores superiores de su ordenamiento jurídico:',
    options: [
      'La libertad, la justicia, la igualdad y la solidaridad interterritorial.',
      'La libertad, la justicia, la igualdad y el pluralismo político.',
      'La dignidad de la persona, la libertad, la igualdad y la seguridad jurídica.',
      'La soberanía nacional, la justicia, la igualdad y la monarquía parlamentaria.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 1.1 CE establece literalmente cuatro valores superiores: la libertad, la justicia, la igualdad y el pluralismo político.',
    explanationDistractors: 'La solidaridad aparece en el Art. 2; la dignidad humana en el Art. 10.1; la seguridad jurídica en el Art. 9.3; y la monarquía parlamentaria es la forma política del Estado (Art. 1.3).',
    normativeRef: 'Art. 1.1 CE 1978'
  },
  {
    id: 'q-t01-02',
    topicId: 1,
    epigraphId: 'T01-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'En relación con las garantías constitucionales del derecho a la protección de la salud reconocido en el artículo 43 de la Constitución Española, señale la afirmación CORRECTA:',
    options: [
      'Es un derecho fundamental de la Sección 1.ª del Capítulo II, desarrollable por Ley Orgánica y protegible en amparo ante el Tribunal Constitucional.',
      'Es un derecho de los ciudadanos de la Sección 2.ª del Capítulo II, sin recurso de amparo pero con reserva de ley orgánica.',
      'Es un principio rector de la política social y económica (Capítulo III del Título I) y solo podrá ser alegado ante la Jurisdicción ordinaria de acuerdo con lo que dispongan las leyes que lo desarrollen.',
      'Al igual que la objeción de conciencia del Art. 30.2, goza excepcionalmente de Recurso de Amparo ante el Tribunal Constitucional.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El Art. 43 se ubica en el Capítulo III del Título I (Arts. 39 a 52). Según el Art. 53.3 CE, los principios rectores solo pueden ser alegados ante la Jurisdicción ordinaria conforme a las leyes que los desarrollen.',
    explanationDistractors: 'No pertenece al Capítulo II (ni Sección 1.ª ni 2.ª), no requiere Ley Orgánica (reservada a Arts. 15-29) y no admite Recurso de Amparo.',
    normativeRef: 'Arts. 43 y 53.3 CE 1978'
  },
  {
    id: 'q-t01-03',
    topicId: 1,
    epigraphId: 'T01-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Parte Común',
    difficulty: 'oposicion_sas',
    statement: 'De conformidad con el artículo 149.1.16.ª de la Constitución Española, el Estado tiene competencia EXCLUSIVA sobre:',
    options: [
      'Sanidad e higiene, ordenación hospitalaria y salud pública interior.',
      'Sanidad exterior, bases y coordinación general de la sanidad y legislación sobre productos farmacéuticos.',
      'Sanidad exterior, ejecución de productos farmacéuticos y gestión de la asistencia primaria.',
      'Bases de productos farmacéuticos y gestión directa de los servicios sanitarios autonómicos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 149.1.16.ª reserva en exclusiva al Estado tres bloques exactos: Sanidad exterior, bases y coordinación general de la sanidad, y legislación sobre productos farmacéuticos.',
    explanationDistractors: 'Sanidad e higiene es del Art. 148.1.21.ª (asumible por CC.AA.). En productos farmacéuticos el Estado tiene toda la LEGISLACIÓN, no solo las bases.',
    normativeRef: 'Art. 149.1.16.ª CE 1978'
  },
  {
    id: 'q-t01-04',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: '¿Cuáles son los únicos tres artículos de la Constitución Española de 1978 que han sido objeto de reforma constitucional desde su entrada en vigor hasta la actualidad?',
    options: [
      'Artículos 13.2 (1992), 135 (2011) y 49 (2024).',
      'Artículos 13.2 (1992), 43 (2011) y 57 (2024).',
      'Artículos 14 (1992), 135 (2011) y 49 (2024).',
      'Solo se han reformado dos artículos en toda la historia democrática: el 13.2 y el 135.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La CE ha tenido exactamente tres reformas, todas por el Art. 167: Art. 13.2 en 1992 (sufragio pasivo municipal extranjeros), Art. 135 en 2011 (estabilidad presupuestaria) y Art. 49 en febrero de 2024 (personas con discapacidad).',
    explanationDistractors: 'La opción que indica solo dos reformas quedó desactualizada tras la reforma del Art. 49 publicada en el BOE el 17 de febrero de 2024.',
    normativeRef: 'Arts. 13.2, 49, 135 y 167 CE 1978'
  },
  {
    id: 'q-t01-05',
    topicId: 1,
    epigraphId: 'T01-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: 'Según el apartado 3 del artículo 43 de la Constitución Española, los poderes públicos fomentarán la educación sanitaria, la educación física y el deporte. Asimismo:',
    options: [
      'Garantizarán gratuitamente el acceso a instalaciones deportivas.',
      'Organizarán obligatoriamente el descanso laboral.',
      'Facilitarán la adecuada utilización del ocio.',
      'Tutelarán las actividades recreativas privadas.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El Art. 43.3 CE concluye textualmente: «Asimismo facilitarán la adecuada utilización del ocio».',
    explanationDistractors: 'Los verbos literales son clave en test tipo MAD y SAS: «fomentarán» (educación sanitaria, física y deporte) y «facilitarán» (adecuada utilización del ocio).',
    normativeRef: 'Art. 43.3 CE 1978'
  },
  {
    id: 'q-t15-01',
    topicId: 15,
    epigraphId: 'T15-EP2',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'Estilo Caso Práctico SAS TCAE',
    difficulty: 'oposicion_sas',
    statement: 'Usted trabaja como TCAE en planta de Medicina Interna y acaba de retirar la cuña y los guantes tras atender a un paciente en aislamiento de contacto diagnosticado de colitis pseudomembranosa por Clostridioides difficile. Sus manos NO presentan suciedad macroscópica visible. ¿Qué procedimiento de higiene de manos debe realizar?',
    options: [
      'Fricción con solución hidroalcohólica durante 20-30 segundos, por ser el método de elección cuando las manos no están visiblemente sucias.',
      'Lavado higiénico con agua y jabón durante 40-60 segundos, ya que las soluciones alcohólicas no eliminan las esporas de Clostridioides difficile.',
      'No precisa higiene de manos posterior si utilizó guantes de nitrilo íntegros y los desechó dentro de la habitación.',
      'Aplicar solución hidroalcohólica sobre un segundo par de guantes limpios antes de salir al pasillo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Ante microorganismos esporulados como Clostridioides difficile (así como sarna o norovirus), el alcohol carece de actividad esporicida; es obligatorio el arrastre mecánico mediante lavado con agua y jabón (40-60 s) y secado con papel desechable.',
    explanationDistractors: 'Los guantes jamás sustituyen la higiene de manos; y la solución hidroalcohólica, aunque es de elección general con manos limpias, está contraindicada como único método frente a esporas.',
    normativeRef: 'Directrices OMS Higiene de Manos / Protocolo IRAS SAS'
  },
  {
    id: 'q-t15-02',
    topicId: 15,
    epigraphId: 'T15-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Específico',
    difficulty: 'oposicion_sas',
    statement: 'Según los protocolos vigentes de prevención y control de infecciones del SAS y CDC, ¿cuál es el orden CORRECTO de colocación (Donning) del Equipo de Protección Individual completo antes de entrar en un aislamiento?',
    options: [
      '1.º Guantes, 2.º Bata, 3.º Mascarilla/Respirador, 4.º Gafas o pantalla.',
      '1.º Bata, 2.º Mascarilla/Respirador, 3.º Gafas o pantalla facial, 4.º Guantes (cubriendo el puño de la bata).',
      '1.º Mascarilla/Respirador, 2.º Guantes, 3.º Bata, 4.º Gafas o pantalla.',
      '1.º Bata, 2.º Guantes, 3.º Gafas, 4.º Mascarilla/Respirador.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Tras higienizar las manos, la secuencia estándar de colocación es: 1.º Bata, 2.º Mascarilla o FFP2/3, 3.º Protección ocular (gafas/pantalla) y 4.º Guantes en último lugar montados sobre los puños de la bata.',
    explanationDistractors: 'Si te pones los guantes al principio no puedes ajustar limpiamente las cintas de la mascarilla ni asegurar que cubran el elástico de las mangas de la bata.',
    normativeRef: 'Protocolo EPIs CDC / Ministerio de Sanidad / SSPA'
  },
  {
    id: 'q-t15-03',
    topicId: 15,
    epigraphId: 'T15-EP3',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Diferencie correctamente las características técnicas del Aislamiento por Vía Aérea frente al Aislamiento por Gotas:',
    options: [
      'El aéreo transmite gotas de Flügge (>5 micras, ej. gripe) y el de gotas transmite núcleos de Wells (<=5 micras, ej. tuberculosis).',
      'El aéreo transmite núcleos goticulares de Wells (<=5 micras, habitación con presión negativa y respirador FFP2, ej. tuberculosis, sarampión o varicela) y el de gotas transmite gotas de Flügge (>5 micras en radio de 1-2 m con mascarilla quirúrgica, ej. meningitis meningocócica).',
      'Ambos exigen habitación con presión positiva y filtros HEPA obligatorios.',
      'En el traslado urgente de un paciente con tuberculosis pulmonar activa por el hospital, el paciente debe llevar una mascarilla FFP3 con válvula exhalatoria.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Los núcleos de Wells (<=5 micras) permanecen suspendidos en el aire (Aéreo: Tuberculosis, Varicela, Sarampión -> presión negativa y FFP2). Las gotas de Flügge (>5 micras) caen en 1-2 metros (Gotas: Meningitis meningocócica, Gripe -> mascarilla quirúrgica).',
    explanationDistractors: 'La presión positiva es exclusiva del aislamiento protector/inverso. Y el paciente tuberculoso en traslado lleva mascarilla QUIRÚRGICA (una FFP3 con válvula dejaría salir sus bacilos al exterior sin filtrar).',
    normativeRef: 'Protocolo de Aislamientos Hospitalarios SAS'
  },
  {
    id: 'q-t15-04',
    topicId: 15,
    epigraphId: 'T15-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE',
    difficulty: 'intermedio',
    statement: '¿Cuál de los siguientes NO forma parte de «Los 5 momentos para la higiene de las manos» definidos por la Organización Mundial de la Salud (OMS)?',
    options: [
      'Antes de realizar una tarea limpia o aséptica.',
      'Después del contacto con el entorno del paciente.',
      'Antes del contacto con el entorno inanimado del pasillo de hospitalización.',
      'Después del riesgo de exposición a líquidos corporales.'
    ],
    correctIndex: 2,
    explanationCorrect: 'Los 5 momentos de la OMS son: 1) Antes del contacto con el paciente, 2) Antes de tarea limpia/aséptica, 3) Después de riesgo de fluidos, 4) Después del contacto con el paciente, y 5) Después del contacto con el entorno del paciente.',
    explanationDistractors: 'No existe un momento "antes del entorno del pasillo"; la higiene antes del contacto protege al paciente (momentos 1 y 2) y después protege al profesional y al resto del hospital (momentos 3, 4 y 5).',
    normativeRef: 'OMS - Sus 5 Momentos para la Higiene de las Manos'
  },
  {
    id: 'q-t15-05',
    topicId: 15,
    epigraphId: 'T15-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: 'Dentro de la cadena epidemiológica de las infecciones nosocomiales (IRAS), ¿cuál se considera la medida individual más eficaz, sencilla y coste-efectiva para interrumpir el mecanismo de transmisión exógena?',
    options: [
      'La fumigación ambiental diaria de todas las salas hospitalarias.',
      'La profilaxis antibiótica sistemática a todos los pacientes ingresados.',
      'La adecuada higiene de manos del personal sanitario.',
      'El uso permanente de doble guante durante toda la jornada laboral.'
    ],
    correctIndex: 2,
    explanationCorrect: 'Las manos del personal son el principal vehículo de transmisión cruzada; su higiene adecuada es universalmente reconocida como la medida individual más eficaz para reducir las IRAS.',
    explanationDistractors: 'Llevar los mismos guantes puestos por la planta disemina microorganismos de superficie en superficie (falsa sensación de seguridad).',
    normativeRef: 'Estrategia Seguridad del Paciente SSPA'
  },
  {
    id: 'q-t08-01',
    topicId: 8,
    epigraphId: 'T08-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Marco',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 72 de la Ley 55/2003, del Estatuto Marco del personal estatutario de los servicios de salud, ¿en qué plazos prescriben las faltas disciplinarias muy graves, graves y leves respectivamente?',
    options: [
      'Muy graves a los 3 años, graves a los 2 años y leves a los 6 meses.',
      'Muy graves a los 4 años, graves a los 2 años y leves a los 6 meses.',
      'Muy graves a los 6 años, graves a los 2 años y leves al mes.',
      'Muy graves a los 5 años, graves a los 3 años y leves al año.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Trampa clásica entre EBEP y Estatuto Marco: en la Ley 55/2003 (Art. 72.4) las faltas prescriben a los 4 AÑOS (muy graves), 2 AÑOS (graves) y 6 MESES (leves) desde que la falta se hubiera cometido (y las sanciones a los 4 años, 2 años y 1 año).',
    explanationDistractors: 'La opción de 3 años / 2 años / 6 meses corresponde al TREBEP general, pero para personal estatutario del SAS rige de forma específica la Ley 55/2003 (4 años / 2 años / 6 meses).',
    normativeRef: 'Art. 72.4 Ley 55/2003 Estatuto Marco'
  },
  {
    id: 'q-t09-01',
    topicId: 9,
    epigraphId: 'T09-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Autonomía del Paciente',
    difficulty: 'oposicion_sas',
    statement: 'De acuerdo con el artículo 8.2 de la Ley 41/2002, básica reguladora de la autonomía del paciente, el consentimiento informado:',
    options: [
      'Será siempre por escrito en cualquier actuación sanitaria o de cuidados.',
      'Será verbal por regla general, prestándose por escrito en intervención quirúrgica, procedimientos diagnósticos y terapéuticos invasores y, en general, aplicación de procedimientos que suponen riesgos o inconvenientes de notoria y previsible repercusión negativa sobre la salud del paciente.',
      'Será por escrito por regla general y solo verbal en urgencias vitales.',
      'No puede ser revocado por el paciente una vez firmado el documento quirúrgico.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 8.2 Ley 41/2002 establece que el consentimiento es VERBAL por regla general, exigiendo forma escrita en cirugía, procedimientos invasores y procedimientos con riesgos notorios. Además, es libremente revocable por escrito en cualquier momento (Art. 8.5).',
    explanationDistractors: 'Mucha gente falla pensando que la regla general legal es el escrito porque en el hospital se firman formularios quirúrgicos.',
    normativeRef: 'Art. 8 Ley 41/2002'
  },
  {
    id: 'q-t22-01',
    topicId: 22,
    epigraphId: 'T22-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE',
    difficulty: 'intermedio',
    statement: '¿En qué posición anatómica debemos colocar a un paciente consciente para administrarle un enema de limpieza o realizar una exploración rectal?',
    options: [
      'Posición de Roser o Proetz.',
      'Posición de Sims (semiprona o de seguridad modificada izquierda).',
      'Posición de Morestin o Antitrendelenburg.',
      'Posición de Fowler alta a 90º.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La posición de Sims izquierda (intermedia entre decúbito lateral izquierdo y decúbito prono, con pierna derecha flexionada hacia el abdomen) facilita anatómicamente el paso del líquido por el recto y colon sigmoide.',
    explanationDistractors: 'Roser (cabeza colgando) se usa para lavado de cabello en cama o intubación; Morestin (cabeza más alta que pies en plano inclinado) para reflujo o cirugía tiroidea/abdominal alta.',
    normativeRef: 'Manual Procedimientos Enfermería / TCAE SAS'
  },
  {
    id: 'q-t27-01',
    topicId: 27,
    epigraphId: 'T27-EP3',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'oposicion_sas',
    statement: 'Compare las escalas de valoración del riesgo de Úlceras por Presión (UPP) de Norton y de Braden, e indique la opción CORRECTA:',
    options: [
      'Ambas son escalas directas: a mayor puntuación, mayor riesgo de desarrollar UPP.',
      'Ambas son escalas inversas (a menor puntuación, mayor riesgo): Norton evalúa 5 parámetros (rango 5-20; riesgo <=14, alto riesgo <=12) y Braden evalúa 6 parámetros (rango 6-23; alto riesgo <=12).',
      'Braden evalúa la incontinencia y el estado mental, mientras que Norton evalúa humedad, fricción y cizallamiento.',
      'Una puntuación de 19 en la escala de Norton indica riesgo muy alto de UPP.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Tanto Norton como Braden son escalas INVERSAS (menos puntos = más peligro). Norton tiene 5 ítems de 1 a 4 puntos (5 a 20 pts: Estado físico, Estado mental, Actividad, Movilidad, Incontinencia; <=14 riesgo). Braden tiene 6 ítems (6 a 23 pts: Percepción sensorial, Humedad, Actividad, Movilidad, Nutrición, Fricción/roce).',
    explanationDistractors: '19 en Norton indica riesgo mínimo/sin riesgo. Humedad y fricción/roce son parámetros propios de Braden, no de Norton.',
    normativeRef: 'Guía Prevención y Tratamiento UPP del SSPA / GNEAUPP'
  },
  {
    id: 'q-t23-01',
    topicId: 23,
    epigraphId: 'T23-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS SVB ERC',
    difficulty: 'intermedio',
    statement: 'Según las recomendaciones vigentes del Consejo Europeo de Resucitación (ERC) para Soporte Vital Básico en adultos, la relación compresiones torácicas / ventilaciones de rescate, profundidad y ritmo son:',
    options: [
      '15 compresiones : 2 ventilaciones, profundidad 3-4 cm, ritmo 80-100/min.',
      '30 compresiones : 2 ventilaciones, profundidad de al menos 5 cm (sin superar 6 cm) y frecuencia de 100 a 120 compresiones por minuto.',
      '30 compresiones : 5 ventilaciones, profundidad 7 cm y frecuencia superior a 140/min.',
      '50 compresiones : 2 ventilaciones en el tercio superior del esternón.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El estándar ERC adulto es 30:2 en el centro del tórax (mitad inferior del esternón), deprimiendo entre 5 y 6 cm a un ritmo de 100-120 compresiones/minuto permitiendo la reexpansión completa.',
    explanationDistractors: '15:2 se reserva para RCP pediátrica realizada por reanimadores sanitarios entrenados (tras 5 ventilaciones iniciales de rescate).',
    normativeRef: 'Guías ERC Soporte Vital Básico'
  }
  ,
  {
    id: 'q-t02-01',
    topicId: 2,
    epigraphId: 'T02-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Parte Común',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 55 de la Ley Orgánica 2/2007, de reforma del Estatuto de Autonomía para Andalucía, ¿qué tipo de competencia ostenta la Comunidad Autónoma sobre la «sanidad interior» y sobre los «productos farmacéuticos» respectivamente?',
    options: [
      'Competencia exclusiva en ambas materias.',
      'Competencia compartida sobre la sanidad interior (Art. 55.2) y competencia de ejecución de la legislación estatal sobre productos farmacéuticos (Art. 55.3).',
      'Competencia exclusiva sobre sanidad interior y competencia compartida sobre productos farmacéuticos.',
      'Competencia ejecutiva sobre sanidad interior y competencia exclusiva sobre legislación farmacéutica.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 55.2 atribuye a Andalucía competencia COMPARTIDA en sanidad interior y salud pública; el Art. 55.3 le atribuye la EJECUCIÓN sobre productos farmacéuticos (mientras que la ordenación farmacéutica y organización interna de centros son exclusivas del Art. 55.1).',
    explanationDistractors: 'La legislación sobre productos farmacéuticos es competencia exclusiva del Estado (Art. 149.1.16.ª CE).',
    normativeRef: 'Art. 55 LO 2/2007'
  },
  {
    id: 'q-t02-02',
    topicId: 2,
    epigraphId: 'T02-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Autonomía',
    difficulty: 'intermedio',
    statement: '¿En qué artículo del Estatuto de Autonomía para Andalucía (LO 2/2007) se reconoce expresamente el derecho a declarar la voluntad vital anticipada y a recibir un adecuado tratamiento del dolor y cuidados paliativos integrales?',
    options: [
      'En el artículo 20.',
      'En el artículo 22.3.',
      'En el artículo 43.',
      'En el artículo 55.1.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 20 LO 2/2007 regula específicamente el testamento vital / voluntad vital anticipada, el tratamiento del dolor, los cuidados paliativos integrales y la plena dignidad en el proceso de la muerte.',
    explanationDistractors: 'El Art. 22 regula la protección general de la salud (segunda opinión, libre elección, consejo genético); el Art. 43 es el de la Constitución Española.',
    normativeRef: 'Art. 20 LO 2/2007'
  },
  {
    id: 'q-t03-01',
    topicId: 3,
    epigraphId: 'T03-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley Salud Andalucía',
    difficulty: 'oposicion_sas',
    statement: 'De acuerdo con el artículo 32 de la Ley 2/1998, de 15 de junio, de Salud de Andalucía, el Plan Andaluz de Salud será aprobado por:',
    options: [
      'El Parlamento de Andalucía mediante Ley ordinaria.',
      'El Consejo de Gobierno de la Junta de Andalucía, a propuesta de la Consejería competente en Salud, remitiéndose posteriormente al Parlamento para su conocimiento y estudio.',
      'La Dirección Gerencia del Servicio Andaluz de Salud.',
      'El Consejo Interterritorial del Sistema Nacional de Salud.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Plan Andaluz de Salud lo elabora la Consejería competente en Salud (Art. 31), lo APRUEBA el Consejo de Gobierno (Art. 32.1) y se remite al Parlamento de Andalucía para su conocimiento y estudio (Art. 32.2).',
    explanationDistractors: 'Atribuir la aprobación al Parlamento de Andalucía es la trampa más repetida en los exámenes de Parte Común del SAS.',
    normativeRef: 'Arts. 31 y 32 Ley 2/1998'
  },
  {
    id: 'q-t03-02',
    topicId: 3,
    epigraphId: 'T03-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Según el artículo 56.4 de la Ley 14/1986, General de Sanidad, como regla general el Área de Salud extenderá su acción a una población:',
    options: [
      'No inferior a 50.000 habitantes ni superior a 100.000.',
      'No inferior a 100.000 habitantes ni superior a 150.000.',
      'No inferior a 200.000 habitantes ni superior a 250.000 (con al menos un Área por provincia).',
      'Superior en todo caso a 500.000 habitantes.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El Art. 56.4 LGS fija la horquilla demográfica general entre 200.000 y 250.000 habitantes (salvo territorios insulares y Ceuta/Melilla) garantizando como mínimo un Área por provincia.',
    explanationDistractors: 'Las demás cifras son distractores numéricos clásicos de editoriales.',
    normativeRef: 'Art. 56.4 Ley 14/1986'
  },
  {
    id: 'q-t04-01',
    topicId: 4,
    epigraphId: 'T04-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'oposicion_sas',
    statement: 'Conforme a la Ley 9/2007 (LAJA) y al vigente Decreto 189/2026, de 30 de julio, ¿cuál es la naturaleza jurídica del Servicio Andaluz de Salud (SAS) y cuántas Direcciones Generales dependen de su Dirección Gerencia?',
    options: [
      'Es una Agencia Pública Empresarial con 2 Direcciones Generales.',
      'Es una Agencia Administrativa adscrita a la Consejería competente en sanidad, contando bajo su Dirección Gerencia con 4 Direcciones Generales (Asistencia Sanitaria y Resultados en Salud; Recursos Económicos y Financieros, y Contratación; Personal; y Transformación e Infraestructuras Sanitarias).',
      'Es una Sociedad Mercantil del Sector Público Andaluz con 3 Secretarías Generales.',
      'Es un Consorcio sanitario autónomo independiente de la Junta de Andalucía.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El SAS es una Agencia Administrativa (Art. 65 LAJA) y el Decreto 189/2026 (Arts. 24-28) estructura bajo su Dirección Gerencia exactamente esas 4 Direcciones Generales, sumando la nueva D.G. de Transformación e Infraestructuras Sanitarias.',
    explanationDistractors: 'Confundir Agencia Administrativa con Agencia Pública Empresarial es trampa habitual en OEP de la Junta.',
    normativeRef: 'Decreto 189/2026 (Arts. 24-28) y Art. 65 Ley 9/2007'
  },
  {
    id: 'q-t04-02',
    topicId: 4,
    epigraphId: 'T04-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Decreto 197/2007',
    difficulty: 'avanzado',
    statement: 'Según el artículo 8 del Decreto 197/2007 por el que se regula la Atención Primaria en el SAS, ¿cómo se denomina el centro sanitario ubicado en un municipio de la Zona Básica de Salud que NO dispone de Centro de Salud?',
    options: [
      'Consultorio Auxiliar.',
      'Consultorio Local.',
      'Centro Periférico de Especialidades (CPE).',
      'Hospital Comarcal.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Consultorio Local radica en municipios de la ZBS sin Centro de Salud. El Consultorio Auxiliar se ubica en barrios, pedanías o núcleos menores de un municipio que ya cuenta con Centro de Salud o Consultorio Local.',
    explanationDistractors: 'El CPE pertenece a Atención Especializada, no a Atención Primaria.',
    normativeRef: 'Art. 8 Decreto 197/2007'
  },
  {
    id: 'q-t08-02',
    topicId: 8,
    epigraphId: 'T08-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'oposicion_sas',
    statement: 'Tras la modificación del artículo 9 de la Ley 55/2003 (Estatuto Marco) por el Real Decreto-ley 12/2022, ¿cuál es el plazo máximo de un nombramiento de personal estatutario interino por exceso o acumulación de tareas?',
    options: [
      'Máximo de 12 meses dentro de un período de 24 meses.',
      'Máximo de 9 meses dentro de un período de 18 meses.',
      'Máximo de 6 meses prorrogables hasta 3 años.',
      'Sin límite temporal mientras persista la acumulación asistencial.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 9.1.c vigente de la Ley 55/2003 fija para el exceso o acumulación de tareas un plazo máximo de 9 meses, dentro de un período de 18 meses (suprimiendo el antiguo eventual de 12 en 24 meses).',
    explanationDistractors: 'La opción de 12 meses en 24 corresponde a la redacción antigua derogada en julio de 2022.',
    normativeRef: 'Art. 9.1.c Ley 55/2003 (RDL 12/2022)'
  },
  {
    id: 'q-t08-03',
    topicId: 8,
    epigraphId: 'T08-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Marco',
    difficulty: 'avanzado',
    statement: 'Según el artículo 67 de la Ley 55/2003, para que el personal estatutario fijo pueda solicitar la excedencia voluntaria por interés particular es preciso:',
    options: [
      'Haber prestado servicios efectivos en cualquiera de las Administraciones Públicas durante los 5 años inmediatamente anteriores, siendo la permanencia mínima de 2 años.',
      'Haber prestado servicios efectivos durante 2 años anteriores, con reserva de plaza durante el primer año.',
      'Haber prestado servicios efectivos durante 3 años, sin tiempo mínimo de permanencia.',
      'No exige antigüedad previa, al igual que la excedencia por agrupación familiar.'
    ],
    correctIndex: 0,
    explanationCorrect: 'En el Estatuto Marco (Art. 67.1.a y 67.2), la excedencia voluntaria por interés particular exige 5 años de servicios efectivos inmediatamente anteriores y una permanencia mínima de 2 años (sin reserva de plaza ni cómputo de antigüedad).',
    explanationDistractors: 'La que NO exige los 5 años previos es la excedencia voluntaria por agrupación familiar (Art. 67.1.b).',
    normativeRef: 'Art. 67 Ley 55/2003'
  },
  {
    id: 'q-t16-01',
    topicId: 16,
    epigraphId: 'T16-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Residuos',
    difficulty: 'oposicion_sas',
    statement: 'De acuerdo con el Plan de Gestión de Residuos del Servicio Andaluz de Salud (SAS), ¿en qué envases y colores deben segregarse los residuos sanitarios asimilables a urbanos (Grupo II) y los residuos citostáticos (Grupo IIIB) respectivamente?',
    options: [
      'Grupo II en bolsa negra y Grupo IIIB en contenedor rígido azul.',
      'Grupo II en bolsa marrón y Grupo IIIB (citostáticos) en contenedor rígido rojo rotulado «Citostáticos».',
      'Grupo II en contenedor rígido amarillo y Grupo IIIB en bolsa verde.',
      'Ambos en bolsa marrón de doble galga para posterior autoclave.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El código cromático específico del SAS asigna bolsa MARRÓN al Grupo II (sanitarios no peligrosos), contenedor rígido VERDE y AMARILLO al Grupo IIIA (biosanitarios/cortopunzantes) y contenedor rígido ROJO al Grupo IIIB (citostáticos, destinados a incineración a alta temperatura).',
    explanationDistractors: 'El contenedor azul para citostáticos es propio de otras CC.AA., no del Plan corporativo del SAS.',
    normativeRef: 'Plan de Gestión de Residuos del SAS'
  },
  {
    id: 'q-t16-02',
    topicId: 16,
    epigraphId: 'T16-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: '¿A partir de qué volumen la sangre y los hemoderivados en forma líquida contenidos en un recipiente se clasifican como residuos peligrosos sanitarios del Grupo IIIA, y qué entidad gestiona en exclusiva los residuos radiactivos (Grupo IV)?',
    options: [
      'A partir de > 100 ml por recipiente; los radiactivos los gestiona en exclusiva ENRESA.',
      'A partir de > 1.000 ml por recipiente; los radiactivos los gestiona el Ayuntamiento.',
      'Desde 5 ml en cualquier apósito; los radiactivos se destruyen en el autoclave de la central.',
      'A partir de > 500 ml; los radiactivos van al contenedor rígido rojo.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La sangre y hemoderivados líquidos en recipientes > 100 ml pertenecen al Grupo IIIA. Los residuos radiactivos son competencia exclusiva de ENRESA.',
    explanationDistractors: 'Gasas o apósitos manchados con pequeñas cantidades de sangre de pacientes no infecciosos van al Grupo II (bolsa marrón).',
    normativeRef: 'Plan Gestión Residuos SAS / Decreto 73/2012'
  },
  {
    id: 'q-t17-01',
    topicId: 17,
    epigraphId: 'T17-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Esterilización',
    difficulty: 'oposicion_sas',
    statement: 'En la Central de Esterilización, indique la relación CORRECTA sobre el Test de Bowie-Dick y las esporas de los controles biológicos:',
    options: [
      'El Test de Bowie-Dick es un control biológico con esporas de Bacillus subtilis para estufas Poupinel.',
      'El Test de Bowie-Dick es un control químico específico (Clase 2) realizado a diario en autoclaves de prevacío con la cámara vacía para verificar la extracción de aire; y el control biológico del autoclave de vapor y del peróxido de hidrógeno emplea esporas de Geobacillus stearothermophilus.',
      'El autoclave de vapor utiliza esporas de Bacillus atrophaeus y el óxido de etileno utiliza Geobacillus stearothermophilus.',
      'En el esterilizador de gas plasma de peróxido de hidrógeno es obligatorio empaquetar con celulosa, gasas de algodón y papel.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Bowie-Dick es químico Clase 2 en cámara vacía (caza bolsas de aire residual). Como control biológico: Geobacillus stearothermophilus para Vapor y Peróxido de Hidrógeno, y Bacillus atrophaeus (subtilis) para Óxido de Etileno y Poupinel.',
    explanationDistractors: 'En gas plasma de peróxido de hidrógeno está TERMINANTEMENTE PROHIBIDA la celulosa (papel, algodón, lino).',
    normativeRef: 'UNE-EN ISO 11140 y 11138 / Central Esterilización SAS'
  },
  {
    id: 'q-t17-02',
    topicId: 17,
    epigraphId: 'T17-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Spaulding',
    difficulty: 'intermedio',
    statement: 'Según la clasificación de Spaulding, un colonoscopio flexible o una pala de laringoscopio que entra en contacto con mucosas íntegras se clasifica como material:',
    options: [
      'Crítico, bastando con limpieza con agua y detergente.',
      'Semicrítico, requiriendo como mínimo Desinfección de Alto Nivel (DAN).',
      'No crítico, requiriendo desinfección de bajo nivel.',
      'Fungible no reprocesable.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El contacto con membranas mucosas íntegras o piel no intacta define al material SEMICRÍTICO de Spaulding, cuyo estándar mínimo es la Desinfección de Alto Nivel (DAN).',
    explanationDistractors: 'Crítico es el que penetra en tejido/cavidad estéril o sistema vascular (esterilización obligatoria); No crítico el que solo toca piel intacta (ej. fonendoscopio).',
    normativeRef: 'Clasificación de Spaulding'
  },
  {
    id: 'q-t18-01',
    topicId: 18,
    epigraphId: 'T18-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Muestras',
    difficulty: 'oposicion_sas',
    statement: 'En Urgencias se realiza una punción lumbar por sospecha de meningitis bacteriana aguda obteniéndose tres tubos de Líquido Cefalorraquídeo (LCR). Si existe una breve demora inevitable antes de su procesamiento en Microbiología, ¿cómo debe conservarse el tubo destinado a cultivo bacteriano?',
    options: [
      'Refrigerado en nevera a 4 ºC, igual que una muestra de urocultivo.',
      'Congelado a -20 ºC para preservar las paredes bacterianas.',
      'A temperatura ambiente o en estufa a 35-37 ºC, NUNCA en nevera porque el frío destruye microorganismos lábiles como Neisseria meningitidis.',
      'Sumergido en formol al 10 %.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El LCR para microbiología (igual que los hemocultivos y los exudados para gonococo) jamás debe refrigerarse, pues las bajas temperaturas matan al meningococo y a Haemophilus.',
    explanationDistractors: 'La nevera a 4 ºC sí se usa ante demoras en urocultivo, esputo o coprocultivo, y el formol mataría todas las bacterias impidiendo el cultivo.',
    normativeRef: 'Protocolos Microbiología SEIMC / SAS'
  },
  {
    id: 'q-t18-02',
    topicId: 18,
    epigraphId: 'T18-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Orina',
    difficulty: 'intermedio',
    statement: 'Indique la actuación CORRECTA del TCAE respecto a la recogida de orina de 24 horas y a la bolsa colectora perineal de urocultivo en un lactante:',
    options: [
      'En orina de 24 h se guarda la primera micción del primer día y se desecha la primera de la mañana siguiente; en el lactante la bolsa puede dejarse puesta 6 horas.',
      'En orina de 24 h se desecha la primera micción de la mañana del día 1 y se recogen todas las siguientes incluyendo la primera micción de la mañana del día 2; y en el lactante, si no ha orinado, la bolsa adhesiva se cambia cada 30 minutos.',
      'En paciente con sonda vesical permanente el urocultivo se recoge abriendo el grifo inferior de la bolsa colectora.',
      'Para el urocultivo debe aplicarse abundante povidona yodada dentro del meato antes de orinar.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La primera micción del día 1 pertenece a la noche previa (se desecha) y se cierra el ciclo de 24 h incluyendo la primera micción de la mañana siguiente. En lactantes la bolsa se sustituye cada 30 min si no hay micción.',
    explanationDistractors: 'Nunca se toma urocultivo de la bolsa colectora (se punciona el puerto tras pinzar) ni se usan antisépticos en el lavado previo al urocultivo (dan falsos negativos).',
    normativeRef: 'Manual Procedimientos TCAE SAS'
  },
  {
    id: 'q-t27-02',
    topicId: 27,
    epigraphId: 'T27-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE UPP',
    difficulty: 'oposicion_sas',
    statement: 'Durante el aseo en cama observa en el talón de un paciente inmovilizado una flictena (ampolla) intacta con contenido seroso. Según la clasificación vigente del GNEAUPP y la Guía del SAS, ¿a qué categoría corresponde y qué medida preventiva está PROHIBIDA?',
    options: [
      'Categoría I; está prohibido usar ácidos grasos hiperoxigenados.',
      'Categoría II; están prohibidos los masajes sobre prominencias óseas enrojecidas, el uso de rodetes/flotadores circulares y la aplicación de alcoholes o colonias.',
      'Categoría III; está prohibido realizar cambios posturales cada 2-3 horas.',
      'Categoría IV; se debe colocar un flotador tipo donut bajo el sacro.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Toda flictena o ampolla (intacta o rota) implica afectación dermoepidérmica y se clasifica siempre como Categoría / Estadio II. La Guía UPP del SAS prohíbe expresamente masajes en prominencias rojas, rodetes/flotadores y alcoholes.',
    explanationDistractors: 'La Categoría I exige piel íntegra sin ampolla con eritema que no palidece a la vitropresión.',
    normativeRef: 'Guía Prevención y Tratamiento UPP del SAS / GNEAUPP'
  },
  {
    id: 'q-t27-03',
    topicId: 27,
    epigraphId: 'T27-EP1',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En la Valoración Geriátrica Integral del SSPA, ¿qué evalúan respectivamente el Índice de Barthel, la Escala de Lawton-Brody y la Escala de Zarit?',
    options: [
      'Barthel evalúa deterioro cognitivo, Lawton depresión y Zarit riesgo de caídas.',
      'Barthel evalúa Actividades Básicas de la Vida Diaria (0-100 puntos), Lawton-Brody evalúa Actividades Instrumentales (0-8 puntos) y Zarit evalúa la sobrecarga de la persona cuidadora.',
      'Barthel evalúa riesgo de UPP, Lawton estado nutricional y Zarit continencia urinaria.',
      'Las tres evalúan actividades básicas siendo 0 puntos la independencia total.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Barthel mide 10 ABVD (100 = independiente), Lawton-Brody mide 8 AIVD (teléfono, compras, medicación, dinero: 8 = independiente) y Zarit mide la sobrecarga del cuidador familiar.',
    explanationDistractors: 'El deterioro cognitivo se criba con Pfeiffer (errores) o Lobo (MEC), y la depresión geriátrica con Yesavage.',
    normativeRef: 'PAI Atención Personas Mayores / Cuidadoras SSPA'
  }
  ,
  {
    id: 'q-t05-01',
    topicId: 5,
    epigraphId: 'T05-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Transparencia Andalucía',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 32 de la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía, ¿cuál es el plazo máximo para resolver y notificar al solicitante una petición de acceso a información pública y cuál es el sentido del silencio administrativo?',
    options: [
      '1 mes prorrogable por otro mes, con silencio administrativo estimatorio.',
      '20 días hábiles desde la recepción en el órgano competente (ampliables por otros 20 días hábiles por volumen o complejidad), con silencio desestimatorio.',
      '15 días naturales improrrogables, con silencio positivo.',
      '3 meses desde el registro electrónico, con silencio negativo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Ley 1/2014 de Andalucía acorta el plazo estatal de un mes fijándolo en 20 días hábiles (ampliables por otros 20 días hábiles) y establece expresamente el carácter desestimatorio del silencio (Art. 32).',
    explanationDistractors: '1 mes corresponde a la Ley estatal 19/2013, trampa habitual en exámenes autonómicos andaluces.',
    normativeRef: 'Art. 32 Ley 1/2014 Andalucía'
  },
  {
    id: 'q-t05-02',
    topicId: 5,
    epigraphId: 'T05-EP1',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Conforme a la Ley Orgánica 3/2018 (LOPDGDD) y al RGPD, indique la afirmación CORRECTA sobre la edad del consentimiento de datos de menores, el deber de confidencialidad y la notificación de brechas:',
    options: [
      'El menor consiente sus datos desde los 12 años y el secreto profesional dura 5 años tras cesar.',
      'El tratamiento de datos personales de un menor puede fundarse en su consentimiento cuando sea mayor de 14 años (Art. 7 LOPDGDD); el deber de confidencialidad se mantiene perpetuamente tras finalizar la relación laboral (Art. 5); y las brechas de seguridad se notifican a la autoridad en un máximo de 72 horas.',
      'El menor requiere 18 años para consentir datos personales y las brechas se notifican en 30 días.',
      'Los hospitales públicos del SAS están exentos de designar Delegado de Protección de Datos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En España la edad para consentir tratamiento de datos personales es >14 años (Art. 7 LOPDGDD), el secreto es perpetuo (Art. 5 LOPDGDD), las brechas se notifican en <=72 h (Art. 33 RGPD) y el DPD es obligatorio en centros con historias clínicas (salvo ejercicio individual).',
    explanationDistractors: 'Los 16 años corresponden a la mayoría de edad sanitaria clínica de la Ley 41/2002.',
    normativeRef: 'Arts. 5, 7 y 34 LO 3/2018 y Art. 33 RGPD'
  },
  {
    id: 'q-t06-01',
    topicId: 6,
    epigraphId: 'T06-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 31/1995 PRL',
    difficulty: 'oposicion_sas',
    statement: 'De acuerdo con los artículos 35 y 38 de la Ley 31/1995 de Prevención de Riesgos Laborales, un centro hospitalario del SAS que cuente con 2.400 trabajadores dispondrá de:',
    options: [
      '5 Delegados de Prevención y un Comité de Seguridad y Salud de 10 miembros que se reúne semestralmente.',
      '6 Delegados de Prevención y un Comité de Seguridad y Salud paritario integrado por 12 miembros con voto (6 Delegados + 6 representantes de la Administración), que se reunirá trimestralmente.',
      '8 Delegados de Prevención y un Comité de 8 miembros.',
      '4 Delegados de Prevención, siendo potestativo el Comité hasta los 3.000 trabajadores.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En el tramo de 2.001 a 3.000 trabajadores corresponden 6 Delegados de Prevención (Art. 35.2). El Comité de Seguridad y Salud es obligatorio desde >=50 trabajadores, paritario (6 + 6 = 12 miembros) y de reunión trimestral (Art. 38).',
    explanationDistractors: '5 delegados es de 1.001 a 2.000; 7 de 3.001 a 4.000; y 8 de 4.001 en adelante.',
    normativeRef: 'Arts. 35.2 y 38 Ley 31/1995'
  },
  {
    id: 'q-t06-02',
    topicId: 6,
    epigraphId: 'T06-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Orden 11/03/2004',
    difficulty: 'avanzado',
    statement: 'Según la Orden de 11 de marzo de 2004 por la que se crean las Unidades de Prevención en los centros asistenciales del SAS, ¿qué nivel de Unidad de Prevención integra directamente las cuatro disciplinas preventivas completas (incluida Higiene Industrial y Medicina del Trabajo) y de quién depende orgánicamente?',
    options: [
      'Las Unidades de Nivel 1, dependiendo de la Dirección de Enfermería.',
      'Las Unidades de Nivel 3, dependiendo directamente de la Dirección Gerencia del centro asistencial.',
      'Las Unidades de Nivel 2, dependiendo de la Inspección de Trabajo.',
      'El SAS carece de Servicio de Prevención propio y contrata mutuas externas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En la Orden de 11/03/2004 del SAS, las UPRL de Nivel 3 son las de máxima dotación (integran Seguridad, Higiene Industrial, Ergonomía/Psicosociología y Medicina del Trabajo) y todas las UPRL dependen orgánicamente de la Dirección Gerencia de su centro.',
    explanationDistractors: 'Muchos opositores marcan Nivel 1 por intuición; en esta Orden del SAS el Nivel 3 es el más completo.',
    normativeRef: 'Orden de 11 de marzo de 2004 (BOJA n.º 58)'
  },
  {
    id: 'q-t07-01',
    topicId: 7,
    epigraphId: 'T07-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Igualdad Ley 12/2007',
    difficulty: 'oposicion_sas',
    statement: 'Según la Ley 12/2007 para la promoción de la igualdad de género en Andalucía (modificada por Ley 9/2018), se entiende por «representación equilibrada» aquella situación que garantice la presencia de mujeres y hombres de forma que:',
    options: [
      'Exista obligatoriamente un 50 % exacto de cada sexo en todos los órganos impares.',
      'En el conjunto a que se refiera cada sexo ni supere el 60 % ni sea menos del 40 %.',
      'Las mujeres representen al menos el 30 % de los puestos directivos.',
      'Ningún sexo supere el 70 % ni sea inferior al 30 %.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Los artículos 3.3 y 11 de la Ley 12/2007 definen la representación equilibrada mediante la regla 60 % / 40 % (ningún sexo puede superar el 60 % ni ser inferior al 40 %).',
    explanationDistractors: 'No exige paridad matemática 50/50 imposible en órganos de número impar.',
    normativeRef: 'Arts. 3.3 y 11 Ley 12/2007 Andalucía'
  },
  {
    id: 'q-t07-02',
    topicId: 7,
    epigraphId: 'T07-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Violencia Género Ley 13/2007',
    difficulty: 'avanzado',
    statement: 'Tras la reforma operada por la Ley 7/2018 en la Ley 13/2007 de medidas de prevención y protección integral contra la violencia de género en Andalucía, señale la afirmación CORRECTA:',
    options: [
      'Solo reconoce como violencia de género la agresión física ejercida por el cónyuge actual con convivencia.',
      'Incluye la violencia física, psicológica, económica, sexual y vicaria, abarcando manifestaciones de violencia machista (como agresiones sexuales, trata o mutilación genital femenina) aunque NO exista relación de pareja previa, y reconoce como víctimas directas a las hijas e hijos menores.',
      'En el protocolo sanitario del SAS debe entrevistarse siempre a la mujer en presencia de su pareja para contrastar versiones.',
      'Ante una agresión sexual aguda reciente en Urgencias, el TCAE debe duchar inmediatamente a la víctima antes de que llegue el médico forense.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La Ley 7/2018 amplió la Ley 13/2007 andaluza al marco del Convenio de Estambul (con o sin relación afectiva previa, violencia económica y vicaria, e hijos menores como víctimas directas).',
    explanationDistractors: 'La entrevista sanitaria se hace SIEMPRE A SOLAS y en agresión sexual aguda nunca se lava a la víctima antes de la toma forense de muestras (ropa en bolsa de papel).',
    normativeRef: 'Arts. 1 bis y 3 Ley 13/2007 (mod. Ley 7/2018)'
  },
  {
    id: 'q-t09-01b',
    topicId: 9,
    epigraphId: 'T09-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 41/2002',
    difficulty: 'oposicion_sas',
    statement: 'Según la Ley 41/2002 básica reguladora de la autonomía del paciente, ¿quién es el titular del derecho a la información asistencial y durante cuánto tiempo como mínimo deben conservar los centros sanitarios la documentación de la historia clínica?',
    options: [
      'El titular es la familia directa; conservación mínima de 10 años desde la apertura.',
      'El titular es el paciente; conservación mínima de 5 años contados desde la fecha del alta de cada proceso asistencial.',
      'El titular es el médico responsable; conservación perpetua de todos los documentos.',
      'El titular es el paciente solo a partir de los 18 años; conservación de 2 años.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 5.1 establece que el titular del derecho a la información es EL PACIENTE, y el Art. 17.1 fija la obligación mínima de conservación de la historia clínica en 5 años desde la fecha del alta de cada proceso asistencial.',
    explanationDistractors: 'La mayoría de edad sanitaria general en la Ley 41/2002 es a los 16 años (Art. 9.4).',
    normativeRef: 'Arts. 5.1 y 17.1 Ley 41/2002'
  },
  {
    id: 'q-t09-02',
    topicId: 9,
    epigraphId: 'T09-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Voluntad Vital Ley 5/2003',
    difficulty: 'oposicion_sas',
    statement: 'Un paciente adulto en situación crítica irreversible e incapaz de expresarse tiene inscrita válidamente en el Registro de Andalucía (accesible en Diraya) su Declaración de Voluntad Vital Anticipada rechazando medidas de soporte vital invasivo, pero sus hijos presentes solicitan que se le intube. Conforme al artículo 7 de la Ley 5/2003 de Andalucía:',
    options: [
      'Prevalece la decisión de los hijos al estar presentes físicamente en el hospital.',
      'Prevalece la declaración de Voluntad Vital Anticipada del paciente sobre la opinión y las indicaciones que puedan realizar los familiares, allegados o representantes (siempre que no sea contraria al ordenamiento jurídico ni a la lex artis).',
      'La declaración carece de validez si no acuden en ese momento tres testigos privados a ratificarla.',
      'Debe decidir por sorteo la Junta de Enfermería del hospital.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 7 de la Ley 5/2003 consagra la prevalencia absoluta de la Voluntad Vital Anticipada válidamente inscrita sobre la opinión de familiares, allegados, representantes o profesionales, dentro de la ley y la buena práctica clínica (lex artis).',
    explanationDistractors: 'En Andalucía la inscripción se realiza ante personal habilitado del Registro VVA (sin sistema de 3 testigos).',
    normativeRef: 'Art. 7 Ley 5/2003 Andalucía'
  },
  {
    id: 'q-t10-01',
    topicId: 10,
    epigraphId: 'T10-EP2',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: '¿Cuáles son las cinco dimensiones de la seguridad de la información establecidas en el Esquema Nacional de Seguridad (Real Decreto 311/2022) y qué aplicación corporativa gestiona la logística, almacén y compras en el SAS?',
    options: [
      'Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad (DAICT); y el sistema logístico del SAS es SIGLO.',
      'Velocidad, Gratuidad, Publicidad, Copia y Red; y el sistema logístico es GERHONTE.',
      'Solo existen tres dimensiones (Confidencialidad, Integridad y Disponibilidad); y el sistema logístico es ClicSalud+.',
      'Autenticidad, Wi-Fi, Antivirus, Nube y Backup; y el sistema logístico es VEC.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El ENS (RD 311/2022) evalúa 5 dimensiones (DAICT: Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad). En el SAS: SIGLO es logística/compras, GERHONTE es RRHH/turnos, DIRAYA es historia clínica y VEC es oposiciones/méritos.',
    explanationDistractors: 'GERHONTE gestiona recursos humanos y turnos, no pedidos de almacén.',
    normativeRef: 'RD 311/2022 ENS / Sistemas TIC SAS'
  },
  {
    id: 'q-t10-02',
    topicId: 10,
    epigraphId: 'T10-EP3',
    type: 'caso_clinico',
    origin: 'didactico_propio',
    difficulty: 'oposicion_sas',
    statement: 'De acuerdo con el Código de Conducta en el uso de las TIC para profesionales del Servicio Andaluz de Salud, señale cuál de las siguientes actuaciones es CORRECTA:',
    options: [
      'Enviar una fotografía de una úlcera con la etiqueta de identificación del paciente por el grupo personal de WhatsApp del turno para consultar su evolución.',
      'Dejar abierta tu sesión personal de Diraya para que un compañero registre constantes mientras sales a desayunar.',
      'Bloquear siempre la sesión del equipo al ausentarse del puesto, no compartir jamás las credenciales personales DMSAS y destruir los listados impresos con datos clínicos en contenedores confidenciales/destructora.',
      'Conectar memorias USB particulares sin cifrar para copiar informes hospitalarios.'
    ],
    correctIndex: 2,
    explanationCorrect: 'Las credenciales corporativas son personales e intransferibles (sujetas a auditoría de trazabilidad), es obligatorio el bloqueo de pantalla al ausentarse y está prohibido usar mensajería no corporativa (WhatsApp) o USB personales para datos de pacientes.',
    explanationDistractors: 'Compartir sesión o difundir datos de salud por WhatsApp vulnera el Código TIC, el RGPD y el Estatuto Marco.',
    normativeRef: 'Código de Conducta TIC SSPA / SAS'
  },
  {
    id: 'q-t19-01',
    topicId: 19,
    epigraphId: 'T19-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Higiene Paciente',
    difficulty: 'oposicion_sas',
    statement: 'Al realizar el baño completo en cama a un paciente encamado, señale la afirmación CORRECTA sobre el orden y la técnica:',
    options: [
      'Se empieza por la región genital y se termina por la cara y los ojos usando abundante jabón.',
      'Se comienza por los ojos (del ángulo interno al externo solo con agua o suero fisiológico, sin jabón, y una gasa distinta por ojo) y cara, siguiendo de arriba abajo y dejando SIEMPRE en último lugar la región genital y perianal (cambiando antes el agua y limpiando de pubis hacia el ano).',
      'La espalda y las nalgas se lavan siempre después de la región perianal con la misma esponja.',
      'En el paciente inconsciente la higiene bucal se realiza en decúbito supino puro sin almohada echando colutorio a chorro.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El orden secuencial es: 1.º Ojos (interno->externo sin jabón)/cara/cuello, 2.º Brazos/manos, 3.º Tórax/mamas, 4.º Abdomen, 5.º Piernas/pies, 6.º Espalda/nalgas y 7.º Región genital/anal en último lugar de delante hacia atrás cambiando el agua.',
    explanationDistractors: 'En el inconsciente la higiene bucal exige cabeza LATERALIZADA y torunda bien escurrida en pinza de Kocher para evitar broncoaspiración.',
    normativeRef: 'Manual Procedimientos Enfermería y TCAE SAS'
  },
  {
    id: 'q-t19-02',
    topicId: 19,
    epigraphId: 'T19-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Camas',
    difficulty: 'intermedio',
    statement: '¿Qué cama hospitalaria especial mantiene al paciente suspendido mediante chorros de aire caliente filtrado siendo de elección en grandes quemados, y qué característica distingue la preparación de una cama quirúrgica?',
    options: [
      'Cama de Judet; la cama quirúrgica lleva doble almohada alta.',
      'Cama de Levitación (tipo Clinitron®); y la cama quirúrgica o de anestesia se prepara SIN almohada y abierta lateralmente en abanico, triángulo o fuelle.',
      'Cama Libro; la cama quirúrgica permanece cerrada con colcha.',
      'Camilla de tijera; la cama quirúrgica lleva arco de tracción esquelética.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La cama de Levitación (Clinitron) usa chorros de aire caliente/microesferas para grandes quemados (la Electrocircular gira 180º y la de Judet es traumatológica). La cama quirúrgica no lleva almohada para prevenir broncoaspiración si el paciente vomita.',
    explanationDistractors: 'Judet lleva marco y triángulo de Balkan para fracturas.',
    normativeRef: 'Manual Cuidados Básicos SAS'
  },
  {
    id: 'q-t20-01',
    topicId: 20,
    epigraphId: 'T20-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Sondaje Vesical',
    difficulty: 'oposicion_sas',
    statement: 'Respecto a los tipos de sondas vesicales y los cuidados del TCAE en el paciente con sondaje permanente (Proyecto ITU-Zero), indique la opción CORRECTA:',
    options: [
      'El balón de la sonda de Foley debe inflarse con 10 ml de suero fisiológico al 0,9 % y la bolsa puede apoyarse en el suelo.',
      'El balón de la sonda de Foley se infla con agua destilada estéril (nunca suero fisiológico porque cristaliza), manteniendo siempre el circuito cerrado y la bolsa por debajo del nivel de la vejiga sin tocar el suelo; y en hipertrofia prostática se emplea la sonda de punta acodada de Tiemann.',
      'La sonda de Nelaton tiene tres vías y balón de autorretención permanente.',
      'Para movilizar al paciente a una camilla alta se debe desconectar la sonda de la bolsa colectora.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El balón Foley se infla solo con agua destilada estéril; el circuito cerrado nunca se desconecta y la bolsa va siempre bajo la vejiga (pinzando momentáneamente si debe elevarse en un traslado). Tiemann es la sonda acodada prostática.',
    explanationDistractors: 'Nelaton es recta de 1 sola luz SIN balón para sondaje evacuador temporal.',
    normativeRef: 'Protocolo ITU-Zero / Procedimientos SAS'
  },
  {
    id: 'q-t20-02',
    topicId: 20,
    epigraphId: 'T20-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'Caso Práctico SAS Balance Hídrico',
    difficulty: 'oposicion_sas',
    statement: 'Calcule el Balance Hídrico de 24 horas de un paciente ingresado con los siguientes registros: ingesta oral de agua y zumos = 1.100 ml; sueroterapia IV = 1.000 ml; agua endógena metabólica = 300 ml; diuresis = 1.350 ml; deposición normal = 150 ml; drenaje Redón = 100 ml; pérdidas insensibles (piel y pulmón) = 800 ml.',
    options: [
      'Balance positivo de +600 ml.',
      'Balance neutro/equilibrado de 0 ml (Entradas 2.400 ml - Salidas 2.400 ml).',
      'Balance negativo de -600 ml.',
      'Balance positivo de +1.600 ml.'
    ],
    correctIndex: 1,
    explanationCorrect: 'ENTRADAS = 1.100 (oral) + 1.000 (sueros) + 300 (agua endógena) = 2.400 ml. SALIDAS = 1.350 (diuresis) + 150 (heces) + 100 (Redón) + 800 (pérdidas insensibles) = 2.400 ml. Balance = 2.400 - 2.400 = 0 ml (equilibrado).',
    explanationDistractors: 'Si hubieras metido los 300 ml de agua endógena en salidas en vez de en entradas te habría salido erróneamente -600 ml (la trampa clásica del tribunal).',
    normativeRef: 'Manual Balance Hidrosalino SAS'
  },
  {
    id: 'q-t21-01',
    topicId: 21,
    epigraphId: 'T21-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Sondas Digestivas',
    difficulty: 'oposicion_sas',
    statement: 'Identifique correctamente la sonda digestiva de tres luces provista de dos balones (uno gástrico y otro esofágico) indicada para comprimir varices esofágicas sangrantes, así como la pauta correcta en Nutrición Enteral continua:',
    options: [
      'Sonda de Levin; administrar el batido directamente frío de la nevera a 4 ºC con el paciente en decúbito supino plano.',
      'Sonda de Sengstaken-Blakemore; y en Nutrición Enteral mantener el cabecero a 30º-45º, administrar la fórmula a temperatura ambiente y pausar siempre la bomba antes de tumbar la cama para el aseo.',
      'Sonda de Salem; usar jeringas a presión y pajitas en pacientes con disfagia.',
      'Sonda de Pezzer; infundir la nutrición enteral por una vía venosa subclavia.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Sengstaken-Blakemore tiene 3 luces y 2 balones para varices esofágicas (Levin tiene 1 luz y Salem 2 luces). En NE es obligatorio Fowler 30-45º, fórmula a temperatura ambiente y pausar la infusión antes de bajar el cabecero.',
    explanationDistractors: 'Pezzer es una sonda vesical suprapúbica, no digestiva.',
    normativeRef: 'Protocolos Nutrición Enteral SAS'
  },
  {
    id: 'q-t21-02',
    topicId: 21,
    epigraphId: 'T21-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Señale cuáles son las cuatro vitaminas LIPOSOLUBLES y qué enfermedades carenciales producen respectivamente el déficit de Vitamina C, de Vitamina B3 (Niacina) y de Vitamina D en niños:',
    options: [
      'Liposolubles: B1, B6, B12 y C; déficits: beriberi, escorbuto y anemia.',
      'Liposolubles: A, D, E y K; el déficit de Vitamina C produce escorbuto, el de B3 produce pelagra (las 3 D) y el de Vitamina D en niños produce raquitismo.',
      'Liposolubles: A, C, D y ácido fólico; el déficit de Vitamina C produce ceguera nocturna.',
      'Todas las vitaminas aportan 9 kcal por gramo al ser lipídicas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Las vitaminas liposolubles son A, D, E y K (regla KEDA, 0 kcal). Vitamina C -> escorbuto; B3 -> pelagra; D -> raquitismo infantil / osteomalacia en adulto; A -> ceguera nocturna; B1 -> beriberi; B12 -> anemia perniciosa.',
    explanationDistractors: 'Las vitaminas son nutrientes reguladores acalóricos (0 kcal/g).',
    normativeRef: 'Nutrición y Dietética TCAE'
  },
  {
    id: 'q-t22-02',
    topicId: 22,
    epigraphId: 'T22-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Posiciones Quirúrgicas',
    difficulty: 'oposicion_sas',
    statement: 'Relacione correctamente la posición anatómica/quirúrgica con su sinónimo e indicación clínica:',
    options: [
      'Posición de Morestin (o Antitrendelenburg: plano inclinado con cabeza más alta que los pies, indicada en hernia de hiato o hipertensión intracraneal) y Posición de Kraske (o en «Navaja Sevillana»: prono con caderas elevadas, indicada en cirugía proctológica/hemorroides).',
      'Posición de Morestin (cabeza más baja que los pies para lipotimias) y Posición de Roser (arrodillado para exploración rectal).',
      'Posición de Litotomía (cabeza colgando fuera de la cama para lavar el pelo) y Genupectoral (partos).',
      'Posición de Trendelenburg (sentado a 90º para comer con disfagia).'
    ],
    correctIndex: 0,
    explanationCorrect: 'Morestin es sinónimo de Antitrendelenburg (cabeza más alta que pies). Kraske o Jackknife es la posición en Navaja Sevillana para cirugía anorrectal/proctológica. Roser/Proetz es cabeza colgando (lavado cabello/intubación) y Genupectoral es la mahometana.',
    explanationDistractors: 'Cabeza más baja que pies es Trendelenburg.',
    normativeRef: 'Manual Procedimientos Quirúrgicos y Posturales SAS'
  },
  {
    id: 'q-t22-03',
    topicId: 22,
    epigraphId: 'T22-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Movilización y Caídas',
    difficulty: 'oposicion_sas',
    statement: 'Un paciente presenta debilidad/lesión en su pierna DERECHA y va a iniciar la deambulación asistida con un bastón y subir un tramo de escaleras. ¿En qué mano debe sujetar el bastón, qué pierna sube primero el escalón y qué puntuación indica alto riesgo en la Escala de caídas de J.H. Downton?',
    options: [
      'Bastón en la mano derecha (lado lesionado); sube primero la pierna derecha lesionada; Downton <= 1 punto.',
      'Bastón en la mano IZQUIERDA (lado sano, a la altura del trocánter mayor); al subir escaleras sube primero la pierna IZQUIERDA SANA (y al bajar, baja primero el bastón con la pierna lesionada); y en la Escala de Downton una puntuación >= 3 indica alto riesgo de caídas.',
      'Bastón en cualquiera de las dos manos a la altura de la axila.',
      'El bastón solo se usa para bajar escaleras, nunca en llano.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El bastón (y la silla de ruedas en transferencias) se coloca siempre en el LADO SANO (izquierdo en este caso) a nivel del trocánter mayor. En escaleras: «la sana sube al cielo y la mala baja al infierno». En Downton >= 3 puntos es alto riesgo.',
    explanationDistractors: 'Llevar el bastón en el mismo lado lesionado desestabiliza la pelvis y aumenta la carga articular.',
    normativeRef: 'Estrategia Seguridad Paciente SSPA (Prevención Caídas) / Rehabilitación SAS'
  }
  ,
  {
    id: 'q-t11-01',
    topicId: 11,
    epigraphId: 'T11-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Diraya y BDU',
    difficulty: 'oposicion_sas',
    statement: 'Dentro de la arquitectura del sistema Diraya del Servicio Andaluz de Salud, ¿qué módulo gestiona centralizadamente el control de accesos, perfiles y permisos de los profesionales operadores, y cuál es la estructura exacta del NUHSA?',
    options: [
      'El módulo MPA; el NUHSA consta de 8 cifras numéricas.',
      'El módulo MACO (Módulo de Acceso Centralizado de Operadores); y el NUHSA consta de 12 caracteres formados por las letras «AN» seguidas de 10 dígitos numéricos.',
      'El módulo Receta XXI; el NUHSA coincide con el número del DNI.',
      'El módulo PDI; el NUHSA cambia cada vez que el paciente cambia de provincia andaluza.'
    ],
    correctIndex: 1,
    explanationCorrect: 'MACO administra usuarios profesionales, roles y permisos; BDU custodia la filiación y el NUHSA vitalicio (12 caracteres: prefijo AN + 10 números); y Azahar es la Estación de Cuidados.',
    explanationDistractors: 'MPA es el módulo de pruebas analíticas y PDI el de imagen diagnóstica.',
    normativeRef: 'Arquitectura Funcional Diraya SAS'
  },
  {
    id: 'q-t11-02',
    topicId: 11,
    epigraphId: 'T11-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Estación Cuidados',
    difficulty: 'intermedio',
    statement: '¿Cómo se denomina en Diraya el módulo específico de Estación de Cuidados donde Enfermería gestiona planes NANDA-NIC-NOC y el TCAE registra constantes vitales, ingestas/diuresis y cuidados básicos?',
    options: [
      'Azahar.',
      'GERHONTE.',
      'SIGLO.',
      'Surcos.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Azahar / Estación de Cuidados es el entorno clínico de enfermería y cuidados auxiliares integrado en Diraya.',
    explanationDistractors: 'GERHONTE gestiona RRHH/turnos y SIGLO gestiona logística y compras.',
    normativeRef: 'Manual Estación de Cuidados Diraya SAS'
  },
  {
    id: 'q-t12-01',
    topicId: 12,
    epigraphId: 'T12-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Seguridad del Paciente',
    difficulty: 'oposicion_sas',
    statement: 'Según la Estrategia para la Seguridad del Paciente del SSPA, indique la afirmación CORRECTA sobre la identificación inequívoca, la técnica SBAR y los eventos adversos:',
    options: [
      'El número de habitación y cama es el identificador principal más fiable en pacientes encamados.',
      'Nunca debe identificarse a un paciente por su número de cama/habitación (se exigen al menos 2 identificadores en pulsera como nombre/apellidos, fecha nacimiento o NUHSA); SBAR/IDEAS estructura la comunicación en transferencias; y se denomina Evento Adverso al incidente que SÍ produce daño al paciente.',
      'El sistema de notificación de incidentes del SAS tiene finalidad disciplinaria punitiva.',
      'En caso de sobrecarga asistencial el TCAE está habilitado para canalizar vías venosas periféricas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Identificar por número de cama está prohibido; Evento Adverso implica daño real derivado de la asistencia (si no llega al paciente es cuasiincidente); y SBAR/IDEAS estandariza cambios de turno.',
    explanationDistractors: 'La notificación de incidentes es voluntaria, confidencial y NO punitiva, y la vía venosa está excluida de las funciones del TCAE.',
    normativeRef: 'Estrategia para la Seguridad del Paciente del SSPA'
  },
  {
    id: 'q-t12-02',
    topicId: 12,
    epigraphId: 'T12-EP2',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: '¿Cuáles son las cuatro áreas estratégicas en las que se estructura el Plan de Humanización del Sistema Sanitario Público de Andalucía?',
    options: [
      'Organizativa, Estructural, Asistencial y Relacional.',
      'Financiera, Quirúrgica, Farmacéutica y Policial.',
      'Primaria, Secundaria, Terciaria y Cuaternaria.',
      'Provincial, Comarcal, Municipal y Rural.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Plan de Humanización del SSPA despliega sus líneas de acción en cuatro áreas transversales: Organizativa, Estructural, Asistencial y Relacional (O-E-A-R).',
    explanationDistractors: 'Incluye también el cuidado emocional del propio profesional dentro del área relacional.',
    normativeRef: 'Plan de Humanización del SSPA'
  },
  {
    id: 'q-t13-01',
    topicId: 13,
    epigraphId: 'T13-EP2',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Riesgo Biológico',
    difficulty: 'oposicion_sas',
    statement: 'Al recoger material tras una técnica invasiva sufre un pinchazo accidental en el dedo con una aguja hueca. ¿En qué grupo de agentes biológicos del RD 664/1997 se encuadran VHB, VHC y VIH, cuál tiene mayor tasa de transmisión en no vacunados y cuál es la actuación inmediata CORRECTA?',
    options: [
      'Pertenecen al Grupo 4; el VIH es el más contagioso (30 %); debe sumergir el dedo en lejía pura y exprimir con fuerza.',
      'Pertenecen al Grupo 3; el VHB es el de mayor riesgo en no vacunados (~30 %, frente a ~3 % VHC y ~0,3 % VIH); debe dejar fluir la sangre bajo agua corriente sin estrujar ni usar lejía, lavar con agua y jabón, aplicar antiséptico, registrar CATI y acudir de inmediato (<72 h, ideal <2-4 h) a Preventiva/UPRL.',
      'Pertenecen al Grupo 1; basta con ponerse otro par de guantes sin comunicarlo.',
      'Pertenecen al Grupo 2; debe succionar la herida inmediatamente con la boca.'
    ],
    correctIndex: 1,
    explanationCorrect: 'VHB, VHC, VIH y Tuberculosis son Grupo 3 del RD 664/1997 (el Grupo 4 es Ébola/Lassa). Rige la regla 30 % (VHB) - 3 % (VHC) - 0,3 % (VIH) y está prohibido usar lejía/cáusticos sobre la herida.',
    explanationDistractors: 'Exprimir violentamente o aplicar lejía lesiona los tejidos facilitando el paso viral.',
    normativeRef: 'RD 664/1997 y Protocolo Accidente Biológico SAS'
  },
  {
    id: 'q-t13-02',
    topicId: 13,
    epigraphId: 'T13-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Según la Guía Técnica del INSST sobre el RD 487/1997 de manipulación manual de cargas y la escala de Burnout de Maslach, señale la opción CORRECTA:',
    options: [
      'El peso máximo recomendado general es 25 kg (15 kg para mayor protección en mujeres, jóvenes o mayores, y 5 kg en posición sentada); y las 3 dimensiones del Burnout son agotamiento emocional, despersonalización y baja realización personal.',
      'En posición sentada pueden levantarse hasta 25 kg sin riesgo.',
      'Solo existe riesgo dorsolumbar a partir de cargas superiores a 20 kg.',
      'Las citostáticos se preparan sobre una mesa abierta con ventilador común.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Existe riesgo potencial desde >3 kg; los topes ideales son 25 kg general, 15 kg protección reforzada (95 % población), 5 kg sentado y 40 kg entrenados. Maslach define el burnout por cansancio emocional, despersonalización y baja realización personal.',
    explanationDistractors: 'Los citostáticos se preparan en Cabina de Seguridad Biológica Clase II tipo B.',
    normativeRef: 'RD 487/1997 INSST / Maslach MBI'
  },
  {
    id: 'q-t14-01',
    topicId: 14,
    epigraphId: 'T14-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Bioética y Biobancos',
    difficulty: 'oposicion_sas',
    statement: 'Según la jerarquización bioética de Diego Gracia y la normativa del Biobanco del SSPA (Decreto 1/2013), indique la afirmación CORRECTA:',
    options: [
      'La ética de mínimos (Nivel 1 prioritario) está integrada por la Autonomía y la Beneficencia, y los informes de los Comités de Ética Asistencial son vinculantes y sancionadores.',
      'La ética de mínimos (Nivel 1 público exigible por ley) la integran la No Maleficencia y la Justicia (formando Autonomía y Beneficencia el Nivel 2 o ética de máximos); los informes del Comité de Ética Asistencial son consultivos NO vinculantes; y el Biobanco del SSPA carece de ánimo de lucro con nodo coordinador en Granada.',
      'El Biobanco del SSPA vende muestras biológicas con margen comercial y el donante no puede revocar su consentimiento.',
      'El secreto profesional desaparece legalmente en el instante en que fallece el paciente.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Diego Gracia sitúa No Maleficencia y Justicia en el Nivel 1 (ética de mínimos) y Autonomía y Beneficencia en el Nivel 2 (ética de máximos). Los CEA no vinculan ni sancionan, y el Biobanco del SSPA es gratuito sin ánimo de lucro.',
    explanationDistractors: 'El secreto profesional se mantiene incluso tras el fallecimiento del paciente.',
    normativeRef: 'Decreto 8/2020 y Decreto 1/2013 Andalucía'
  },
  {
    id: 'q-t14-02',
    topicId: 14,
    epigraphId: 'T14-EP2',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: '¿Qué principio bioético se vulnera directamente cuando un profesional sanitario competente toma decisiones clínicas imponiendo lo que él cree mejor para un paciente adulto capaz sin informarle ni contar con su consentimiento («paternalismo»)?',
    options: [
      'El principio de Autonomía.',
      'El principio de Gratuidad.',
      'El principio de Trazabilidad informática.',
      'El principio de Asepsia quirúrgica.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El paternalismo médico clásico actúa buscando la beneficencia pero anulando el principio de Autonomía (capacidad de autogobierno del paciente informado materializada en el Consentimiento Informado).',
    explanationDistractors: 'Los 4 principios de Beauchamp y Childress son No maleficencia, Justicia, Autonomía y Beneficencia.',
    normativeRef: 'Estrategia de Bioética del SSPA'
  },
  {
    id: 'q-t23-02',
    topicId: 23,
    epigraphId: 'T23-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Quemados Wallace',
    difficulty: 'oposicion_sas',
    statement: 'Ingresa en Urgencias un paciente adulto con quemaduras térmicas que afectan a TODA la cara anterior del tronco (pecho y abdomen), TODO el miembro inferior izquierdo (anterior y posterior) y TODO el miembro superior izquierdo (anterior y posterior). En las zonas más oscuras presenta escaras acartonadas totalmente INDOLORAS al pinchazo. Según la Regla de los 9 de Wallace y la profundidad:',
    options: [
      'Presenta un 27 % de superficie corporal quemada y las zonas indoloras son de 1.er grado.',
      'Presenta un 45 % de superficie corporal quemada (18 % tronco anterior + 18 % miembro inferior completo + 9 % miembro superior completo) y las zonas de escara indolora corresponden a quemaduras de 3.er grado (subdérmicas).',
      'Presenta un 36 % de superficie quemada y las zonas indoloras son de 2.º grado superficial.',
      'Presenta un 63 % de superficie quemada.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En Wallace adulto: Tronco anterior completo = 18 % + Miembro inferior izquierdo completo = 18 % + Miembro superior izquierdo completo = 9 % -> Total = 45 %. La ausencia de dolor (anestesia) en escara seca caracteriza al 3.er grado por destrucción de terminaciones nerviosas.',
    explanationDistractors: 'El 2.º grado presenta flictenas/ampollas y es muy doloroso; el 1.er grado presenta eritema doloroso sin ampollas.',
    normativeRef: 'Protocolo Atención al Quemado / Regla de Wallace'
  },
  {
    id: 'q-t23-03',
    topicId: 23,
    epigraphId: 'T23-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Urgencias y Glasgow',
    difficulty: 'oposicion_sas',
    statement: 'Indique la opción CORRECTA respecto a la Escala de Coma de Glasgow, la OVACE en lactantes (<1 año) y la diferencia entre hemoptisis y hematemesis:',
    options: [
      'La puntuación mínima de Glasgow es 0 puntos; en el lactante atragantado se aplica Heimlich abdominal; y la hemoptisis es sangre vomitada en posos de café.',
      'La escala de Glasgow puntúa de 3 (mínimo) a 15 puntos (Ocular 4, Verbal 5, Motora 6; <=8 coma grave); en OVACE grave del lactante consciente se alternan 5 golpes interescapulares y 5 compresiones TORÁCICAS (prohibido Heimlich abdominal); y la hemoptisis es sangre roja brillante y espumosa expulsada con la tos.',
      'En una otorragia tras traumatismo craneal severo se debe taponar a presión el conducto auditivo.',
      'Si un adulto atragantado tose con fuerza se le deben dar golpes secos en la espalda inmediatamente.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Glasgow oscila siempre entre 3 y 15 puntos. En <1 año Heimlich abdominal está prohibido por riesgo de lesión hepática (se dan compresiones torácicas). Hemoptisis = tos/respiratoria/espumosa; Hematemesis = vómito/digestiva/posos de café.',
    explanationDistractors: 'La otorragia post-TCE nunca se tapona (sospecha fractura base de cráneo) y en tos eficaz solo se anima a toser.',
    normativeRef: 'Guías ERC y Urgencias SAS'
  },
  {
    id: 'q-t24-01',
    topicId: 24,
    epigraphId: 'T24-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Oxigenoterapia',
    difficulty: 'oposicion_sas',
    statement: 'En oxigenoterapia hospitalaria, ¿qué dispositivo constituye un sistema de ALTO FLUJO que garantiza una FiO2 fija, exacta e independiente del patrón respiratorio del paciente (siendo de elección en EPOC retenedor de CO2), y qué mide el manómetro frente al caudalímetro?',
    options: [
      'Las gafas nasales son de alto flujo; el manómetro mide litros por minuto.',
      'La mascarilla con bolsa reservorio es el único sistema de alto flujo; el humidificador se rellena con suero fisiológico.',
      'La mascarilla tipo Venturi es un sistema de ALTO FLUJO; el manómetro mide la presión interna de la bala de oxígeno (bar o kg/cm²) y el caudalímetro/flujómetro regula el flujo suministrado en Litros/minuto.',
      'La mascarilla simple utilizada a 2 L/min es de alto flujo.'
    ],
    correctIndex: 2,
    explanationCorrect: 'La mascarilla Venturi (efecto Bernoulli) suministra alto flujo total con FiO2 fija exacta (24-50 %). La mascarilla con reservorio, aunque da alta concentración (80-95 %), es técnicamente un sistema de BAJO flujo. El humidificador lleva agua destilada estéril.',
    explanationDistractors: 'La mascarilla simple nunca debe usarse a <5 L/min por riesgo de reinhalación de CO2.',
    normativeRef: 'Manual Oxigenoterapia SAS'
  },
  {
    id: 'q-t24-02',
    topicId: 24,
    epigraphId: 'T24-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Cadena de Frío Andavac',
    difficulty: 'intermedio',
    statement: 'Según el Programa de Vacunaciones de Andalucía (Andavac / SAS), ¿en qué rango de temperatura debe mantenerse la cadena de frío de las vacunas en el frigorífico del centro y cómo se rectifica el conducto auditivo para instilar gotas óticas en un niño menor de 3 años?',
    options: [
      'Vacunas entre +2 ºC y +8 ºC (óptima +5 ºC, en bandejas centrales y nunca en la puerta); y para gotas óticas en niños <3 años se tracciona el pabellón auricular hacia ABAJO y hacia ATRÁS (en adultos hacia arriba y atrás).',
      'Vacunas a -18 ºC en el congelador incluidas DTPa y Hepatitis B; oreja siempre hacia delante.',
      'Vacunas entre +10 ºC y +18 ºC colocadas en los estantes de la puerta para acceso rápido.',
      'Vacunas entre 0 ºC y +15 ºC junto a las muestras de orina y comida del personal.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La cadena de frío exige +2 ºC a +8 ºC (ideal +5 ºC) en estantes centrales sin tocar paredes ni usar la puerta. En <3 años el CAE se alinea tirando del pabellón abajo y atrás (en adultos arriba y atrás).',
    explanationDistractors: 'Las vacunas adyuvadas como VHB o tétanos se inactivan irreversiblemente si se congelan.',
    normativeRef: 'Manual Cadena de Frío Andavac SAS'
  },
  {
    id: 'q-t25-01',
    topicId: 25,
    epigraphId: 'T25-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Drenajes Quirúrgicos',
    difficulty: 'oposicion_sas',
    statement: 'Diferencie correctamente entre drenajes quirúrgicos PASIVOS y ACTIVOS, identificando la ubicación del tubo en «T» de Kehr:',
    options: [
      'El drenaje de Redón y el Jackson-Pratt son pasivos por capilaridad; el Penrose es aspirativo de alto vacío.',
      'El Penrose (capilaridad) y el tubo en «T» de Kehr (insertado en el conducto colédoco/vías biliares, drenando por gravedad) son drenajes PASIVOS; mientras que el Redón (frasco rígido con fuelle) y el Jackson-Pratt (pera flexible) son drenajes ACTIVOS por aspiración/vacío.',
      'El sistema torácico Pleur-evac debe colgarse siempre por encima del hombro del paciente y pinzarse cada vez que camine por el pasillo.',
      'El rasurado preoperatorio debe hacerse la noche anterior con cuchilla manual de afeitar.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Penrose, Tejadillo y Kehr (biliar en T) son pasivos sin succión; Redón, Jackson-Pratt y Hemovac son activos aspirativos. El Pleur-evac va siempre vertical por debajo del tórax sin pinzar en traslados.',
    explanationDistractors: 'El rasurado prequirúrgico, si es imprescindible, se realiza justo antes con maquinilla eléctrica, nunca con cuchilla manual.',
    normativeRef: 'Manual Cuidados Perioperatorios y Drenajes SAS'
  },
  {
    id: 'q-t25-02',
    topicId: 25,
    epigraphId: 'T25-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Instrumental y Constantes',
    difficulty: 'intermedio',
    statement: 'Indique la relación CORRECTA sobre el instrumental quirúrgico y los colores clásicos de registro en la gráfica hospitalaria de constantes vitales:',
    options: [
      'Las pinzas de Kocher son de hemostasia CON dientes (Pean SIN dientes), Farabeuf es un separador manual (Gosset autoestático); y en la gráfica: Negro = Respiración, Azul = Temperatura, Rojo = Pulso y Verde = Tensión Arterial.',
      'Las pinzas de Pean tienen dientes de ratón, Farabeuf es un portaagujas; y el pulso se registra en verde tomándolo con el dedo pulgar.',
      'Las tijeras de Metzenbaum sirven para cortar escayolas y las pinzas de Backhaus son separadores torácicos.',
      'La fiebre se define a partir de 37,1 ºC axilar.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Kocher (hemostasia con dientes) vs Pean (sin dientes); Farabeuf (separador manual) vs Gosset/Finochietto (autoestáticos); Backhaus/Jones (cangrejos de campo). Gráfica: Negro-Respiración, Azul-T.ª, Rojo-Pulso (jamás con pulgar), Verde-TA.',
    explanationDistractors: '37,1-37,9 ºC es febrícula; fiebre es >= 38 ºC.',
    normativeRef: 'Manual Quirófano y Procedimientos Enfermería SAS'
  },
  {
    id: 'q-t26-01',
    topicId: 26,
    epigraphId: 'T26-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Salud Mental Decreto 77/2008',
    difficulty: 'oposicion_sas',
    statement: 'Conforme al Decreto 77/2008 de ordenación de los servicios de Salud Mental en el ámbito del SAS, ¿cuál es el dispositivo básico de primer nivel especializado con el que se coordina Atención Primaria, y qué entidad pública gestiona en Andalucía viviendas supervisadas, casas hogar y apoyo al empleo?',
    options: [
      'La Comunidad Terapéutica (CTSM); y los pisos los gestiona ENRESA.',
      'La Unidad de Salud Mental Comunitaria (USMC); y los recursos residenciales/ocupacionales sociales los gestiona FAISEM.',
      'El manicomio provincial; gestionado por el Ayuntamiento.',
      'La Unidad de Hospitalización (UHSM) ubicada fuera de los hospitales generales.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La USMC es la puerta de entrada especializada y eje coordinador de los otros 5 dispositivos clínicos del Decreto 77/2008 (UHSM integrada en Hospital General, USMIJ, URSM, HDSM y CTSM). FAISEM gestiona el soporte residencial y laboral.',
    explanationDistractors: 'Los antiguos hospitales psiquiátricos aislados fueron suprimidos por la reforma psiquiátrica integrando las UHSM en Hospitales Generales.',
    normativeRef: 'Decreto 77/2008, de 4 de marzo (SAS)'
  },
  {
    id: 'q-t26-02',
    topicId: 26,
    epigraphId: 'T26-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Contención Mecánica',
    difficulty: 'oposicion_sas',
    statement: 'Tras fracasar la desescalada verbal y el tratamiento farmacológico ante una agitación psicomotriz con riesgo inminente grave, el facultativo prescribe excepcionalmente una contención mecánica parcial en cama. ¿Cómo debe ejecutarse de forma segura según el protocolo del SAS?',
    options: [
      'Entre 2 personas usando sábanas anudadas solo en las muñecas sin cinturón abdominal y dejando la cama totalmente plana.',
      'Con un equipo coordinado (idealmente 5 profesionales, 1 en la cabeza dirigiendo y hablando al paciente y 1 por extremidad), usando correas homologadas fijando cinturón abdominal más dos extremidades EN DIAGONAL (brazo de un lado y pierna contralateral), cabecero elevado ~30º y vigilancia cada 15-30 minutos.',
      'Sujetando únicamente el cinturón abdominal dejando libres las cuatro extremidades y revisando al paciente cada 8 horas.',
      'Sujetando el brazo derecho y la pierna derecha dejando libre todo el hemicuerpo izquierdo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La sujeción parcial segura de 3 puntos exige cintura + diagonal contralateral con dispositivo homologado, cabecero a 30º (antiaspiración) y controles frecuentes cada 15-30 min para retirarla en cuanto ceda el riesgo.',
    explanationDistractors: 'Sujetar solo cintura o un solo lado permite giros peligrosos con riesgo de caída y asfixia.',
    normativeRef: 'Protocolo Contención Mecánica Humanizada SAS'
  },
  {
    id: 'q-t28-01',
    topicId: 28,
    epigraphId: 'T28-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Recién Nacido y Apgar',
    difficulty: 'oposicion_sas',
    statement: 'En la atención al recién nacido sano y al parto, señale la afirmación CORRECTA sobre el cordón umbilical, el Test de Apgar y la tercera fase del parto:',
    options: [
      'El cordón umbilical normal tiene 2 venas y 1 arteria, y debe curarse diariamente con povidona yodada.',
      'La tercera fase del parto o Alumbramiento es la expulsión de la placenta y membranas; el Test de Apgar evalúa al minuto 1 y 5 cinco parámetros (Color, FC, Reflejos, Tono y Respiración; 7-10 normal); y el cordón umbilical posee 2 ARTERIAS y 1 VENA, recomendándose su cura limpia y seca con agua y jabón (prohibido el yodo).',
      'El recién nacido debe ponerse a dormir boca abajo (decúbito prono) para prevenir la muerte súbita.',
      'El Test de Apgar incluye la toma de tensión arterial y temperatura rectal.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Alumbramiento = expulsión placentaria; cordón = 2 arterias y 1 vena (AVA) con cura seca sin yodo (el yodo altera el tiroides y la prueba del talón); Apgar 7-10 es normal; y para prevenir muerte súbita debe dormir BOCA ARRIBA (supino).',
    explanationDistractors: 'El nacimiento del bebé es la 2.ª fase (expulsivo), no el alumbramiento.',
    normativeRef: 'PAI Embarazo, Parto y Puerperio SSPA'
  },
  {
    id: 'q-t28-02',
    topicId: 28,
    epigraphId: 'T28-EP3',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Compare la composición del calostro (primeros 3-5 días postparto) con la leche materna madura e indique cuándo y dónde se realiza la punción de la prueba del talón en Andalucía:',
    options: [
      'El calostro tiene mucha más grasa y lactosa y menos proteínas que la leche madura; la punción se hace en el centro del calcáneo al nacer.',
      'El calostro es más rico en proteínas, minerales, vitaminas liposolubles e inmunoglobulinas (IgA secretora) y tiene menos grasa y lactosa que la leche madura; y la prueba del talón se extrae en las caras LATERALES de la planta del talón entre las 36-48 y las 72 horas de vida.',
      'La OMS recomienda dar agua azucarada entre tomas durante los primeros 6 meses.',
      'Los loquios evolucionan en el orden: blancos (alba) -> serosos -> rojos (rubra).'
    ],
    correctIndex: 1,
    explanationCorrect: 'El calostro es hiperproteico y riquísimo en IgA secretora protectora. El cribado endocrino-metabólico andaluz se extrae en las caras laterales del talón a las 48-72 h de vida.',
    explanationDistractors: 'Los loquios siguen el orden Rubra (rojos) -> Serosa -> Alba (blancos), y la lactancia materna es exclusiva a demanda 6 meses sin agua añadida.',
    normativeRef: 'Programa Cribado Neonatal y Guía Lactancia SSPA'
  },
  {
    id: 'q-t29-01',
    topicId: 29,
    epigraphId: 'T29-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Cuidados Paliativos',
    difficulty: 'oposicion_sas',
    statement: 'En la atención al paciente en situación terminal según el Plan Andaluz de Cuidados Paliativos, la Escalera de la OMS y el modelo de Elisabeth Kübler-Ross, señale la opción CORRECTA:',
    options: [
      'Cuando se pierde la vía oral, la vía alternativa de elección en cuidados paliativos es la VÍA SUBCUTÁNEA; en la Escalera Analgésica de la OMS NUNCA debe combinarse un opioide débil (2.º escalón, ej. tramadol) con un opioide potente (3.er escalón, ej. morfina); y las 5 fases de Kübler-Ross son Negación, Ira, Negociación, Depresión y Aceptación.',
      'En agonía con boca seca (xerostomía) se debe forzar sueroterapia intravenosa rápida a 3 litros diarios.',
      'El orden de Kübler-Ross comienza por Aceptación y termina en Negación.',
      'La morfina tiene un techo analgésico muy bajo y produce diarrea constante.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La vía subcutánea es de elección en paliativos; opioides de 2.º y 3.er escalón no se asocian entre sí (la morfina no tiene techo analgésico y su efecto secundario constante es el estreñimiento); y Kübler-Ross sigue el orden N-I-N-D-A.',
    explanationDistractors: 'La xerostomía en agonía se alivia con cuidados locales húmedos frecuentes de la boca, no con sobrecarga de sueros IV (que empeoran los estertores).',
    normativeRef: 'Plan Andaluz de Cuidados Paliativos / Ley 2/2010'
  },
  {
    id: 'q-t29-02',
    topicId: 29,
    epigraphId: 'T29-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Post-Mortem',
    difficulty: 'intermedio',
    statement: 'Relacione correctamente los fenómenos cadavéricos (Algor, Livor y Rigor mortis) y señale la actuación obligatoria del TCAE en los cuidados post-mortem:',
    options: [
      'Algor mortis es la rigidez, Livor mortis el enfriamiento y Rigor mortis las manchas declives; el TCAE inicia el amortajamiento en cuanto deja de ver respirar al paciente sin avisar al médico.',
      'Algor mortis es el enfriamiento cadavérico, Livor mortis son las livideces violáceas en zonas declives por gravedad y Rigor mortis es la rigidez muscular (inicia a las 2-4 h); el amortajamiento solo se realiza TRAS el certificado médico de éxitus, con doble identificación (cuerpo y exterior del sudario) y SIN retirar catéteres, sondas ni tubos si se trata de un caso judicial/autopsia forense.',
      'En muertes judiciales sujetas a autopsia forense es obligatorio arrancar inmediatamente el tubo endotraqueal y todas las vías venosas.',
      'El rigor mortis aparece al instante cero y desaparece a los 15 minutos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Algor = frío; Livor = livideces declives gravitatorias; Rigor = rigidez (2-4 h inicio mandibular, pico 12-24 h). Nunca se amortaja sin certificación médica previa y en casos judiciales se mantienen todos los dispositivos in situ.',
    explanationDistractors: 'Colocar la dentadura postiza y cerrar ojos/mandíbula debe hacerse antes de que se instaure el rigor mortis.',
    normativeRef: 'Protocolo Cuidados Post-Mortem SAS'
  }
  ,
  {
    id: 'q-extra-01',
    topicId: 1,
    epigraphId: 'T01-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Constitución',
    difficulty: 'intermedio',
    statement: 'Según el artículo 17.2 de la Constitución Española, la detención preventiva no podrá durar más del tiempo estrictamente necesario para la realización de las averiguaciones tendentes al esclarecimiento de los hechos y, en todo caso, en el plazo máximo de:',
    options: [
      '24 horas el detenido deberá ser puesto en libertad o a disposición de la autoridad judicial.',
      '48 horas improrrogables en cualquier circunstancia.',
      '72 horas, el detenido deberá ser puesto en libertad o a disposición de la autoridad judicial.',
      '5 días hábiles.'
    ],
    correctIndex: 2,
    explanationCorrect: 'El Art. 17.2 CE fija el límite máximo general de la detención preventiva policial en 72 horas.',
    explanationDistractors: '24 horas es el plazo para comunicar al juez un internamiento involuntario urgente por salud mental o salud pública, no el límite constitucional del Art. 17.2.',
    normativeRef: 'Art. 17.2 CE 1978'
  },
  {
    id: 'q-extra-02',
    topicId: 2,
    epigraphId: 'T02-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Andalucía',
    difficulty: 'basico',
    statement: 'Según el artículo 4 de la Ley Orgánica 2/2007 (Estatuto de Autonomía para Andalucía), la capital de Andalucía y la sede del Tribunal Superior de Justicia de Andalucía (TSJA) radican respectivamente en:',
    options: [
      'Sevilla (capital) y Sevilla (sede del TSJA).',
      'Sevilla (capital, sede del Parlamento, Presidencia y Consejo de Gobierno) y Granada (sede del TSJA).',
      'Málaga (capital económica) y Granada (sede del Parlamento).',
      'Córdoba y Sevilla.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 4 LO 2/2007 establece Sevilla como capital de Andalucía y Granada como sede del TSJA (sin perjuicio de salas ubicadas en otras ciudades).',
    explanationDistractors: 'Atribuir la sede del TSJA a Sevilla es un distractor clásico en exámenes de la Junta de Andalucía.',
    normativeRef: 'Art. 4 LO 2/2007'
  },
  {
    id: 'q-extra-03',
    topicId: 3,
    epigraphId: 'T03-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Ley 2/1998',
    difficulty: 'intermedio',
    statement: 'De acuerdo con el artículo 8 de la Ley 2/1998, de Salud de Andalucía, ¿cuál de los siguientes se configura legalmente como un DEBER individual de los ciudadanos respecto a los servicios sanitarios?',
    options: [
      'Disponer de una segunda opinión facultativa sobre su proceso.',
      'Firmar, en caso de negarse a las actuaciones sanitarias, el documento pertinente en el que quedará expresado con claridad que ha quedado suficientemente informado y rechaza el tratamiento sugerido.',
      'Acceder a su historia de salud única.',
      'La libre elección de médico de familia y pediatra.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Rechazar el tratamiento es un derecho, pero firmar el documento pertinente dejando constancia tras ser informado está recogido expresamente como un DEBER del ciudadano en el Art. 8.6 de la Ley 2/1998.',
    explanationDistractors: 'Las otras tres opciones son derechos del Art. 6 de la Ley 2/1998 y del Art. 22 del Estatuto.',
    normativeRef: 'Art. 8.6 Ley 2/1998'
  },
  {
    id: 'q-extra-04',
    topicId: 8,
    epigraphId: 'T08-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estatuto Marco',
    difficulty: 'oposicion_sas',
    statement: 'Según los artículos 50 y 51 de la Ley 55/2003 (Estatuto Marco), ¿cuál es la pausa mínima cuando una jornada continuada excede de 6 horas y cuál es el descanso diario ininterrumpido mínimo entre el fin de una jornada y el comienzo de la siguiente?',
    options: [
      'Pausa no inferior a 15 minutos; descanso mínimo entre jornadas de 12 horas.',
      'Pausa de 45 minutos; descanso entre jornadas de 8 horas.',
      'Pausa de 10 minutos si supera 8 horas; descanso entre jornadas de 24 horas.',
      'No existe pausa regulada en el Estatuto Marco.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 50 fija una pausa >= 15 minutos en jornadas continuadas > 6 horas, y el Art. 51 establece un descanso diario mínimo ininterrumpido de 12 horas entre jornadas.',
    explanationDistractors: 'El descanso semanal medio es de 24 h más las 12 h diarias (= 36 horas ininterrumpidas, Art. 52).',
    normativeRef: 'Arts. 50 y 51 Ley 55/2003'
  },
  {
    id: 'q-extra-05',
    topicId: 8,
    epigraphId: 'T08-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Conforme al artículo 68 de la Ley 55/2003 del Estatuto Marco, la situación administrativa de suspensión firme de funciones determinará la pérdida del puesto de trabajo (destino) cuando exceda de:',
    options: [
      '3 meses.',
      '6 meses.',
      '1 año.',
      '2 años.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 68.2 Ley 55/2003 establece que la suspensión firme determinará la pérdida del puesto de trabajo cuando exceda de seis meses.',
    explanationDistractors: 'No pierde la condición de personal estatutario fijo (que requiere separación del servicio), pero sí pierde la reserva de su puesto concreto.',
    normativeRef: 'Art. 68.2 Ley 55/2003'
  },
  {
    id: 'q-extra-06',
    topicId: 17,
    epigraphId: 'T17-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Limpieza Instrumental',
    difficulty: 'intermedio',
    statement: 'Al iniciar la limpieza manual en la zona sucia de pinzas quirúrgicas manchadas con sangre fresca, ¿a qué temperatura debe estar el agua del primer lavado enzimático y por qué?',
    options: [
      'Agua hirviendo a 95 ºC para fijar y esterilizar instantáneamente la sangre.',
      'Agua fría o tibia (< 35-40 ºC), porque el agua muy caliente coagula las proteínas de la sangre adhiriéndolas fuertemente al acero inoxidable.',
      'En seco frotando con estropajo metálico de acero y vaselina.',
      'Sumergidas directamente en hipoclorito puro sin detergente durante 4 horas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El agua a > 45 ºC desnaturaliza y coagula la albúmina y proteínas hemáticas fijándolas a las cremalleras del instrumental. Los estropajos metálicos y la lejía concentrada corroen el acero quirúrgico.',
    explanationDistractors: 'La termodesinfección a 90-93 ºC en lavadora automática solo ocurre DESPUÉS de una fase inicial de prelavado con agua fría.',
    normativeRef: 'Estándares Central de Esterilización SNS / SAS'
  },
  {
    id: 'q-extra-07',
    topicId: 17,
    epigraphId: 'T17-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'En relación con los antisépticos de uso clínico en el SAS, señale la opción CORRECTA:',
    options: [
      'El alcohol etílico de 96º es mucho más eficaz como bactericida sobre piel intacta que el alcohol de 70º.',
      'La clorhexidina presenta inicio rápido y gran efecto residual (~6 horas), pero es ototóxica si penetra en oído medio y si cae sobre ropa hospitalaria NO debe lavarse con lejía porque produce manchas marrones indelebles.',
      'La povidona yodada es el antiséptico de elección para curar diariamente el cordón umbilical del recién nacido.',
      'Los botes de antiséptico deben rellenarse unos con otros cada semana para ahorrar envases.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La clorhexidina reacciona químicamente con el hipoclorito (lejía) formando manchas marrones permanentes y es ototóxica en oído medio. El alcohol de 70º es mejor bactericida que el de 96º.',
    explanationDistractors: 'La povidona yodada está contraindicada en neonatos y el reenvasado/rellenado de botes de antiséptico está prohibido por contaminación bacteriana.',
    normativeRef: 'Guía Antisépticos Seguridad Paciente SSPA'
  },
  {
    id: 'q-extra-08',
    topicId: 18,
    epigraphId: 'T18-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Parasitología',
    difficulty: 'intermedio',
    statement: '¿Para el diagnóstico microbiológico de qué parásito intestinal está indicado específicamente el «Test de Graham» y cómo se toma la muestra?',
    options: [
      'Para Taenia solium, recogiendo orina de 24 horas con ácido clorhídrico.',
      'Para Enterobius vermicularis (oxiuros), aplicando cinta adhesiva transparente en los pliegues perianales a primera hora de la mañana al despertar, antes de lavarse o defecar, y pegándola en un portaobjetos.',
      'Para Giardia lamblia mediante punción lumbar.',
      'Para Helicobacter pylori mediante esputo inducido.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La hembra de Enterobius vermicularis deposita los huevos de noche en los márgenes perianales; la cinta de celofán transparente matutina antes del aseo los captura para visualización microscópica.',
    explanationDistractors: 'Suele repetirse durante 3 mañanas consecutivas.',
    normativeRef: 'Procedimientos Microbiología SEIMC / SAS'
  },
  {
    id: 'q-extra-09',
    topicId: 19,
    epigraphId: 'T19-EP1',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En semiología dermatológica básica para la observación de la piel por el TCAE, diferencie correctamente entre Mácula, Pápula, Vesícula y Pústula:',
    options: [
      'La mácula es una ampolla gigante con pus y la pústula es una mancha plana.',
      'La mácula es un cambio de coloración plano sin relieve (<1 cm); la pápula es una elevación sólida circunscrita (<1 cm); la vesícula es una elevación con líquido seroso claro (<0,5 cm); y la pústula contiene exudado purulento (pus).',
      'Tanto la erosión superficial como la mácula dejan siempre cicatriz queloide profunda.',
      'Los corpúsculos de Krause detectan el calor intenso y los de Ruffini el frío.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Mácula (plana sin relieve), Pápula (sólida <1 cm), Vesícula (líquido seroso <0,5 cm; >0,5 cm es ampolla/flictena) y Pústula (pus).',
    explanationDistractors: 'Krause detecta frío y Ruffini calor; las erosiones epidérmicas curan sin cicatriz (la úlcera dérmica sí deja cicatriz).',
    normativeRef: 'Semiología Cutánea TCAE'
  },
  {
    id: 'q-extra-10',
    topicId: 20,
    epigraphId: 'T20-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Digestivo y Ostomías',
    difficulty: 'oposicion_sas',
    statement: 'Señale la relación CORRECTA sobre las alteraciones macroscópicas de las heces y el cuidado de las ostomías digestivas:',
    options: [
      'Las melenas son heces blancas por obstrucción biliar y la acolia son heces negras por hemorragia alta.',
      'Las melenas son heces negras, alquitranadas y fétidas propias de hemorragia digestiva alta (la acolia son heces blancas por falta de bilis); y la ileostomía produce un efluente líquido continuo rico en enzimas muy irritante para la piel periestomal (requiriendo bolsa abierta vaciable).',
      'Un estoma sano debe presentar un color negro seco y frío al tacto.',
      'El disco adhesivo de una ostomía debe despegarse de un tirón brusco de abajo hacia arriba.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Melenas = sangre digerida HDA; Rectorragia = sangre roja fresca HDB; Acolia = heces blancas sin pigmento biliar. El efluente de la ileostomía es muy corrosivo enzimáticamente.',
    explanationDistractors: 'Un estoma negro indica necrosis isquémica urgente (sano es rojo/rosado brillante húmedo); se despega suavemente de arriba abajo y se pega de abajo arriba.',
    normativeRef: 'Guía Ostomías PiCuida SSPA'
  },
  {
    id: 'q-extra-11',
    topicId: 25,
    epigraphId: 'T25-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Constantes Vitales',
    difficulty: 'intermedio',
    statement: '¿Cómo se denomina el patrón respiratorio profundo, rápido y suspirante («hambre de aire») característico de la cetoacidosis diabética/acidosis metabólica, y qué precaución es obligatoria al tomar el pulso radial?',
    options: [
      'Respiración de Kussmaul; y nunca debe palparse con el dedo pulgar del profesional porque posee latido propio.',
      'Respiración de Biot; y debe tomarse siempre apretando únicamente con el dedo pulgar.',
      'Eupnea; y la frecuencia normal en reposo de un adulto sano es de 35 a 50 rpm.',
      'Apnea del sueño; y el centro termorregulador humano se encuentra en el cerebelo.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La respiración acidótica profunda es la de Kussmaul (Cheyne-Stokes presenta ciclos crecientes-decrecientes con pausas de apnea). El pulso radial se palpa con dedos índice y medio/anular, nunca con el pulgar.',
    explanationDistractors: 'La eupnea en adulto es 12-20 rpm y el centro termorregulador reside en el hipotálamo.',
    normativeRef: 'Manual Constantes Vitales SAS'
  },
  {
    id: 'q-extra-12',
    topicId: 26,
    epigraphId: 'T26-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En psicopatología asistencial, ¿qué diferencia exactamente una «alucinación» de una «ilusión»?',
    options: [
      'No existe ninguna diferencia: ambas son trastornos motores.',
      'La alucinación es una percepción sensorial SIN objeto o estímulo externo real (ej. oír voces en sala vacía), mientras que la ilusión es la percepción deformada o distorsionada de un objeto real que SÍ está presente.',
      'La alucinación tiene objeto real presente y la ilusión carece de objeto.',
      'Ambas consisten en pérdida completa de memoria retrógrada.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Alucinación = percepción sin objeto; Ilusión = deformación perceptiva de un estímulo real existente; Idea delirante = trastorno del contenido del pensamiento irreductible a la lógica.',
    explanationDistractors: 'Distinción clásica en preguntas de Salud Mental TCAE.',
    normativeRef: 'Semiología Salud Mental TCAE SAS'
  }
];


export const SEED_QUESTIONS: QuestionItem[] = [
  ...BASE_SEED_QUESTIONS,
  ...EXTRA_QUESTIONS_PART1,
  ...EXTRA_QUESTIONS_PART2,
  ...EXTRA_QUESTIONS_PART3,
  ...EXTRA_QUESTIONS_PART4,
];
