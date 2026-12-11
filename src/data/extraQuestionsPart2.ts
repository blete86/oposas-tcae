import { QuestionItem } from '../types/domain';

export const EXTRA_QUESTIONS_PART2: QuestionItem[] = [
  // TEMA 15 (IRAS, Lavado de Manos, Aislamientos y EPIs)
  {
    id: 'q-mb2-t15-01',
    topicId: 15,
    epigraphId: 'T15-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE IRAS',
    difficulty: 'intermedio',
    statement: 'Como criterio operativo general, se considera Infección Relacionada con la Asistencia Sanitaria (IRAS o nosocomial) aquella que no estaba presente ni en incubación al ingreso y se manifiesta a partir de:',
    options: [
      'Las primeras 2 horas de estancia en urgencias.',
      'Las 48 horas posteriores al ingreso hospitalario (o hasta 30 días tras cirugía sin implante, ampliable en presencia de prótesis/implante).',
      'Los 6 meses posteriores a una consulta telefónica.',
      'Solo si el paciente ingresa en UCI.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El umbral clínico general de definición de infección adquirida en el hospital es a partir de las 48 horas del ingreso (y 30 días en infección de localización quirúrgica superficial, o 90 días/1 año con implante).',
    explanationDistractors: 'Las que debutan en las primeras 24 horas suelen corresponder a infecciones comunitarias que ya venían en periodo de incubación.',
    normativeRef: 'Criterios CDC / Estudio EPINE'
  },
  {
    id: 'q-mb2-t15-02',
    topicId: 15,
    epigraphId: 'T15-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Higiene Manos OMS',
    difficulty: 'oposicion_sas',
    statement: 'Según las Directrices de la OMS sobre Higiene de las Manos en la Atención Sanitaria, ¿cuál es la duración recomendada de todo el procedimiento de fricción con preparado de base alcohólica frente al lavado con agua y jabón?',
    options: [
      'Fricción hidroalcohólica: 5 segundos; lavado con agua y jabón: 15 segundos.',
      'Fricción hidroalcohólica: 20 a 30 segundos; lavado con agua y jabón: 40 a 60 segundos.',
      'Fricción hidroalcohólica: 3 minutos; lavado con agua y jabón: 10 minutos.',
      'Ambos procedimientos duran exactamente 120 segundos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La OMS fija 20-30 segundos para la fricción con solución hidroalcohólica (hasta secado completo) y 40-60 segundos para el lavado higiénico con agua y jabón.',
    explanationDistractors: 'De 2 a 5 minutos corresponde a la antisepsia/lavado quirúrgico de manos y antebrazos.',
    normativeRef: 'Directrices OMS Higiene de Manos'
  },
  {
    id: 'q-mb2-t15-03',
    topicId: 15,
    epigraphId: 'T15-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Aislamiento Protector',
    difficulty: 'oposicion_sas',
    statement: 'Un paciente con neutropenia severa post-trasplante de progenitores hematopoyéticos o un gran quemado extenso requiere «Aislamiento Protector o Inverso». ¿Qué característica técnica debe cumplir la climatización de su habitación?',
    options: [
      'Presión de aire NEGATIVA respecto al pasillo para que el aire exterior entre hacia la cama.',
      'Presión de aire POSITIVA con filtros HEPA y puerta cerrada, para impedir que entren microorganismos del pasillo hacia el paciente inmunodeprimido.',
      'Ventanas abiertas de par en par con plantas naturales frescas en la mesilla.',
      'Compartir habitación con pacientes con gripe estacional.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El aislamiento protector/inverso usa presión POSITIVA + filtros HEPA para proteger al huésped inmunocomprometido (y prohíbe plantas/flores naturales y alimentos crudos por riesgo de Aspergillus y bacterias).',
    explanationDistractors: 'La presión NEGATIVA es propia del aislamiento aéreo infeccioso (tuberculosis, sarampión, varicela).',
    normativeRef: 'Protocolos Aislamiento Hospitalario SAS'
  },
  {
    id: 'q-mb2-t15-04',
    topicId: 15,
    epigraphId: 'T15-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Aislamientos',
    difficulty: 'intermedio',
    statement: '¿Qué tipo de aislamiento basado en la transmisión requiere un paciente ingresado con Meningitis meningocócica (Neisseria meningitidis) o Gripe, durante las primeras 24 horas de antibioterapia eficaz en el primer caso?',
    options: [
      'Aislamiento por Gotas (gotas de Flügge > 5 micras, uso de mascarilla quirúrgica al trabajar a menos de 1-2 metros).',
      'Aislamiento Protector inverso con presión positiva.',
      'Únicamente lavado quirúrgico de 5 minutos sin mascarilla.',
      'Ninguna medida más allá de abrir la ventana.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Meningitis meningocócica, gripe, tosferina, parotiditis y rubéola se transmiten por gotas grandes (>5 micras, radio corto 1-2 m) -> Aislamiento por Gotas con mascarilla quirúrgica.',
    explanationDistractors: 'Tuberculosis, varicela y sarampión son de transmisión aérea (núcleos de Wells <=5 micras -> FFP2 y presión negativa).',
    normativeRef: 'Guía CDC / Vigilancia Epidemiológica SAS'
  },
  {
    id: 'q-mb2-t15-05',
    topicId: 15,
    epigraphId: 'T15-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Retirada EPI',
    difficulty: 'oposicion_sas',
    statement: 'En la secuencia estándar de RETIRADA (Doffing) de un Equipo de Protección Individual completo tras atender a un paciente en aislamiento, ¿qué elemento se retira en PRIMER lugar y cuál en ÚLTIMO lugar?',
    options: [
      '1.º Mascarilla FFP2 y en último lugar los guantes.',
      '1.º Guantes (por ser el elemento más contaminado) y en ÚLTIMO lugar la mascarilla o respirador FFP2 (fuera de la habitación y sujetando solo por las gomas traseras), realizando higiene final de manos.',
      '1.º Gafas por el cristal frontal y en último lugar la bata sacudiéndola.',
      'Da igual el orden si luego se lavan los guantes con jabón.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Al retirar el EPI se va de lo más contaminado a lo más limpio: 1.º Guantes, 2.º Protección ocular (por patillas), 3.º Bata (enrollada hacia dentro) y 4.º Mascarilla/FFP2 al final fuera del box + higiene de manos.',
    explanationDistractors: 'Quitarse la mascarilla primero con los guantes sucios puestos inocularía patógenos directamente en nariz y boca.',
    normativeRef: 'Protocolo EPIs Ministerio de Sanidad / SSPA'
  },
  {
    id: 'q-mb2-t15-06',
    topicId: 15,
    epigraphId: 'T15-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Cuando un objeto inanimado del entorno hospitalario (como una cuña mal desinfectada, un fonendoscopio o un manguito de tensión) actúa como vehículo pasivo de transmisión indirecta de microorganismos entre dos pacientes, se denomina epidemiológicamente:',
    options: [
      'Vector artrópodo biológico.',
      'Fómite.',
      'Huésped definitivo.',
      'Portador convaleciente.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Un fómite es cualquier objeto o superficie inanimada contaminada capaz de transferir agentes infecciosos de un individuo a otro por contacto indirecto.',
    explanationDistractors: 'Los vectores son seres vivos (generalmente artrópodos como mosquitos o garrapatas).',
    normativeRef: 'Epidemiología de las IRAS'
  },

  // TEMA 16 (Residuos Sanitarios SAS)
  {
    id: 'q-mb2-t16-01',
    topicId: 16,
    epigraphId: 'T16-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Segregación Residuos',
    difficulty: 'intermedio',
    statement: 'Según las normas de seguridad del Plan de Gestión de Residuos del SAS, ¿a qué porcentaje máximo de su capacidad deben cerrarse definitivamente los contenedores rígidos amarillos de objetos cortopunzantes y los rojos de citostáticos?',
    options: [
      'Al 100 % tras apretar el contenido con una pinza para aprovechar el envase.',
      'Al 75 % - 80 % de su capacidad (línea máxima de llenado), sin compactar ni trasvasar jamás su contenido.',
      'Al 20 % al finalizar cada hora.',
      'Pueden reabrirse y vaciarse en bolsas negras para reutilizar el contenedor amarillo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Superar el 75-80 % de llenado es una de las principales causas de accidentes percutáneos al intentar introducir una aguja en un contenedor saturado. Son de un solo uso y cierre irreversible.',
    explanationDistractors: 'Está terminantemente prohibido trasvasar o compactar residuos sanitarios.',
    normativeRef: 'Plan Gestión Residuos SAS'
  },
  {
    id: 'q-mb2-t16-02',
    topicId: 16,
    epigraphId: 'T16-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Almacén Residuos',
    difficulty: 'avanzado',
    statement: '¿Cuál es el tiempo máximo general de permanencia de los residuos peligrosos biosanitarios (Grupo III) en el almacén final del centro sanitario a temperatura ambiente sin refrigeración, y hasta cuánto puede ampliarse si dispone de refrigeración (<= 4 ºC)?',
    options: [
      'Máximo 72 horas (3 días) sin refrigerar, ampliable hasta 1 semana (7 días) si el almacén está refrigerado a <= 4 ºC.',
      'Máximo 30 días a temperatura ambiente.',
      'Máximo 2 horas incluso con congelación.',
      '1 año completo.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El límite estándar intrahospitalario para el almacén final de residuos biosanitarios peligrosos es de 72 horas a temperatura ambiente y hasta 7 días con sistema de refrigeración <= 4 ºC.',
    explanationDistractors: 'El almacenamiento intermedio en la propia planta no debe superar las 12-24 horas.',
    normativeRef: 'Plan Gestión Residuos SAS / Decreto 73/2012'
  },
  {
    id: 'q-mb2-t16-03',
    topicId: 16,
    epigraphId: 'T16-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Derrame Citostáticos',
    difficulty: 'oposicion_sas',
    statement: 'En el Hospital de Día Oncológico se rompe accidentalmente en el suelo un vial con polvo liofilizado de un fármaco citostático. Al acudir con el Kit de Derrames de Citostáticos, ¿qué EPI y técnica de recogida debe emplear?',
    options: [
      'Barrer rápidamente en seco con escoba común y tirar a la bolsa negra del Grupo I.',
      'Colocarse bata impermeable, DOBLE par de guantes, gafas estancas y mascarilla FFP3; cubrir y recoger el polvo con gasas/paños LIGERAMENTE HUMEDECIDOS (para no levantar aerosoles) de fuera hacia dentro, recoger vidrios con pinzas/pala y desechar todo al contenedor rígido ROJO (Grupo IIIB).',
      'Echar agua a presión con manguera hacia el sumidero del baño.',
      'Usar un solo guante de vinilo sin mascarilla.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En derrames citostáticos se usa el Kit específico (doble guante, bata impermeable, gafas y FFP3). Si es líquido se usan paños absorbentes secos, pero si es POLVO se usan gasas humedecidas para impedir dispersión aérea, depositando todo en el contenedor rojo IIIB.',
    explanationDistractors: 'Posteriormente se lava la zona 3 veces con agua y jabón neutro de menor a mayor contaminación.',
    normativeRef: 'Protocolo Manejo Seguro Citostáticos SSPA'
  },
  {
    id: 'q-mb2-t16-04',
    topicId: 16,
    epigraphId: 'T16-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Clasificación Residuos',
    difficulty: 'basico',
    statement: 'Un vendaje enyesado retirado en traumatología o un empapador con restos escasos de orina de un paciente ingresado por fractura de cadera SIN ninguna patología infecciosa transmisible se segrega en el SAS como:',
    options: [
      'Residuo del Grupo II (sanitario asimilable a urbano no peligroso), en bolsa de color MARRÓN.',
      'Residuo del Grupo IV radiactivo para ENRESA.',
      'Residuo del Grupo IIIB citostático en contenedor rojo.',
      'Residuo del Grupo IIIA en contenedor amarillo de agujas.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El material de curas, yesos, sondas vacías o pañales de pacientes no incluidos en patologías infecciosas del Grupo IIIA pertenece al Grupo II (bolsa marrón en el SAS).',
    explanationDistractors: 'Solo pasan al Grupo IIIA los infecciosos graves catalogados, sangre líquida >100 ml, cultivos y todos los objetos cortopunzantes.',
    normativeRef: 'Plan Gestión Residuos SAS'
  },

  // TEMA 17 (Limpieza, Desinfección, Spaulding y Esterilización)
  {
    id: 'q-mb2-t17-01',
    topicId: 17,
    epigraphId: 'T17-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: '¿En qué principio físico se basa la limpieza del instrumental de microcirugía o fresas odontológicas mediante baños de ULTRASONIDOS, y qué materiales NO deben introducirse en ellos?',
    options: [
      'En el fenómeno de CAVITACIÓN (ondas de alta frecuencia que crean microburbujas cuya implosión desprende la suciedad); no deben introducirse ópticas/endoscopios flexibles, espejos dentales, motores ni materiales elásticos de goma/silicona.',
      'En la incineración a 1.000 ºC; solo sirve para gasas de algodón.',
      'En radiación gamma nuclear.',
      'En congelación con nitrógeno líquido.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La cavitación ultrasónica (20-40 kHz) limpia articulaciones y ranuras inaccesibles con el instrumental abierto y sumergido, pero daña cementos de ópticas/espejos y es absorbida por gomas/siliconas.',
    explanationDistractors: 'Tampoco sustituye a la esterilización posterior si el material es crítico.',
    normativeRef: 'Manual Central de Esterilización SAS'
  },
  {
    id: 'q-mb2-t17-02',
    topicId: 17,
    epigraphId: 'T17-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Autoclave Parámetros',
    difficulty: 'oposicion_sas',
    statement: '¿Cuáles son las combinaciones estándar de temperatura y tiempo de meseta de esterilización en un Autoclave de Vapor hospitalario para cargas generales, y qué ciclo especial se aplica ante sospecha de contaminación por PRIONES (enfermedad de Creutzfeldt-Jakob)?',
    options: [
      'General: 60 ºC durante 5 min; Priones: alcohol de 70º.',
      'General: 121 ºC durante 15-20 minutos (a ~1 atm) o 134 ºC durante 3-7 minutos (a ~2 atm); y para Priones ciclo especial de 134 ºC durante 18 minutos (previa descontaminación alcalina o rechazo/incineración según protocolo).',
      'General: 180 ºC en seco durante 2 horas con aireación de 12 horas.',
      'General: 37 ºC durante 6 horas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En autoclave de vapor saturado los dos estándares universales son 121 ºC (15-20 min) y 134 ºC (3-7 min), elevándose a 134 ºC durante 18 minutos en el protocolo específico frente a priones.',
    explanationDistractors: '160-180 ºC corresponde a calor seco (Poupinel) y 37-55 ºC con aireación larga a Óxido de Etileno.',
    normativeRef: 'Estándares Central Esterilización SNS / OMS Priones'
  },
  {
    id: 'q-mb2-t17-03',
    topicId: 17,
    epigraphId: 'T17-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Almacén Estéril',
    difficulty: 'intermedio',
    statement: 'Respecto a la conservación y manipulación de paquetes ya esterilizados en la Zona Estéril de la Central de Esterilización, indique la actuación CORRECTA:',
    options: [
      'Si un paquete mixto sale ligeramente húmedo del autoclave o cae accidentalmente al suelo limpio, basta con secarlo con una toalla y guardarlo como estéril.',
      'Todo paquete que presente humedad residual, rotura, sello despegado o haya caído al suelo debe considerarse CONTAMINADO (NO estéril) y reprocesarse por completo; el almacén estéril mantiene presión positiva, 18-22 ºC y estantes a >=20-25 cm del suelo y >=40-45 cm del techo.',
      'Los paquetes deben apilarse directamente sobre el suelo pegados a las tuberías.',
      'La cinta testigo química externa Clase 1 garantiza por sí sola al 100 % la muerte de todas las esporas internas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La humedad permite el paso bacteriano por capilaridad a través del papel grado médico y el impacto contra el suelo fuerza microaspiración de aire contaminado: paquete húmedo o caído = NO estéril.',
    explanationDistractors: 'El indicador químico externo Clase 1 solo distingue visualmente paquetes procesados de no procesados, no certifica esterilidad.',
    normativeRef: 'Guía Funcionamiento Central Esterilización SAS'
  },
  {
    id: 'q-mb2-t17-04',
    topicId: 17,
    epigraphId: 'T17-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: '¿Qué diferencia conceptual exacta existe entre «Asepsia» y «Antisepsia»?',
    options: [
      'Asepsia es el conjunto de procedimientos preventivos destinados a impedir la llegada de microorganismos a un medio libre de ellos (ej. mantener campo estéril), mientras que Antisepsia es la destrucción o inhibición de microorganismos sobre PIEL o TEJIDOS VIVOS mediante antisépticos.',
      'Asepsia usa lejía sobre suelos y Antisepsia usa autoclave sobre acero.',
      'Son antónimos: Asepsia significa infectar una herida.',
      'Antisepsia solo se aplica sobre suelos, paredes y mobiliario metálico.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Asepsia = prevención/ausencia de gérmenes («sin infección»); Antisepsia = combatir gérmenes sobre tejidos vivos con antisépticos (sobre objetos inanimados se denomina Desinfección).',
    explanationDistractors: 'Distinción básica imprescindible de los primeros epígrafes de higiene hospitalaria.',
    normativeRef: 'Conceptos Generales Higiene Hospitalaria'
  },

  // TEMA 18 (Muestras Biológicas)
  {
    id: 'q-mb2-t18-01',
    topicId: 18,
    epigraphId: 'T18-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Triple Envase UN 3373',
    difficulty: 'intermedio',
    statement: 'En el transporte externo de muestras biológicas diagnósticas (Sustancia biológica Categoría B — UN 3373) mediante el Sistema de Triple Embalaje reglamentario, ¿dónde debe colocarse el material absorbente en cantidad suficiente para retener todo el fluido en caso de rotura?',
    options: [
      'Por fuera de la nevera exterior pegado con celo.',
      'Entre el recipiente PRIMARIO (tubo/frasco estanco que contiene la muestra) y el embalaje SECUNDARIO estanco.',
      'Dentro del propio tubo mezclándolo con la sangre del paciente.',
      'No se utiliza material absorbente en el triple envase.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El material absorbente envuelve al recipiente primario dentro del envase secundario impermeable para que ningún derrame salga al exterior si un tubo se fractura.',
    explanationDistractors: 'La hoja de petición va protegida fuera del primario/absorbente para no contaminarse.',
    normativeRef: 'Normativa ADR / OMS Transporte Sustancias Infecciosas UN 3373'
  },
  {
    id: 'q-mb2-t18-02',
    topicId: 18,
    epigraphId: 'T18-EP1',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Urocultivo en Sondado',
    difficulty: 'oposicion_sas',
    statement: 'Se solicita un urocultivo a un paciente encamado portador de sonda vesical permanente de Foley desde hace 5 días. ¿Cuál es el procedimiento CORRECTO para obtener la muestra sin contaminarla ni romper las medidas ITU-Zero?',
    options: [
      'Abrir la válvula inferior de vaciado de la bolsa colectora de cama y llenar el bote estéril con la orina acumulada desde la noche anterior.',
      'Desconectar el cono de la sonda Foley del tubo de la bolsa y dejar gotear libremente.',
      'Pinzar el tubo colector unos 15-30 minutos por debajo de la membrana de muestreo, desinfectar el puerto específico de punción con alcohol 70º/clorhexidina, aspirar orina fresca con jeringa estéril manteniendo el circuito cerrado y despinzar inmediatamente al terminar.',
      'Exprimir la bolsa colectora hacia atrás.'
    ],
    correctIndex: 2,
    explanationCorrect: 'Jamás se recoge urocultivo de la bolsa (orina estancada colonizada) ni se desconecta la unión sonda-bolsa: se punciona asépticamente el puerto específico del sistema cerrado.',
    explanationDistractors: 'Olvidar despinzar tras la toma provocaría una retención urinaria aguda iatrogénica.',
    normativeRef: 'Proyecto ITU-Zero / Procedimientos Microbiología SAS'
  },
  {
    id: 'q-mb2-t18-03',
    topicId: 18,
    epigraphId: 'T18-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Muestra Esputo',
    difficulty: 'basico',
    statement: 'Para recoger una muestra de esputo espontáneo válida para estudio microbiológico (ej. baciloscopia seriada de Tuberculosis), ¿qué instrucciones debe dar el TCAE al paciente?',
    options: [
      'Hacer gárgaras previas con clorhexidina pura y escupir únicamente saliva acuosa después de comer.',
      'Recoger preferentemente a primera hora de la mañana en ayunas, tras enjuagar la boca solo con AGUA (sin colutorios antisépticos), obteniendo secreción traqueobronquial profunda mediante golpe de tos (3 muestras en 3 mañanas consecutivas si se investiga TBC).',
      'Guardar el esputo en estufa a 60 ºC durante 3 días antes de llevarlo.',
      'Mezclar el esputo con suero glucosado en el mismo frasco.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El enjuague previo solo con agua reduce flora saprófita oral sin inhibir el cultivo con antisépticos; una muestra con solo saliva (muchas células epiteliales escamosas) es rechazada por Microbiología.',
    explanationDistractors: 'Si el envío del esputo se demora, se conserva refrigerado en nevera a 4 ºC.',
    normativeRef: 'Guía Toma Muestras Microbiológicas SEIMC / SAS'
  },
  {
    id: 'q-mb2-t18-04',
    topicId: 18,
    epigraphId: 'T18-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En el código internacional de colores de tubos de vacío para extracción venosa, ¿para qué determinación analítica se emplea específicamente el tubo de tapón NEGRO (citrato sódico 4:1) frente al de tapón AZUL CELESTE (citrato sódico 9:1)?',
    options: [
      'Tapón negro: Velocidad de Sedimentación Globular (VSG); Tapón azul celeste: Pruebas de Coagulación (TP, INR, TTPA).',
      'Tapón negro: Hemocultivos; Tapón azul: Gasometría arterial.',
      'Tapón negro: Glucemia; Tapón azul: Hemograma.',
      'Ambos tubos carecen de aditivo y sirven para obtener suero.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Aunque ambos contienen citrato sódico, su proporción es distinta: Negro (4:1) es exclusivo de VSG (método Westergren) y Azul celeste (9:1) es para Coagulación.',
    explanationDistractors: 'Hemograma lleva tapón morado/lila (EDTA) y glucemia inhibida tapón gris (fluoruro).',
    normativeRef: 'Estándar CLSI / MPA Laboratorio SAS'
  },

  // TEMA 19 (Higiene, Piel y Camas)
  {
    id: 'q-mb2-t19-01',
    topicId: 19,
    epigraphId: 'T19-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Higiene Bucal Inconsciente',
    difficulty: 'oposicion_sas',
    statement: 'Al realizar la higiene bucal a un paciente encamado INCONSCIENTE sin intubación endotraqueal, ¿cuál es la posición y técnica obligatoria para evitar una broncoaspiración?',
    options: [
      'Decúbito supino plano con el cuello hiperextendido en Roser vertiendo medio vaso de agua con jeringa.',
      'Colocar al paciente con la cabeza LATERALIZADA (o decúbito lateral/Sims), limpiar dientes, lengua y paladar mediante torunda de gasa montada de forma segura en pinza de Kocher/Pean humedecida y BIEN ESCURRIDA en antiséptico bucal (clorhexidina 0,12 %), y secar/hidratar labios.',
      'No limpiar nunca la boca a un paciente en coma hasta que despierte.',
      'Introducir los dedos del TCAE entre los molares del paciente inconsciente para mantenerle la boca abierta.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Lateralizar la cabeza y escurrir rigurosamente la torunda sobre la pinza de Kocher impide que el líquido caiga hacia la faringe/tráquea en un paciente con reflejo deglutorio abolido.',
    explanationDistractors: 'Meter los dedos entre las arcadas dentarias de un paciente neurológico conlleva alto riesgo de mordedura grave por reflejo tónico.',
    normativeRef: 'Manual Procedimientos Enfermería y TCAE SAS'
  },
  {
    id: 'q-mb2-t19-02',
    topicId: 19,
    epigraphId: 'T19-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Cuidado Uñas y Pies',
    difficulty: 'basico',
    statement: 'Durante la higiene de manos y pies del paciente adulto encamado (sin patología vascular isquémica ni pie diabético complicado), ¿cómo debe realizarse correctamente el corte de las uñas?',
    options: [
      'En forma curva en las manos y en línea RECTA en los pies (para prevenir uñas encarnadas / onicocriptosis).',
      'En punta triangular afilada tanto en manos como en pies.',
      'En línea recta en las manos y muy curvas recortando las esquinas profundas en los pies.',
      'Arrancándolas con pinza de Kocher.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Las uñas de los pies se cortan siempre rectas (limando suavemente bordes) para evitar que los ángulos laterales se claven al crecer (onicocriptosis), mientras que las de las manos siguen la curvatura ovalada del pulpejo.',
    explanationDistractors: 'En pacientes diabéticos o con isquemia arterial grave el corte ungueal requiere valoración podológica/enfermera específica.',
    normativeRef: 'Cuidados Básicos de Higiene TCAE'
  },
  {
    id: 'q-mb2-t19-03',
    topicId: 19,
    epigraphId: 'T19-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Camas Especiales',
    difficulty: 'intermedio',
    statement: '¿Para qué tipo de pacientes está indicada específicamente la «Cama Electrocircular» (o el armazón de Stryker) y cuál es su principal característica mecánica?',
    options: [
      'Para partos gemelares; lleva perneras ginecológicas.',
      'Para pacientes con lesiones medulares / fracturas de columna vertebral, politraumatizados o quemados; consta de dos armazones que permiten realizar un giro de 180º pasando de decúbito supino a prono en bloque sin movilizar la columna.',
      'Para consultas rápidas de oftalmología.',
      'Es una cuna térmica neonatal.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La cama electrocircular permite voltear 180º verticalmente (supino <-> prono) manteniendo alineado e inmovilizado el eje espinal.',
    explanationDistractors: 'La cama con marco de Balkan y poleas de tracción de fracturas de fémur es la cama ortopédica o de Judet.',
    normativeRef: 'Tipos de Camas Hospitalarias TCAE'
  },
  {
    id: 'q-mb2-t19-04',
    topicId: 19,
    epigraphId: 'T19-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Higiene Genital Varón',
    difficulty: 'intermedio',
    statement: 'Tras realizar la higiene genital a un paciente varón no circuncidado (o tras los cuidados del meato en paciente sondado), ¿por qué es obligatorio volver a colocar siempre el prepucio cubriendo el glande?',
    options: [
      'Únicamente por motivos estéticos.',
      'Para evitar que el anillo prepucial retraído estrangule el glande provocando edema e isquemia aguda (parafimosis).',
      'Para impedir que salga la orina hacia la bolsa.',
      'No debe retraerse nunca el prepucio durante el aseo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Dejar el prepucio retraído detrás del surco balanoprepucial comprime el retorno venoso causando una parafimosis (urgencia urológica dolorosa).',
    explanationDistractors: 'Detalle práctico muy preguntado en procedimientos de higiene y sondaje masculino.',
    normativeRef: 'Manual Procedimientos Higiene y Sondaje SAS'
  },

  // TEMA 20 (Eliminación y Balance Hídrico)
  {
    id: 'q-mb2-t20-01',
    topicId: 20,
    epigraphId: 'T20-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Alteraciones Diuresis',
    difficulty: 'oposicion_sas',
    statement: 'Diferencie con precisión clínica los términos «Poliuria», «Polaquiuria», «Oliguria» y «Anuria» en un paciente adulto:',
    options: [
      'Poliuria y polaquiuria significan exactamente lo mismo: orinar más de 3 litros.',
      'Poliuria es un volumen total > 2.000-2.500 ml/24 h; Polaquiuria es el aumento del número/frecuencia de micciones de escasa cantidad; Oliguria es una diuresis < 400-500 ml/24 h; y Anuria es la ausencia de diuresis o volumen < 100 ml/24 h.',
      'Anuria es orinar con sangre y oliguria es orinar de noche.',
      'Polaquiuria es ausencia total de orina durante 48 horas.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Poliuria/Oliguria/Anuria refieren a VOLUMEN en 24 horas (>2.000-2.500, <400-500 y <100 ml respectivamente); Polaquiuria refiere a FRECUENCIA elevada con micciones pequeñas (típica de infección urinaria baja).',
    explanationDistractors: 'Orinar con dolor/escozor es disuria, y levantarse de noche a orinar es nicturia.',
    normativeRef: 'Semiología Urinaria TCAE'
  },
  {
    id: 'q-mb2-t20-02',
    topicId: 20,
    epigraphId: 'T20-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: '¿Cómo se denomina la coloración oscura caoba («color Coca-Cola») de la orina con espuma amarillenta debida a la presencia de bilirrubina conjugada, que suele acompañarse de heces blancas (acolia) en obstrucciones biliares?',
    options: [
      'Piuria.',
      'Coluria.',
      'Enuresis.',
      'Glucosuria.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La coluria es la presencia elevada de bilirrubina directa/conjugada en la orina (síndrome colestásico junto a ictericia y acolia fecal).',
    explanationDistractors: 'La piuria es presencia de pus/leucocitos en orina.',
    normativeRef: 'Semiología Digestiva y Urinaria'
  },
  {
    id: 'q-mb2-t20-03',
    topicId: 20,
    epigraphId: 'T20-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Tipos de Enemas',
    difficulty: 'intermedio',
    statement: '¿Qué tipo de enema de retención tiene como finalidad específica facilitar la expulsión de GASES intestinales aliviando el meteorismo/distensión abdominal, y cuál se utiliza como medio de contraste radiológico?',
    options: [
      'Gases: Enema carminativo (ej. Lavativa de Harris); Radiológico: Enema opaco (sulfato de bario).',
      'Gases: Enema de bario; Radiológico: Enema oleoso de aceite de oliva.',
      'Ambos son enemas de limpieza de 3 litros de agua fría.',
      'Gases: Goteo de Murphy; Radiológico: Microenema salino.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El enema carminativo (como la lavativa de Harris) favorece la eliminación de flatulencias; el enema emoliente/oleoso ablanda fecalomas; y el enema opaco con bario permite estudios radiológicos del colon.',
    explanationDistractors: 'Todos se administran con el paciente en posición de Sims izquierda.',
    normativeRef: 'Manual Procedimientos Eliminación Intestinal SAS'
  },
  {
    id: 'q-mb2-t20-04',
    topicId: 20,
    epigraphId: 'T20-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Balance Hídrico Fórmula',
    difficulty: 'avanzado',
    statement: 'Para estimar las pérdidas insensibles basales (perspiración cutánea + respiración pulmonar) de un paciente adulto normotérmico de 80 kg durante un turno completo de 24 horas aplicando la fórmula clínica estándar (0,5 ml x kg x horas), el valor resultante es:',
    options: [
      '960 ml en 24 horas (que se contabilizan en el apartado de SALIDAS).',
      '300 ml en 24 horas (que se contabilizan en ENTRADAS).',
      '2.500 ml por hora.',
      '40 ml en 24 horas.'
    ],
    correctIndex: 0,
    explanationCorrect: '0,5 ml x 80 kg x 24 horas = 960 ml/24 h de pérdidas insensibles basales (dentro de la horquilla clásica de 800-1.000 ml/día en salidas). Si tuviera fiebre mantenida se sumarían pérdidas extraordinarias (~100-150 ml/día por cada ºC >37 ºC).',
    explanationDistractors: '300 ml/24 h en entradas corresponde al agua endógena o metabólica.',
    normativeRef: 'Cálculo Balance Hidrosalino SAS'
  },

  // TEMA 21 (Nutrición, Dietas y Disfagia)
  {
    id: 'q-mb2-t21-01',
    topicId: 21,
    epigraphId: 'T21-EP1',
    type: 'caso_clinico',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Aplicando los números calóricos de Atwater (Glúcidos 4 kcal/g, Proteínas 4 kcal/g, Lípidos 9 kcal/g), ¿cuántas kilocalorías aporta un preparado nutricional que contiene exactamente 50 g de hidratos de carbono, 20 g de proteínas, 10 g de lípidos y 2 g de vitaminas/minerales?',
    options: [
      '370 kcal (200 kcal de glúcidos + 80 kcal de proteínas + 90 kcal de lípidos + 0 kcal de vitaminas/minerales).',
      '328 kcal.',
      '720 kcal.',
      '450 kcal.'
    ],
    correctIndex: 0,
    explanationCorrect: '(50 g x 4) + (20 g x 4) + (10 g x 9) + (2 g x 0) = 200 + 80 + 90 + 0 = 370 kcal totales.',
    explanationDistractors: 'Las vitaminas, las sales minerales y el agua son nutrientes reguladores acalóricos (0 kcal/g).',
    normativeRef: 'Cálculo Energético Nutricional TCAE'
  },
  {
    id: 'q-mb2-t21-02',
    topicId: 21,
    epigraphId: 'T21-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Dietas Terapéuticas',
    difficulty: 'intermedio',
    statement: '¿Qué dieta terapéutica está indicada específicamente en un paciente con enfermedad celíaca y qué cereales puede consumir con seguridad frente a los que tiene prohibidos?',
    options: [
      'Dieta pobre en purinas; tiene prohibido el arroz y el maíz.',
      'Dieta estricta SIN GLUTEN; tiene prohibidos Trigo, Cebada y Centeno (y avena no certificada), pudiendo consumir sin problema arroz y maíz naturales.',
      'Dieta hipoproteica astringente; solo puede comer pan de trigo integral.',
      'Dieta hídrica perpetua.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El gluten (gliadina/prolaminas) está presente en Trigo (y espelta/kamut), Cebada y Centeno (regla TACC). El arroz y el maíz carecen de gluten de forma natural.',
    explanationDistractors: 'La dieta pobre en purinas (vísceras, marisco, caza) es la indicada en hiperuricemia y gota.',
    normativeRef: 'Manual Dietética Hospitalaria SSPA'
  },
  {
    id: 'q-mb2-t21-03',
    topicId: 21,
    epigraphId: 'T21-EP2',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Disfagia Orofaríngea',
    difficulty: 'oposicion_sas',
    statement: 'Al dar la comida a un paciente neurológico diagnosticado de disfagia orofaríngea a líquidos, señale qué práctica está TERMINANTEMENTE CONTRAINDICADA por disparar el riesgo de neumonía aspirativa:',
    options: [
      'Sentarlo erguido en Fowler alta (80º-90º) y pedirle que flexione ligeramente la barbilla hacia el pecho al tragar.',
      'Espesar el agua a textura néctar o pudin según pauta del test MECV-V.',
      'Administrarle sopa líquida con fideos (doble textura) o darle agua mediante pajita o jeringa de alimentación con el cuello extendido hacia atrás.',
      'Mantenerlo incorporado 30-60 minutos tras finalizar la ingesta y revisar que no queden restos en las mejillas.'
    ],
    correctIndex: 2,
    explanationCorrect: 'En disfagia están prohibidas las dobles texturas (líquido + sólido juntos), las pajitas, las jeringas orales a presión y la hiperextensión cervical (que abre la vía aérea directa a la tráquea).',
    explanationDistractors: 'Las otras tres opciones describen exactamente el protocolo seguro de alimentación en disfagia del SAS.',
    normativeRef: 'Protocolo Disfagia y Seguridad Paciente SSPA'
  },
  {
    id: 'q-mb2-t21-04',
    topicId: 21,
    epigraphId: 'T21-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Nutrición Parenteral Total',
    difficulty: 'intermedio',
    statement: '¿Por qué vía debe infundirse obligatoriamente una Nutrición Parenteral Total (NPT) hiperosmolar (> 850-900 mOsm/L) y cuál es la complicación gastrointestinal MÁS FRECUENTE (no la más grave) de la Nutrición Enteral por SNG?',
    options: [
      'La NPT hiperosmolar exige una VÍA VENOSA CENTRAL (subclavia, yugular o PICC central) con luz exclusiva y bomba; y la complicación más frecuente de la Nutrición Enteral es la DIARREA (siendo la más grave la broncoaspiración).',
      'La NPT se administra por la sonda nasogástrica de Levin.',
      'La NPT hiperosmolar se pincha subcutánea en el muslo.',
      'La Nutrición Enteral se administra por la vena cefálica.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Una osmolaridad >850-900 mOsm/L destruiría por flebitis química inmediata una vena periférica fina, exigiendo el alto flujo de la vena cava (vía central). En NE, la diarrea es la complicación más frecuente y la broncoaspiración la más grave.',
    explanationDistractors: 'Los conectores morados ENFit impiden físicamente conectar por error una nutrición enteral a un catéter venoso.',
    normativeRef: 'Estándares SENPE / Nutrición Clínica SAS'
  },

  // TEMA 22 (Osteoarticular, Mecánica Corporal, Posiciones y Caídas)
  {
    id: 'q-mb2-t22-01',
    topicId: 22,
    epigraphId: 'T22-EP1',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En anatomía del aparato locomotor, ¿cómo se clasifican funcionalmente las articulaciones según su grado de movilidad (inmóviles, semimóviles y móviles) y qué estructura une el músculo al hueso?',
    options: [
      'Inmóviles: Sinartrosis (ej. suturas craneales); Semimóviles: Anfiartrosis (ej. sínfisis del pubis); Móviles: Diartrosis o sinoviales (ej. rodilla/hombro); y el TENDÓN une músculo con hueso (el ligamento une hueso con hueso).',
      'Inmóviles: Diartrosis; Móviles: Sinartrosis; y el menisco une la piel al músculo.',
      'Todas las articulaciones del cráneo son diartrosis.',
      'La columna vertebral humana tiene solo 12 vértebras en total.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Regla S-A-D: Sinartrosis (inmóviles), Anfiartrosis (semimóviles cartilaginosas) y Diartrosis (móviles sinoviales). Tendón = músculo-hueso; Ligamento = hueso-hueso.',
    explanationDistractors: 'La columna vertebral tiene 33-34 vértebras (7C, 12D, 5L, 5S, 4-5 coccígeas).',
    normativeRef: 'Anatomofisiología Osteoarticular TCAE'
  },
  {
    id: 'q-mb2-t22-02',
    topicId: 22,
    epigraphId: 'T22-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Mecánica Corporal',
    difficulty: 'intermedio',
    statement: 'Según las normas de ergonomía y mecánica corporal para prevenir lesiones dorsolumbares del TCAE al movilizar cargas o pacientes, señale la pauta CORRECTA:',
    options: [
      'Mantener las piernas totalmente rectas y juntas, doblar la espalda por la cintura y girar bruscamente el tronco con el peso en brazos.',
      'Mantener la espalda recta, flexionar las rodillas (trabajando con la musculatura de las piernas), separar los pies ampliando la base de sustentación, pegar la carga al propio cuerpo y pivotar con los pies evitando girar el tronco.',
      'Sostener al paciente con los brazos totalmente estirados lejos del cuerpo.',
      'Bajar la cama hasta el suelo para trabajar agachado doblando el cuello.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Ampliar base de apoyo, bajar centro de gravedad flexionando rodillas con espalda alineada, acercar carga al centro de gravedad propio y prohibir giros de cintura bajo carga son los pilares ergonómicos.',
    explanationDistractors: 'Para trabajar sobre la cama se regula su altura al nivel de las caderas/pubis del profesional (y al terminar se deja abajo frenada para prevenir caídas del paciente).',
    normativeRef: 'Manual Ergonomía y Movilización SAS'
  },
  {
    id: 'q-mb2-t22-03',
    topicId: 22,
    epigraphId: 'T22-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Posiciones Anatómicas',
    difficulty: 'intermedio',
    statement: '¿En qué posición anatómica se coloca a un paciente arrodillado sobre la cama inclinando el tronco hacia delante de modo que apoya el pecho y la cabeza ladeada sobre el colchón manteniendo los muslos perpendiculares y la pelvis elevada, indicada en exploraciones rectales?',
    options: [
      'Posición Genupectoral o Mahometana.',
      'Posición de Fowler alta.',
      'Posición de Roser o Proetz.',
      'Posición de Litotomía dorsal.'
    ],
    correctIndex: 0,
    explanationCorrect: '«Genu» (rodilla) + «Pectoral» (pecho), también llamada Mahometana, es de elección clásica para exploraciones rectales/prostáticas y rectosigmoidoscopias.',
    explanationDistractors: 'Kraske (navaja sevillana) es decúbito prono sobre mesa quirúrgica quebrada en las caderas.',
    normativeRef: 'Posiciones Clínicas TCAE'
  },
  {
    id: 'q-mb2-t22-04',
    topicId: 22,
    epigraphId: 'T22-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: '¿Qué plano anatómico vertical divide el cuerpo humano en una mitad ANTERIOR (ventral) y una mitad POSTERIOR (dorsal)?',
    options: [
      'El plano sagital medio.',
      'El plano frontal o coronal.',
      'El plano transversal u horizontal.',
      'El eje longitudinal.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El plano Frontal o Coronal divide en anterior y posterior; el plano Sagital divide en derecha e izquierda; y el plano Transversal/Axial divide en superior (craneal) e inferior (caudal).',
    explanationDistractors: 'Pregunta clásica de conceptos anatómicos base del Tema 22.',
    normativeRef: 'Planos y Ejes Anatómicos'
  }
];
