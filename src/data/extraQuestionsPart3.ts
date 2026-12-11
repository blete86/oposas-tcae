import { QuestionItem } from '../types/domain';

export const EXTRA_QUESTIONS_PART3: QuestionItem[] = [
  // TEMA 23 (Urgencias, SVB-DEA, Shock, Quemados, Intoxicaciones)
  {
    id: 'q-mb3-t23-01',
    topicId: 23,
    epigraphId: 'T23-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS SVB Pediátrico',
    difficulty: 'oposicion_sas',
    statement: 'Cuando un profesional sanitario entrenado atiende una parada cardiorrespiratoria en un niño o lactante (causa habitualmente hipóxica), ¿cuál es la secuencia correcta según las recomendaciones del Consejo Europeo de Resucitación (ERC)?',
    options: [
      'Iniciar directamente con 50 compresiones torácicas sin ventilar nunca.',
      'Abrir vía aérea, administrar 5 ventilaciones iniciales de rescate y continuar con ciclos de 15 compresiones torácicas y 2 ventilaciones (deprimiendo ~1/3 del diámetro anteroposterior del tórax: 4 cm en lactante y 5 cm en niño).',
      'Aplicar descargas del DEA cada 10 segundos sin hacer compresiones.',
      'Colocar en posición lateral de seguridad aunque no respire.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El algoritmo pediátrico ERC para reanimadores sanitarios comienza con 5 ventilaciones de rescate seguidas de la relación 15:2 a 100-120/min.',
    explanationDistractors: '30:2 sin ventilaciones iniciales es el algoritmo estándar del adulto (o para reanimadores legos no entrenados en pediatría).',
    normativeRef: 'Guías ERC Soporte Vital Pediátrico'
  },
  {
    id: 'q-mb3-t23-02',
    topicId: 23,
    epigraphId: 'T23-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS DEA Ritmos',
    difficulty: 'avanzado',
    statement: 'Al conectar un Desfibrilador Externo Automatizado (DEA / DESA) a un paciente en parada cardiorrespiratoria, ¿cuáles son los DOS únicos ritmos cardíacos que son DESFIBRILABLES mediante descarga eléctrica?',
    options: [
      'La Asistolia (línea plana) y el ritmo sinusal normal.',
      'La Fibrilación Ventricular (FV) y la Taquicardia Ventricular sin pulso (TVsp).',
      'La Actividad Eléctrica Sin Pulso (AESP) y la Asistolia.',
      'La bradicardia sinusal leve.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El choque eléctrico del DEA solo está indicado y es efectivo en FV y TV sin pulso. En Asistolia y AESP el DEA indica «descarga no aconsejada» debiendo continuarse RCP de alta calidad + adrenalina.',
    explanationDistractors: 'Trampa clásica de películas médicas: la línea plana (asistolia) NUNCA se desfibrila.',
    normativeRef: 'Guías ERC Soporte Vital Básico y DEA'
  },
  {
    id: 'q-mb3-t23-03',
    topicId: 23,
    epigraphId: 'T23-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Cánula Guedel y Antídotos',
    difficulty: 'oposicion_sas',
    statement: 'Indique la opción CORRECTA sobre la inserción de la cánula orofaríngea de Guedel (Mayo) y los antídotos del carro de urgencias:',
    options: [
      'En adultos se mide desde la comisura bucal al lóbulo de la oreja y se introduce con la concavidad hacia arriba girándola 180º (en lactantes entra directa sin girar 180º); la Naloxona es el antídoto de los opioides y el Flumazenilo el de las benzodiacepinas.',
      'La cánula de Guedel debe colocarse a todo paciente consciente con reflejo nauseoso conservado.',
      'El Flumazenilo es el antídoto de la morfina y la Naloxona el del paracetamol.',
      'En lactantes debe girarse 360º forzando el paladar blando.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La cánula de Guedel solo se usa en pacientes INCONSCIENTES (en conscientes provoca vómito y laringoespasmo). Antídotos fijos: Opioides -> Naloxona; Benzodiacepinas -> Flumazenilo; Paracetamol -> N-acetilcisteína.',
    explanationDistractors: 'En lactantes no se realiza el giro de 180º para evitar desgarrar la mucosa palatina.',
    normativeRef: 'Manual Urgencias y Carro de Paradas SAS'
  },
  {
    id: 'q-mb3-t23-04',
    topicId: 23,
    epigraphId: 'T23-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Primeros Auxilios Epistaxis',
    difficulty: 'basico',
    statement: 'Ante un paciente consciente en planta que presenta una epistaxis anterior activa (sangrado nasal), ¿cuál es la postura y actuación inicial correcta del TCAE?',
    options: [
      'Tumbarlo boca arriba con la cabeza colgando hacia atrás para que trague la sangre.',
      'Sentarlo inclinando la cabeza ligeramente hacia DELANTE y comprimir con los dedos las alas nasales contra el tabique durante 5-10 minutos.',
      'Taponar ambos oídos con gasas secas.',
      'Aplicar calor húmedo intenso en la cara y la nuca.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Inclinar la cabeza hacia delante evita la deglución de sangre (que provoca náuseas/vómitos hemáticos) y la aspiración a vía aérea.',
    explanationDistractors: 'Echar la cabeza hacia atrás es el error popular más preguntado en primeros auxilios.',
    normativeRef: 'Protocolos Primeros Auxilios SAS'
  },
  {
    id: 'q-mb3-t23-05',
    topicId: 23,
    epigraphId: 'T23-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Dentro de la clasificación fisiopatológica de los estados de SHOCK, ¿a qué grupo pertenecen el Shock Séptico y el Shock Anafiláctico, y cuál es el fármaco de primera elección vital en el Shock Anafiláctico?',
    options: [
      'Pertenecen al Shock Distributivo (por vasodilatación masiva); en el shock anafiláctico el fármaco prioritario de emergencia es la Adrenalina intramuscular.',
      'Pertenecen al Shock Obstructivo mecánico; se tratan solo con paracetamol oral.',
      'Pertenecen al Shock Hipovolémico hemorrágico puro.',
      'No requieren oxígeno ni monitorización.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El shock distributivo engloba el séptico, el anafiláctico (tratamiento inmediato: Adrenalina IM 0,3-0,5 mg en cara anterolateral del muslo) y el neurogénico.',
    explanationDistractors: 'El hipovolémico se debe a pérdida de volumen (sangre/plasma/agua), el cardiogénico a fallo de bomba miocárdica y el obstructivo a taponamiento cardíaco, TEP o neumotórax a tensión.',
    normativeRef: 'PAI Atención Urgencias y Emergencias SSPA'
  },
  {
    id: 'q-mb3-t23-06',
    topicId: 23,
    epigraphId: 'T23-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Apertura Vía Aérea Trauma',
    difficulty: 'intermedio',
    statement: 'En un paciente politraumatizado inconsciente en el que se sospecha lesión de columna cervical, ¿qué maniobra debe emplearse para abrir la vía aérea evitando la hiperextensión del cuello?',
    options: [
      'Maniobra frente-mentón forzada.',
      'Maniobra de tracción o elevación mandibular con control bimanual alineado cabeza-cuello.',
      'Posición de Roser con cabeza colgando.',
      'Flexión cervical máxima tocando el esternón.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Ante sospecha de trauma cervical se prohíbe la hiperextensión de la maniobra frente-mentón, sustituyéndose por la tracción/subluxación mandibular manteniendo estabilización cervical neutra.',
    explanationDistractors: 'Evita seccionar o comprimir la médula espinal cervical.',
    normativeRef: 'Soporte Vital al Trauma Grave'
  },

  // TEMA 24 (Farmacología, Vacunas y Oxigenoterapia)
  {
    id: 'q-mb3-t24-01',
    topicId: 24,
    epigraphId: 'T24-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En el cartonaje o envase exterior de los medicamentos en España, ¿qué indican respectivamente el símbolo de una estrella/copo (✱) y un círculo totalmente negro (●)?',
    options: [
      '(✱) Medicamento de venta libre; (●) Medicamento homeopático.',
      '(✱) Medicamento termolábil que requiere conservación en frigorífico (+2 ºC a +8 ºC); y (●) Medicamento estupefaciente sujeto a receta especial y custodia.',
      '(✱) Medicamento caducado; (●) Uso exclusivo veterinario.',
      '(✱) Proteger de la humedad; (●) Sin lactosa.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El símbolo (✱) identifica especialidades termolábiles (+2 ºC a +8 ºC), (●) estupefacientes y (◐) psicótropos.',
    explanationDistractors: 'La fotosensibilidad suele representarse mediante un símbolo específico de protección frente a la luz/sol y envase topacio.',
    normativeRef: 'Simbología Oficial AEMPS'
  },
  {
    id: 'q-mb3-t24-02',
    topicId: 24,
    epigraphId: 'T24-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Vía Oftálmica y Sublingual',
    difficulty: 'intermedio',
    statement: 'Si un paciente tiene pautados a la misma hora un colirio y una pomada oftálmica en el mismo ojo, y además un comprimido sublingual de nitroglicerina, ¿cuál es el orden y técnica correctos?',
    options: [
      'Aplicar primero la pomada grasa e inmediatamente encima el colirio sobre la córnea; tragar la nitroglicerina con un vaso grande de leche.',
      'Instilar 1.º el colirio en el saco conjuntival inferior, esperar unos 5 minutos y aplicar 2.º la pomada oftálmica; y colocar el comprimido sublingual debajo de la lengua dejando que se disuelva sin masticar ni tragar para evitar el primer paso hepático.',
      'Mezclar el colirio con la pomada en una gasa.',
      'Triturar la nitroglicerina en el puré.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El colirio acuoso va siempre 5 minutos antes que la pomada (que crearía una película impermeable). La vía sublingual absorbe directo a la circulación sistémica (cava superior) evitando el metabolismo de primer paso hepático.',
    explanationDistractors: 'Tampoco deben triturarse nunca formas farmacéuticas sublinguales, retard ni gastrorresistentes.',
    normativeRef: 'Guía Administración Medicamentos SAS'
  },
  {
    id: 'q-mb3-t24-03',
    topicId: 24,
    epigraphId: 'T24-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Pulsioximetría y O2',
    difficulty: 'avanzado',
    statement: '¿Cuál es la concentración aproximada de oxígeno ($FiO_2$) en el aire atmosférico ambiental a nivel del mar y qué situación clínica produce una lectura FALSAMENTE normal o elevada (99-100 %) en el pulsioxímetro de dedo pese a existir hipoxia grave?',
    options: [
      'Aire ambiente: 50 % de O2; falla por fiebre leve.',
      'Aire ambiente: 21 % de O2; y la intoxicación por monóxido de carbono (CO / carboxihemoglobina) engaña al pulsioxímetro dando saturaciones falsamente altas (requiriendo mascarilla con reservorio a alto flujo de O2).',
      'Aire ambiente: 5 % de O2; el pulsioxímetro nunca se altera por esmalte de uñas oscuro ni mala perfusión fría.',
      'Aire ambiente: 100 % de O2.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El aire ambiente contiene ~21 % de oxígeno (78 % nitrógeno). El sensor óptico convencional no distingue la oxihemoglobina de la carboxihemoglobina roja cereza del intoxicado por humo/brasero (CO).',
    explanationDistractors: 'También interfieren en la lectura del pulsioxímetro la vasoconstricción periférica/frío, temblores, anemia severa y esmalte de uñas oscuro o uñas postizas.',
    normativeRef: 'Manual Oxigenoterapia y Monitorización SAS'
  },
  {
    id: 'q-mb3-t24-04',
    topicId: 24,
    epigraphId: 'T24-EP3',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Crioterapia y Termoterapia',
    difficulty: 'intermedio',
    statement: 'Respecto a los efectos fisiológicos e indicaciones de la aplicación terapéutica local de FRÍO (crioterapia) frente a CALOR (termoterapia), indique la opción CORRECTA:',
    options: [
      'El calor produce vasoconstricción y está indicado en apendicitis aguda y hemorragias activas.',
      'El frío local produce VASOCONSTRICCIÓN (indicado en las primeras 24-48 h de esguinces/contusiones por efecto antiedema, antihemorrágico y anestésico local); el calor produce VASODILATACIÓN (indicado en contracturas crónicas y contraindicado en hemorragias, traumas agudos y abdomen agudo/apendicitis).',
      'La bolsa de hielo debe apoyarse directamente sobre la piel desnuda durante 3 horas seguidas.',
      'Ambos producen exactamente el mismo efecto vascular.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Frío = vasoconstricción (<24-48 h trauma agudo, siempre interponiendo paño protector 15-20 min); Calor = vasodilatación (subagudo/crónico, prohibido en inflamaciones viscerales agudas como apendicitis por riesgo de perforación).',
    explanationDistractors: 'Exponer piel al hielo directo sin paño o tiempo excesivo provoca quemadura por congelación y vasodilatación refleja.',
    normativeRef: 'Procedimientos Termoterapia y Crioterapia TCAE'
  },

  // TEMA 25 (Constantes, Exploraciones, Quirúrgico y Drenajes)
  {
    id: 'q-mb3-t25-01',
    topicId: 25,
    epigraphId: 'T25-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Tensión Arterial y Temperatura',
    difficulty: 'intermedio',
    statement: 'Al tomar la temperatura y la tensión arterial a un adulto en hospitalización, señale la afirmación técnicamente CORRECTA:',
    options: [
      'La temperatura rectal es habitualmente unos 0,5 ºC inferior a la temperatura axilar.',
      'La temperatura rectal o timpánica central suele ser aproximadamente 0,5 ºC SUPERIOR a la axilar; y si utilizamos un manguito de tensión arterial demasiado ESTRECHO/pequeño para el perímetro de un brazo grueso obtendremos cifras FALSAMENTE ELEVADAS.',
      'La tensión arterial debe tomarse siempre en el brazo portador de una fístula arteriovenosa de hemodiálisis o linfedema post-mastectomía.',
      'Un adulto con 118/76 mmHg presenta crisis hipertensiva severa.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La T.ª rectal supera en ~0,5 ºC a la axilar. Un manguito pequeño necesita más presión para colapsar la arteria braquial dando falsa HTA (y está prohibido tomar TA o pinchar en brazo con fístula de diálisis o vaciamiento axilar por mastectomía).',
    explanationDistractors: 'Evitar el miembro de fístula AV o linfedema es otra regla de oro de Seguridad del Paciente en planta.',
    normativeRef: 'Manual Toma de Constantes SAS'
  },
  {
    id: 'q-mb3-t25-02',
    topicId: 25,
    epigraphId: 'T25-EP2',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Identifique la función exacta de los siguientes instrumentos quirúrgicos: Pinzas de Backhaus (o Jones), Pinzas de Michel, Tijeras de Lister y Portaagujas de Mayo-Hegar:',
    options: [
      'Backhaus/Jones: pinzas de campo («cangrejos») para sujetar paños estériles; Michel: colocar/retirar grapas metálicas (agrafes) de piel; Lister: tijera angulada abotonada para cortar vendajes/ropa sin herir la piel; Mayo-Hegar: portaagujas de síntesis con cremallera.',
      'Backhaus: separador abdominal autoestático; Michel: bisturí eléctrico.',
      'Lister: pinza de hemostasia con dientes; Mayo-Hegar: aspirador torácico.',
      'Todos pertenecen al grupo de diéresis ósea.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Repaso cuádruple muy rentable: Backhaus/Jones = campo; Michel = agrafes/grapas; Lister = vendajes (punta roma en botón); Mayo-Hegar (con anillas) y Mathieu (palmar sin anillas) = portaagujas de sutura/síntesis.',
    explanationDistractors: 'Para retirar puntos de hilo quirúrgico se emplea la tijera de Littauer (con muesca curva en una punta).',
    normativeRef: 'Catálogo Instrumental Quirúrgico TCAE'
  },
  {
    id: 'q-mb3-t25-03',
    topicId: 25,
    epigraphId: 'T25-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Drenaje Torácico Pleur-evac',
    difficulty: 'oposicion_sas',
    statement: 'Usted acompaña en el traslado intrahospitalario a un paciente portador de un sistema cerrado de drenaje torácico tricameral («Pleur-evac®») colocado por neumotórax. ¿Qué precaución es OBLIGATORIA durante la movilización?',
    options: [
      'Colocar el maletín Pleur-evac tumbado horizontalmente encima del abdomen del paciente y pinzar el tubo durante los 20 minutos del traslado.',
      'Mantener siempre la unidad en posición VERTICAL y por DEBAJO del nivel del tórax del paciente (para preservar el sello hidráulico de agua de 2 cm e impedir reflujo), SIN pinzar rutinariamente el tubo durante el traslado.',
      'Vaciar la cámara de sello de agua antes de salir al pasillo.',
      'Desconectar el tubo pleural para pasar la sábana.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Si se tumba se pierde el sello de agua entrando aire a la cavidad pleural; si se eleva sobre el tórax refluye líquido a la pleura; y si se pinza un neumotórax con fuga aérea activa puede provocarse un neumotórax a tensión potencialmente mortal.',
    explanationDistractors: 'Solo se pinzaría momentáneamente ante desconexión accidental o cambio del equipo bajo indicación médica/enfermera.',
    normativeRef: 'Protocolo Cuidados Drenaje Pleural SAS'
  },
  {
    id: 'q-mb3-t25-04',
    topicId: 25,
    epigraphId: 'T25-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Preparación Punciones',
    difficulty: 'intermedio',
    statement: 'Al colaborar en la colocación de un paciente adulto consciente para realizarle una PARACENTESIS evacuadora abdominal (drenaje de ascitis) frente a una TORACOCENTESIS (drenaje pleural), ¿qué posiciones y medida previa son las habituales?',
    options: [
      'En paracentesis: pedir antes que vacíe la vejiga (para no puncionarla) y colocar en decúbito supino/semisentado ligeramente inclinado hacia el flanco izquierdo; en toracocentesis: sentado al borde de la cama inclinado hacia delante apoyando los brazos sobre una mesa/almohada.',
      'Ambas se realizan siempre en posición genupectoral con vejiga llena.',
      'Ambas se realizan en posición de Kraske boca abajo.',
      'En paracentesis se coloca en posición de Roser con cabeza colgando.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Vaciar la vejiga antes de una paracentesis previene la perforación vesical accidental; en la toracocentesis, sentarse abrazando una almohada hacia delante abre al máximo los espacios intercostales posteriores.',
    explanationDistractors: 'En la punción lumbar (L3-L4/L4-L5) se coloca en decúbito lateral en posición fetal arqueando la columna lumbar.',
    normativeRef: 'Colaboración TCAE en Punciones Diagnósticas SAS'
  },

  // TEMA 26 (Salud Mental en Andalucía D. 77/2008)
  {
    id: 'q-mb3-t26-01',
    topicId: 26,
    epigraphId: 'T26-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Internamiento Involuntario',
    difficulty: 'oposicion_sas',
    statement: 'Conforme al artículo 763 de la Ley de Enjuiciamiento Civil aplicable en las Unidades de Hospitalización de Salud Mental (UHSM) del SAS, cuando por razones de urgencia se produce un internamiento involuntario sin autorización judicial previa, ¿en qué plazo máximo debe comunicarlo el responsable del centro al Tribunal y en qué plazo debe ratificarlo o no el Juez?',
    options: [
      'Comunicar al Juez cuanto antes y, en todo caso, dentro del plazo de 24 HORAS; y el Juez resolverá sobre su ratificación en el plazo máximo de 72 HORAS desde que el internamiento llegue a conocimiento del tribunal.',
      'Comunicar al mes y ratificar al año.',
      'No requiere comunicación judicial si firma un familiar.',
      'Comunicar a los 15 días hábiles.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La privación de libertad asistencial urgente exige doble garantía judicial estricta (Art. 763.1 LEC): comunicación del hospital al Juzgado en <= 24 horas y auto judicial de ratificación (previa audiencia y dictamen forense) en <= 72 horas.',
    explanationDistractors: 'Ni siquiera la firma de los familiares suple la obligatoria autorización/ratificación judicial en un ingreso involuntario.',
    normativeRef: 'Art. 763 Ley 1/2000 Enjuiciamiento Civil / Decreto 77/2008'
  },
  {
    id: 'q-mb3-t26-02',
    topicId: 26,
    epigraphId: 'T26-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Dispositivos D. 77/2008',
    difficulty: 'intermedio',
    statement: 'Dentro de los dispositivos del Decreto 77/2008 del SAS, diferencie el «Hospital de Día de Salud Mental (HDSM)» de la «Comunidad Terapéutica de Salud Mental (CTSM)»:',
    options: [
      'El HDSM es un dispositivo de hospitalización PARCIAL diurna (el paciente vuelve a dormir a su domicilio), mientras que la CTSM es un dispositivo RESIDENCIAL sanitario intensivo temporal (24 h) para pacientes con Trastorno Mental Grave complejo.',
      'El HDSM es para estancias perpetuas de ancianos sanos y la CTSM es una consulta telefónica.',
      'Ambos son pisos tutelados no sanitarios pertenecientes a empresas privadas.',
      'La CTSM es la puerta de entrada desde Atención Primaria.'
    ],
    correctIndex: 0,
    explanationCorrect: 'HDSM = hospitalización parcial intensiva; CTSM = ingreso residencial sanitario temporal de media/larga estancia para TMG; UHSM = ingreso completo breve de crisis agudas en Hospital General; USMC = puerta de entrada.',
    explanationDistractors: 'Los pisos supervisados y casas hogar no sanitarias dependen de FAISEM.',
    normativeRef: 'Arts. 4, 9 y 10 Decreto 77/2008 SAS'
  },
  {
    id: 'q-mb3-t26-03',
    topicId: 26,
    epigraphId: 'T26-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Prevención Suicidio UHSM',
    difficulty: 'avanzado',
    statement: 'En una Unidad de Hospitalización de Salud Mental (UHSM) atiende a un paciente ingresado por depresión mayor grave con ideación autolítica que acaba de iniciar tratamiento antidepresivo hace 10 días y hoy parece algo más activo físicamente. ¿Qué precaución debe extremar el TCAE?',
    options: [
      'Confiarse y retirar toda vigilancia porque «quien verbalizó ideas de suicidio nunca lo intenta» y ya está curado.',
      'Mantener máxima vigilancia y control ambiental (ausencia de cordones/objetos cortantes y comprobación de deglución real de la medicación oral), ya que al inicio de la mejoría motora persiste el riesgo elevado de paso al acto suicida.',
      'Dejarle acumular los comprimidos de la semana en su mesilla para fomentar su autonomía.',
      'Aislarlo a oscuras sin comunicación.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La disociación inicial entre la recuperación de la energía psicomotora y la persistencia del ánimo depresivo constituye una ventana crítica clásica de riesgo suicida, exigiendo control ambiental y verificar que traga la medicación.',
    explanationDistractors: 'El mito de que «el que avisa no lo hace» es falso y peligroso en clínica.',
    normativeRef: 'Protocolo Prevención Conducta Suicida SSPA'
  },

  // TEMA 27 (Geriatría y Úlceras por Presión)
  {
    id: 'q-mb3-t27-01',
    topicId: 27,
    epigraphId: 'T27-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Zonas UPP',
    difficulty: 'intermedio',
    statement: 'Relacione correctamente cada posición del paciente con sus localizaciones anatómicas más vulnerables para el desarrollo de Úlceras por Presión (UPP):',
    options: [
      'Decúbito supino: sacro y talones (y occipucio en niños); Decúbito lateral: trocánter mayor, maléolos y oreja; Decúbito prono: rodillas, dedos pies, mamas/genitales y mejilla; Sedestación: tuberosidades isquiáticas.',
      'Decúbito supino: rodillas y pechos; Decúbito prono: sacro y occipucio.',
      'Sedestación: punta de la nariz y frente.',
      'Decúbito lateral: únicamente el ombligo.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Asociación anatómica fija de examen: Supino -> Sacro/Talones/Escápulas/Occipucio; Lateral -> Trocánter/Maléolos/Cóndilos/Acromion/Oreja; Prono -> Rótulas/Dedos pies/Mamas-Genitales/Crestas ilíacas; Silla -> Isquion.',
    explanationDistractors: 'En adultos hospitalizados las dos localizaciones globales más frecuentes son sacro y talones.',
    normativeRef: 'Guía Prevención y Tratamiento UPP del SAS'
  },
  {
    id: 'q-mb3-t27-02',
    topicId: 27,
    epigraphId: 'T27-EP2',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Escara Negra No Estadiable',
    difficulty: 'oposicion_sas',
    statement: 'Si una lesión por presión en el sacro presenta su lecho completamente cubierto por una placa necrótica negra y dura («escara») o tejido grueso desvitalizado amarillo («esfacelos») que impide ver la profundidad real, ¿cómo se clasifica según GNEAUPP y qué excepción rige en el talón?',
    options: [
      'Se clasifica como Categoría I leve.',
      'Se clasifica como «No estadiable / Sin clasificar» hasta que se retire la escara/esfacelos (será III o IV); CON LA EXCEPCIÓN de las escaras secas y estables en el TALÓN isquémico sin edema, fluctuación ni infección, que NO deben desbridarse porque actúan como cobertura biológica natural.',
      'Se clasifica como flictena superficial Categoría II.',
      'Nunca se registran en Diraya las escaras negras.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Según GNEAUPP y la Guía del SAS, si el fondo está tapado por escara/esfacelo es No Estadiable hasta limpiar el lecho; pero la escara seca estable en talón sin signos de infección no se corta/desbrida.',
    explanationDistractors: 'Pregunta de nivel alto que diferencia a los opositores mejor preparados.',
    normativeRef: 'Documento Técnico II GNEAUPP / Guía UPP SAS'
  },
  {
    id: 'q-mb3-t27-03',
    topicId: 27,
    epigraphId: 'T27-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Escalas Geriátricas Pfeiffer y Yesavage',
    difficulty: 'intermedio',
    statement: 'Dentro de la Valoración Geriátrica Integral en Atención Primaria y Hospitalaria del SAS, ¿qué evalúan específicamente el Cuestionario de Pfeiffer (SPMSQ) y la Escala de Yesavage (GDS)?',
    options: [
      'Pfeiffer es un cribado rápido de deterioro COGNITIVO de 10 preguntas (contabiliza el número de errores) y Yesavage es la escala específica de cribado de DEPRESIÓN geriátrica.',
      'Pfeiffer mide la fuerza muscular de las piernas y Yesavage el riesgo de úlceras.',
      'Ambas miden la continencia urinaria en niños.',
      'Pfeiffer mide la sobrecarga de la cuidadora y Yesavage las actividades instrumentales.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Pfeiffer (10 ítems, cuenta errores -> deterioro cognitivo) junto al MEC de Lobo; Yesavage = depresión en ancianos; Zarit = sobrecarga cuidadora; Barthel/Katz = ABVD; Lawton-Brody = AIVD.',
    explanationDistractors: 'Tener claro el mapa de las 6 escalas geriátricas asegura al menos 1 o 2 preguntas limpias en el examen.',
    normativeRef: 'PAI Atención Personas Mayores SSPA'
  },

  // TEMA 28 (Materno-Infantil)
  {
    id: 'q-mb3-t28-01',
    topicId: 28,
    epigraphId: 'T28-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Aplicando la «Regla de Naegele» para estimar la Fecha Probable de Parto (FPP = Primer día de la Fecha de Última Regla + 7 días - 3 meses) en una gestante con ciclos regulares cuya última menstruación comenzó el 10 de septiembre, ¿cuál será su FPP aproximada?',
    options: [
      'El 17 de junio del año siguiente.',
      'El 3 de diciembre del mismo año.',
      'El 10 de septiembre del año siguiente.',
      'El 17 de diciembre del mismo año.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Día: 10 + 7 = 17. Mes: Septiembre (mes 9) - 3 meses = Junio (mes 6) del año siguiente -> 17 de junio.',
    explanationDistractors: 'Se considera parto a término el que ocurre entre las semanas 37 y 42 de gestación.',
    normativeRef: 'PAI Embarazo, Parto y Puerperio SSPA'
  },
  {
    id: 'q-mb3-t28-02',
    topicId: 28,
    epigraphId: 'T28-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Profilaxis Neonatal',
    difficulty: 'intermedio',
    statement: '¿Para prevenir qué patología grave del recién nacido se administra sistemáticamente tras el nacimiento una dosis intramuscular de Vitamina K (fitomenadiona), y qué posición al dormir previene el Síndrome de Muerte Súbita del Lactante?',
    options: [
      'Vitamina K para prevenir la enfermedad hemorrágica del recién nacido; y dormir SIEMPRE en decúbito SUPINO (boca arriba) sobre colchón firme.',
      'Vitamina K para prevenir la conjuntivitis gonocócica; y dormir boca abajo (decúbito prono) sobre almohada blanda.',
      'Vitamina K para prevenir la caries; y dormir sentado.',
      'La vitamina K está contraindicada en recién nacidos.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El intestino estéril del neonato aún no sintetiza vitamina K suficiente para los factores de coagulación hepáticos. Para la conjuntivitis neonatal (profilaxis de Credé) se aplica pomada oftálmica antibiótica (eritromicina). Dormir en supino ha reducido drásticamente la muerte súbita.',
    explanationDistractors: 'Dormir en decúbito prono es el principal factor postural de riesgo modificable de muerte súbita del lactante.',
    normativeRef: 'Atención Inmediata al Recién Nacido SSPA'
  },
  {
    id: 'q-mb3-t28-03',
    topicId: 28,
    epigraphId: 'T28-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Meconio y Peso RN',
    difficulty: 'basico',
    statement: '¿Cómo se denomina la primera deposición viscosa negro-verdosa del recién nacido que debe expulsarse en las primeras 24-48 horas, y qué porcentaje de pérdida fisiológica de peso se considera normal durante los primeros días de vida?',
    options: [
      'Se denomina Meconio; y es fisiológica una pérdida de hasta el 7 % - 10 % del peso al nacer (que se recupera hacia los 10-14 días).',
      'Se denomina Vérnix caseosa; y es normal que pierda el 40 % de su peso.',
      'Se denomina Lanugo; y nunca debe perder ni un gramo.',
      'Se denomina Loquio blanco.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El meconio son las primeras heces estériles fetales. La vérnix caseosa es el unto sebáceo blanquecino protector de la piel y el lanugo es el vello fino fetal.',
    explanationDistractors: 'Una pérdida >10 % del peso neonatal alerta sobre ingesta insuficiente o deshidratación.',
    normativeRef: 'Cuidados Neonatales TCAE'
  },

  // TEMA 29 (Cuidados Paliativos, Duelo y Post-Mortem)
  {
    id: 'q-mb3-t29-01',
    topicId: 29,
    epigraphId: 'T29-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS SECPAL y Sedación Paliativa',
    difficulty: 'oposicion_sas',
    statement: 'Diferencie con rigor clínico y ético la «Sedación Paliativa» de la eutanasia, e indique cuál es el efecto adverso más constante de la morfina que NO desarrolla tolerancia y requiere profilaxis desde el inicio:',
    options: [
      'La sedación paliativa disminuye deliberadamente el nivel de consciencia en la medida necesaria para aliviar un SÍNTOMA REFRACTARIO intolerable con consentimiento, buscando aliviar el sufrimiento y no provocar la muerte; y el efecto secundario constante de los opioides es el ESTREÑIMIENTO.',
      'La sedación paliativa administra cloruro potásico letal para provocar parada cardíaca instantánea; y la morfina produce siempre diarrea líquida.',
      'La sedación paliativa está prohibida en la Ley 2/2010 de Andalucía.',
      'La morfina tiene techo analgésico a los 10 mg/día.'
    ],
    correctIndex: 0,
    explanationCorrect: 'En la sedación paliativa (garantizada por la Ley 2/2010 en Andalucía) la intención es aliviar un síntoma refractario con fármacos sedantes titulados (ej. midazolam). Mientras que náuseas o somnolencia inicial por morfina crean tolerancia en días, el estreñimiento persiste siempre exigiendo laxantes profilácticos.',
    explanationDistractors: 'La morfina es un agonista puro sin techo analgésico (su dosis se ajusta al dolor y tolerancia).',
    normativeRef: 'Ley 2/2010 Andalucía / Guía Cuidados Paliativos SECPAL'
  },
  {
    id: 'q-mb3-t29-02',
    topicId: 29,
    epigraphId: 'T29-EP1',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS TCAE Cuidados Agonía',
    difficulty: 'intermedio',
    statement: 'Un paciente oncológico en situación de últimos días (agonía) respira con la boca abierta presentando intensa sequedad bucal (xerostomía) y estertores húmedos faríngeos, estando somnoliento con disfagia severa. ¿Qué cuidados debe realizar el TCAE?',
    options: [
      'Forzarle a beber un vaso entero de agua con pajita en decúbito supino plano y aspirar vigorosamente la tráquea cada 10 minutos.',
      'Colocarlo en decúbito lateral/semiprono cómodo, realizar cuidados bucales frecuentes humedeciendo labios y mucosa oral con gasas/bastoncillos húmedos fríos (manzanilla-limón/agua) e hidratación labial, tranquilizando y acompañando a la familia en habitación individual.',
      'Dejar de entrar en la habitación durante todo el turno.',
      'Realizar cambios posturales bruscos cada hora aunque le provoquen intenso dolor.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En situación de últimos días la prioridad absoluta es el confort: cuidados locales frecuentes de la boca seca (que alivian la sensación de sed sin riesgo de broncoaspiración) y posición lateral que reduce el ruido de los estertores.',
    explanationDistractors: 'Se suspenden intervenciones fútiles o dolorosas que perturben una muerte serena.',
    normativeRef: 'PAI Cuidados Paliativos SSPA'
  },
  {
    id: 'q-mb3-t29-03',
    topicId: 29,
    epigraphId: 'T29-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En el ámbito de la comunicación en cuidados paliativos, cuando los familiares solicitan al equipo sanitario que oculte al paciente capaz toda información veraz sobre su diagnóstico o pronóstico terminal («no le digáis lo que tiene que se va a hundir»), ¿cómo se denomina este fenómeno?',
    options: [
      'Consentimiento informado delegado.',
      'Conspiración o Pacto de Silencio.',
      'Duelo anticipado resuelto.',
      'Asertividad empática.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Pacto o Conspiración de Silencio nace del miedo protector de la familia pero aísla emocionalmente al paciente y vulnera su titularidad a la información (Art. 5 Ley 41/2002) si él desea conocer su situación.',
    explanationDistractors: 'Se aborda acogiendo los temores familiares y explorando con delicadeza cuánto y cómo quiere saber el propio paciente ("verdad soportable").',
    normativeRef: 'Comunicación en Cuidados Paliativos SSPA'
  }
];
