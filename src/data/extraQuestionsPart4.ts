import { QuestionItem } from '../types/domain';

export const EXTRA_QUESTIONS_PART4: QuestionItem[] = [
  {
    id: 'q-mb4-01',
    topicId: 1,
    epigraphId: 'T01-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Reforma Constitucional',
    difficulty: 'avanzado',
    statement: 'Según el artículo 167 de la Constitución Española (procedimiento ordinario de reforma), una vez aprobada la reforma por las Cortes Generales, será sometida a referéndum para su ratificación:',
    options: [
      'Obligatoriamente en todos los casos sin excepción.',
      'Cuando así lo soliciten, dentro de los 15 días siguientes a su aprobación, una décima parte (1/10) de los miembros de cualquiera de las Cámaras.',
      'Solo si lo pide el Gobierno por decreto.',
      'Nunca cabe referéndum en el artículo 167.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En la vía ordinaria del Art. 167 el referéndum es facultativo: solo se celebra si lo solicita 1/10 de Diputados o de Senadores dentro de los 15 días siguientes a su aprobación (en la vía agravada del Art. 168 el referéndum sí es siempre obligatorio).',
    explanationDistractors: 'Por eso las reformas de 1992, 2011 y 2024 no necesitaron referéndum al no solicitarlo 1/10 de ninguna Cámara.',
    normativeRef: 'Art. 167.3 CE 1978'
  },
  {
    id: 'q-mb4-02',
    topicId: 1,
    epigraphId: 'T01-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Estados Art. 55 CE',
    difficulty: 'oposicion_sas',
    statement: 'Conforme al artículo 55.1 de la Constitución Española, determinados derechos fundamentales pueden ser suspendidos cuando se acuerde la declaración de:',
    options: [
      'Estado de alarma únicamente.',
      'Estado de excepción o de sitio en los términos previstos en la Constitución (nunca en el estado de alarma, que solo permite limitar pero no suspender derechos).',
      'Vacaciones parlamentarias de agosto.',
      'Alerta meteorológica naranja.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 55.1 CE solo autoriza la suspensión propiamente dicha de derechos fundamentales enumerados bajo los estados de excepción o de sitio (regulándose los tres estados en el Art. 116 CE y LO 4/1981).',
    explanationDistractors: 'En el estado de alarma no cabe suspensión de derechos fundamentales (doctrina reiterada del Tribunal Constitucional).',
    normativeRef: 'Art. 55.1 CE 1978'
  },
  {
    id: 'q-mb4-03',
    topicId: 2,
    epigraphId: 'T02-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Símbolos Andalucía',
    difficulty: 'basico',
    statement: 'Según el artículo 3 del Estatuto de Autonomía para Andalucía (LO 2/2007), ¿qué leyenda figura en el escudo propio de Andalucía y qué día se celebra el Día de Andalucía?',
    options: [
      '«Plus Ultra»; 12 de octubre.',
      '«Andalucía por sí, para España y la Humanidad»; el 28 de febrero.',
      '«Libertad, Igualdad, Fraternidad»; el 20 de marzo.',
      '«Tanto monta»; el 6 de diciembre.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 3.2 y 3.4 LO 2/2007 recoge el escudo con la figura de Hércules entre dos columnas y dos leones con dicha leyenda (acordada en la Asamblea de Ronda de 1918) y fija el Día de Andalucía el 28 de febrero.',
    explanationDistractors: 'El 20 de marzo de 2007 es la fecha de publicación y entrada en vigor de la LO 2/2007.',
    normativeRef: 'Art. 3 LO 2/2007'
  },
  {
    id: 'q-mb4-04',
    topicId: 2,
    epigraphId: 'T02-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Conforme al artículo 118 del Estatuto de Autonomía para Andalucía, ¿quién elige y quién nombra a la persona titular de la Presidencia de la Junta de Andalucía?',
    options: [
      'La elige directamente el Rey y la nombra el Presidente del Gobierno.',
      'Es elegida por el Parlamento de Andalucía de entre sus miembros y nombrada por el Rey.',
      'La elige el Consejo de Gobierno entre personas ajenas al Parlamento.',
      'La elige el Tribunal Superior de Justicia de Andalucía.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Debe tener condición previa de Diputado/a del Parlamento de Andalucía, ser investida por el Parlamento y nombrada por Real Decreto del Rey.',
    explanationDistractors: 'Es requisito indispensable ser miembro del Parlamento andaluz para ser candidato a la Presidencia.',
    normativeRef: 'Art. 118 LO 2/2007'
  },
  {
    id: 'q-mb4-05',
    topicId: 3,
    epigraphId: 'T03-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Consejo Interterritorial',
    difficulty: 'intermedio',
    statement: 'Según la Ley 14/1986 General de Sanidad y la Ley 16/2003 de cohesión y calidad, el órgano permanente de coordinación, cooperación, comunicación e información de los Servicios de Salud entre ellos y con la Administración del Estado es:',
    options: [
      'El Consejo Interterritorial del Sistema Nacional de Salud (CISNS).',
      'La Junta de Enfermería de cada hospital.',
      'El Colegio Oficial de Farmacéuticos.',
      'La Inspección Médica provincial.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El CISNS reúne al titular del Ministerio de Sanidad y a los Consejeros competentes en sanidad de todas las Comunidades Autónomas.',
    explanationDistractors: 'Conoce y acuerda criterios sobre cartera común de servicios, calendario común vacunal y cohesión del SNS.',
    normativeRef: 'Art. 47 Ley 14/1986 y Ley 16/2003'
  },
  {
    id: 'q-mb4-06',
    topicId: 3,
    epigraphId: 'T03-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Financiación SSPA',
    difficulty: 'intermedio',
    statement: 'Conforme a la Ley 2/1998 de Salud de Andalucía, la asistencia sanitaria pública en Andalucía a través del SSPA tiene carácter:',
    options: [
      'Universal y financiada fundamentalmente mediante recursos públicos/presupuestos públicos (con equidad y superación de desigualdades territoriales y sociales).',
      'Privado lucrativo reservado únicamente a mayores de 65 años.',
      'Beneficencia municipal graciable sin derechos subjetivos.',
      'Exclusivo para nacidos en capitales de provincia.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Art. 2 de la Ley 2/1998 consagra la universalización y equidad en los niveles de salud e igualdad efectiva en las condiciones de acceso al SSPA.',
    explanationDistractors: 'Superó definitivamente los antiguos sistemas de beneficencia.',
    normativeRef: 'Art. 2 Ley 2/1998'
  },
  {
    id: 'q-mb4-07',
    topicId: 4,
    epigraphId: 'T04-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Zona Básica Salud',
    difficulty: 'basico',
    statement: 'Según el artículo 5 del Decreto 197/2007 del SAS, el marco territorial elemental para la prestación de la atención primaria de salud, de acceso directo de la población, se denomina:',
    options: [
      'Zona Básica de Salud (ZBS).',
      'Región Sanitaria Transfronteriza.',
      'Centro Periférico de Especialidades.',
      'Comunidad Terapéutica.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La ZBS es el marco territorial elemental de Atención Primaria, mientras que el Distrito de Atención Primaria es la estructura organizativa superior de planificación y gestión que agrupa varias ZBS.',
    explanationDistractors: 'Distinción literal entre Art. 5 (ZBS) y Art. 10 (Distrito AP) del Decreto 197/2007.',
    normativeRef: 'Art. 5 Decreto 197/2007'
  },
  {
    id: 'q-mb4-08',
    topicId: 4,
    epigraphId: 'T04-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'intermedio',
    statement: '¿En cuántas Delegaciones Territoriales provinciales se organiza periféricamente en Andalucía la Consejería competente en materia de sanidad?',
    options: [
      'En 8 Delegaciones Territoriales (una en cada una de las ocho provincias andaluzas).',
      'En 2 únicas delegaciones (Andalucía Oriental y Occidental).',
      'En 50 delegaciones comarcales.',
      'No existen Delegaciones Territoriales en Andalucía.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La organización territorial periférica de la Consejería cuenta con una Delegación Territorial competente en sanidad en cada una de las 8 provincias de Andalucía.',
    explanationDistractors: 'Ejercen autoridad sanitaria provincial, inspección y salud pública periférica.',
    normativeRef: 'Decreto 189/2026 y Ley 9/2007 LAJA'
  },
  {
    id: 'q-mb4-09',
    topicId: 5,
    epigraphId: 'T05-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En la Ley Orgánica 3/2018 (LOPDGDD, Título X de garantía de los derechos digitales), el derecho de las personas trabajadoras y empleadas públicas a no responder comunicaciones laborales fuera de su tiempo de trabajo legal o convencionalmente establecido, garantizando el respeto a su tiempo de descanso, permisos y vacaciones, se denomina:',
    options: [
      'Derecho al olvido en buscadores.',
      'Derecho a la desconexión digital en el ámbito laboral (Art. 88 LOPDGDD).',
      'Derecho de portabilidad clínica.',
      'Derecho de rectificación registral.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 88 de la LO 3/2018 consagra expresamente el derecho a la desconexión digital para empleados privados y públicos.',
    explanationDistractors: 'El Título X de la LOPDGDD (Arts. 87-91) regula los derechos digitales en el entorno laboral.',
    normativeRef: 'Art. 88 LO 3/2018 LOPDGDD'
  },
  {
    id: 'q-mb4-10',
    topicId: 6,
    epigraphId: 'T06-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Art. 21 LPRL',
    difficulty: 'intermedio',
    statement: 'Según el artículo 21 de la Ley 31/1995 de Prevención de Riesgos Laborales, cuando los trabajadores estén o puedan estar expuestos a un «riesgo grave e inminente» con ocasión de su trabajo:',
    options: [
      'Tienen prohibido dejar su puesto bajo pena de despido aunque exista peligro mortal inmediato.',
      'El trabajador tendrá derecho a interrumpir su actividad y, si fuera necesario, abandonar de inmediato el lugar de trabajo, sin que pueda sufrir perjuicio alguno por ello (salvo mala fe o negligencia grave).',
      'Deben esperar 20 días hábiles a que resuelva por escrito el Consejo de Transparencia.',
      'Solo pueden abandonar el edificio si pagan una fianza.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 21.2 y 21.4 LPRL protege al trabajador que interrumpe su tarea y abandona el lugar ante peligro grave e inminente para su vida o salud.',
    explanationDistractors: 'Definido en el Art. 4.4 como aquel probable racionalmente en un futuro inmediato que suponga daño grave.',
    normativeRef: 'Art. 21 Ley 31/1995'
  },
  {
    id: 'q-mb4-11',
    topicId: 7,
    epigraphId: 'T07-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Acoso Ley 12/2007',
    difficulty: 'intermedio',
    statement: 'Diferencie «Acoso sexual» de «Acoso por razón de sexo» conforme al artículo 3 de la Ley 12/2007 de Igualdad de Género en Andalucía (y Art. 7 LO 3/2007):',
    options: [
      'El acoso sexual exige un comportamiento verbal, no verbal o físico de ÍNDOLE SEXUAL, mientras que el acoso por razón de sexo es cualquier comportamiento realizado EN FUNCIÓN DEL SEXO de una persona (ej. hostigarla por quedarse embarazada o pedir reducción por guarda legal) con el propósito o efecto de atentar contra su dignidad.',
      'Ambos requieren contacto físico violento fuera del trabajo.',
      'El acoso por razón de sexo no constituye discriminación legal.',
      'Solo existe acoso si se prolonga más de 5 años.'
    ],
    correctIndex: 0,
    explanationCorrect: 'En ambos se atenta contra la dignidad creando un entorno intimidatorio, degradante u ofensivo, diferenciándose en el carácter sexual (acoso sexual) frente a la motivación ligada al sexo/género/maternidad sin contenido sexual (acoso por razón de sexo).',
    explanationDistractors: 'Ambos tienen consideración legal expresa de actos discriminatorios.',
    normativeRef: 'Art. 3.5 y 3.6 Ley 12/2007'
  },
  {
    id: 'q-mb4-12',
    topicId: 8,
    epigraphId: 'T08-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Servicios Especiales',
    difficulty: 'oposicion_sas',
    statement: 'Según el artículo 64 de la Ley 55/2003 del Estatuto Marco, el personal estatutario fijo declarado en situación administrativa de «Servicios Especiales» (por ejemplo, al ser elegido Diputado o designado miembro del Consejo de Gobierno):',
    options: [
      'Pierde toda su antigüedad y su plaza sale a oposición libre al día siguiente.',
      'Tendrá derecho al cómputo de tiempo a efectos de antigüedad (trienios) y carrera, en su caso, al percibo de trienios y a la RESERVA de la misma plaza y localidad que ocupaba.',
      'Debe solicitar reingreso sin reserva de localidad y permanecer mínimo 2 años fuera.',
      'Pasa a situación de suspensión firme de funciones.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Servicios Especiales (Art. 64 Ley 55/2003) es la situación privilegiada por desempeño de cargos públicos representativos o misiones internacionales (>6 meses): computa trienios/carrera y conserva reserva de la misma plaza y localidad.',
    explanationDistractors: 'No confundir con la excedencia voluntaria por interés particular (que no computa antigüedad ni reserva plaza).',
    normativeRef: 'Art. 64 Ley 55/2003'
  },
  {
    id: 'q-mb4-13',
    topicId: 9,
    epigraphId: 'T09-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Alta Voluntaria y Forzosa',
    difficulty: 'avanzado',
    statement: 'Conforme al artículo 21 de la Ley 41/2002 de autonomía del paciente, si un paciente hospitalizado capaz NO acepta el tratamiento prescrito (no existiendo riesgo para la salud pública) y además SE NIEGA A FIRMAR el documento de alta voluntaria, ¿qué puede hacer la Dirección del centro?',
    options: [
      'Atarlo a la cama indefinidamente para operarlo a la fuerza.',
      'La Dirección del centro, a propuesta del médico responsable, podrá disponer el ALTA FORZOSA (salvo que existan otros tratamientos alternativos, aunque tengan carácter paliativo, y el paciente manifieste querer recibirlos en el centro).',
      'Denunciar a los TCAE de la planta.',
      'Cerrar toda la planta de hospitalización.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El Art. 21 Ley 41/2002 regula este supuesto exacto: si rechaza el tratamiento se le propone firmar el alta voluntaria; si se niega a firmarla, la Dirección puede disponer el alta forzosa, pero NUNCA se dará el alta forzosa si existen tratamientos alternativos (incluso paliativos) que el paciente sí acepta recibir.',
    explanationDistractors: 'Si existiera riesgo para la salud pública, en cambio, prima el interés colectivo comunicándolo al juez en <=24 h.',
    normativeRef: 'Art. 21 Ley 41/2002'
  },
  {
    id: 'q-mb4-14',
    topicId: 10,
    epigraphId: 'T10-EP3',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: 'Cuando desde una cuenta de correo corporativo del SAS es necesario enviar un aviso informativo simultáneo a varios destinatarios ciudadanos externos que no guardan relación entre sí, ¿qué campo debe utilizarse para proteger la confidencialidad de sus direcciones electrónicas?',
    options: [
      'El campo público «Para» dejando visibles todos los correos personales.',
      'El campo «CCO» (Con Copia Oculta).',
      'Publicar la lista de correos en redes sociales.',
      'Reenviarlo primero al correo personal gratuito del trabajador.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Exponer en abierto («Para» o «CC») las direcciones de correo personal de múltiples pacientes/ciudadanos constituye una brecha de confidencialidad sancionada reiteradamente en protección de datos; debe emplearse siempre CCO (Copia Oculta).',
    explanationDistractors: 'Tampoco está permitido el reenvío automático del correo corporativo a cuentas privadas externas.',
    normativeRef: 'Código de Conducta TIC SAS / RGPD'
  },
  {
    id: 'q-mb4-15',
    topicId: 12,
    epigraphId: 'T12-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Medicamentos Alto Riesgo',
    difficulty: 'intermedio',
    statement: 'Dentro de las prácticas seguras de la Estrategia para la Seguridad del Paciente del SSPA sobre «Medicamentos de Alto Riesgo (MAR)», ¿qué electrolito intravenoso concentrado debe retirarse de los botiquines generales de las plantas de hospitalización por riesgo mortal de parada cardíaca si se inyecta sin diluir por error?',
    options: [
      'El Cloruro Potásico concentrado intravenoso (KCl).',
      'El suero fisiológico isotónico al 0,9 %.',
      'El agua bidestilada para humidificadores.',
      'La manzanilla en infusión oral.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La retirada y control estricto de ampollas de Cloruro Potásico (KCl) concentrado de los stocks generales de planta (junto al etiquetado de insulinas, anticoagulantes, opioides y metotrexato oral semanal) es una recomendación mundial de la OMS y del Observatorio de Seguridad del Paciente del SSPA.',
    explanationDistractors: 'La inyección IV directa en bolo de KCl concentrado provoca parada cardíaca letal inmediata.',
    normativeRef: 'Prácticas Seguras MAR — Estrategia Seguridad Paciente SSPA'
  },
  {
    id: 'q-mb4-16',
    topicId: 13,
    epigraphId: 'T13-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Vacunación Hepatitis B Sanitarios',
    difficulty: 'intermedio',
    statement: 'En prevención primaria de riesgos biológicos del personal TCAE, tras completar la pauta vacunal frente al Virus de la Hepatitis B (VHB), ¿a partir de qué título sérico de anticuerpos anti-HBs se considera que el trabajador ha respondido y está inmunoprotegido?',
    options: [
      '0 mUI/ml.',
      'Título de anti-HBs >= 10 mUI/ml (medido 1-2 meses tras la última dosis).',
      'Solo si supera 50.000 mUI/ml.',
      'No existe vacuna frente a la Hepatitis B, solo frente a la Hepatitis C.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Un nivel de anticuerpos frente al antígeno de superficie (anti-HBs) >= 10 mUI/ml certifica respuesta protectora frente al VHB. (Recuerda la trampa inversa: existe vacuna eficaz frente a Hepatitis A y B, pero NO existe vacuna comercial frente a Hepatitis C).',
    explanationDistractors: 'Afirmar que existe vacuna preventiva frente al VHC es un distractor clásico de test.',
    normativeRef: 'Protocolos Vigilancia Salud Biológica SNS / SAS'
  },
  {
    id: 'q-mb4-17',
    topicId: 13,
    epigraphId: 'T13-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Según el Reglamento europeo CLP de clasificación, etiquetado y envasado de sustancias químicas peligrosas usadas en hospitales, ¿qué indican en la ficha de datos de seguridad y etiqueta las «Frases H» y los «Consejos P»?',
    options: [
      'H (Hazard): Indicaciones de peligro; P (Precautionary): Consejos de prudencia.',
      'H: Hora de compra; P: Precio en euros.',
      'H: Hospital de destino; P: Planta de almacén.',
      'Ya no se etiquetan los envases químicos.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El Reglamento CLP sustituyó las antiguas frases R y S por Indicaciones de Peligro H y Consejos de Prudencia P, junto a pictogramas en rombo blanco con borde rojo.',
    explanationDistractors: 'Nunca se deben trasvasar productos químicos sin conservar su etiquetado CLP íntegro.',
    normativeRef: 'Reglamento (CE) 1272/2008 CLP'
  },
  {
    id: 'q-mb4-18',
    topicId: 14,
    epigraphId: 'T14-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Secreto Profesional Límites',
    difficulty: 'intermedio',
    statement: '¿En cuál de los siguientes supuestos el profesional sanitario está legalmente eximido de guardar silencio e incluso OBLIGADO a comunicar la información a la autoridad competente?',
    options: [
      'Cuando un periodista de televisión llama al control de enfermería preguntando por un famoso ingresado.',
      'Ante Enfermedades de Declaración Obligatoria (EDO / riesgo para la salud pública) o ante indicios de delito público / maltrato infantil o violencia de género mediante el correspondiente parte al Juzgado.',
      'Cuando un vecino pregunta en el supermercado qué enfermedad tiene su compañero de portal.',
      'Cuando finaliza su contrato temporal de verano.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La salud pública colectiva (vigilancia epidemiológica EDO) y la protección de víctimas / deber legal de comunicación judicial de lesiones constituyen límites legales expresos al secreto profesional.',
    explanationDistractors: 'Frente a prensa, curiosos o terceros no autorizados el deber de reserva es absoluto.',
    normativeRef: 'Excepciones Legales al Secreto Profesional'
  },
  {
    id: 'q-mb4-19',
    topicId: 15,
    epigraphId: 'T15-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Lavado Quirúrgico Manos',
    difficulty: 'intermedio',
    statement: 'Durante el lavado o antisepsia quirúrgica de manos y antebrazos (de 2 a 5 minutos), ¿en qué posición deben mantenerse siempre las manos respecto a los codos durante el aclarado y secado?',
    options: [
      'Las manos colgando hacia abajo por debajo de la cintura para que el agua del codo escurra hacia los dedos.',
      'Las manos SIEMPRE más altas que los codos (antebrazos verticales), para que el agua escurra desde la zona más limpia (manos) hacia la menos limpia (codos) sin recontaminar los dedos.',
      'Metidas en los bolsillos de la bata.',
      'Apoyadas sobre el borde del lavabo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En el lavado quirúrgico las manos son el extremo más limpio: mantenerlas siempre por encima del nivel de los codos garantiza que el agua arrastre por gravedad hacia los codos y nunca a la inversa.',
    explanationDistractors: 'Los grifos quirúrgicos se accionan por codo, pedal o célula fotoeléctrica, jamás con las manos limpias.',
    normativeRef: 'Protocolo Bloque Quirúrgico e Higiene de Manos OMS'
  },
  {
    id: 'q-mb4-20',
    topicId: 15,
    epigraphId: 'T15-EP1',
    type: 'concepto_gemelo',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: 'En la cadena epidemiológica hospitalaria, ¿qué diferencia una «infección endógena» de una «infección exógena o cruzada»?',
    options: [
      'La endógena está causada por microorganismos de la propia flora comensal del paciente (al bajar sus defensas o traslocarse a zonas estériles), mientras que la exógena procede de una fuente externa al paciente (manos del personal, instrumental u otro enfermo).',
      'La endógena se adquiere fuera del país y la exógena en el domicilio.',
      'Ambas las transmiten únicamente los mosquitos.',
      'Las infecciones endógenas solo ocurren en personas sanas no ingresadas.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Endógena = reservorio en el propio paciente (ej. E. coli intestinal que coloniza su propia vía urinaria); Exógena/cruzada = transmitida desde fuente exterior.',
    explanationDistractors: 'Las manos del personal son el principal vehículo de transmisión exógena cruzada.',
    normativeRef: 'Cadena Epidemiológica IRAS'
  },
  {
    id: 'q-mb4-21',
    topicId: 16,
    epigraphId: 'T16-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Derrame Sangre Lejía',
    difficulty: 'intermedio',
    statement: 'Para inactivar y recoger de forma segura un derrame accidental de sangre en el suelo de una sala de extracciones, ¿qué desinfectante y concentración suele recomendarse aplicar sobre el material absorbente antes de retirarlo?',
    options: [
      'Agua destilada sola sin ningún desinfectante.',
      'Solución de hipoclorito sódico (lejía diluida recientemente a ~1:10 -> 5.000 - 10.000 ppm de cloro libre), dejando actuar unos 10 minutos con guantes antes de retirar al grupo biosanitario y fregar.',
      'Vaselina líquida estéril.',
      'Suero glucosado al 5 %.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Ante derrames con alta carga orgánica hemática se emplea hipoclorito sódico a alta concentración (dilución 1:10 de lejía estándar = ~5.000 ppm) sobre celulosa absorbente antes de recoger y limpiar.',
    explanationDistractors: 'Recuerda siempre preparar las diluciones de lejía con agua FRÍA (el agua caliente evapora el cloro activo) y no mezclarla nunca con amoníaco ni ácidos (libera gas cloro tóxico).',
    normativeRef: 'Protocolos Limpieza y Desinfección Hospitalaria SAS'
  },
  {
    id: 'q-mb4-22',
    topicId: 17,
    epigraphId: 'T17-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Lavadora Termodesinfectadora',
    difficulty: 'intermedio',
    statement: 'En el ciclo automático de una lavadora termodesinfectadora de doble puerta de la Central de Esterilización, ¿a qué temperatura se alcanza habitualmente la fase final de desinfección térmica con agua antes del secado?',
    options: [
      'A 25 ºC durante 10 segundos.',
      'A 90 ºC - 93 ºC mantenidos durante 5 - 10 minutos (tras haber realizado primero un prelavado con agua fría y un lavado enzimático a 45-55 ºC).',
      'A -10 ºC bajo cero.',
      'A 300 ºC carbonizando los plásticos.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La termodesinfección húmeda (criterio A0) opera a 90-93 ºC tras eliminar primero toda la sangre en frío/templado para que el personal de la zona limpia manipule ya el instrumental descontaminado de forma segura.',
    explanationDistractors: 'Si entrara a 90 ºC desde el primer segundo sin prelavado frío fijaría la sangre coagulada al metal.',
    normativeRef: 'UNE-EN ISO 15883 Lavadoras Termodesinfectadoras'
  },
  {
    id: 'q-mb4-23',
    topicId: 17,
    epigraphId: 'T17-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: '¿Cuál es el principal inconveniente laboral y de seguridad clínica de la esterilización química mediante gas Óxido de Etileno (OE) frente al Gas Plasma de Peróxido de Hidrógeno?',
    options: [
      'Que el Óxido de Etileno solo funciona a 200 ºC y derrite los plásticos.',
      'Que el Óxido de Etileno es un gas tóxico, inflamable, mutagénico y cancerígeno que exige obligatoriamente largos tiempos de AIREACIÓN (8 a 12+ horas) antes de poder utilizar el material en el paciente, mientras que el Peróxido de Hidrógeno no deja residuos tóxicos ni requiere aireación.',
      'Que el Óxido de Etileno es agua pura con sal.',
      'Que el Peróxido de Hidrógeno dura 24 horas de ciclo.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Los residuos de óxido de etileno retenidos en plásticos/gomas sin airear provocan quemaduras químicas, hemólisis y toxicidad grave, razón por la cual ha sido desplazado casi por completo en los hospitales del SAS por el Peróxido de Hidrógeno.',
    explanationDistractors: 'Ambos son métodos químicos de baja temperatura (~37-55 ºC) para material termosensible.',
    normativeRef: 'Seguridad en Centrales de Esterilización SNS'
  },
  {
    id: 'q-mb4-24',
    topicId: 18,
    epigraphId: 'T18-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Etiquetado Preanalítico',
    difficulty: 'basico',
    statement: 'En la fase preanalítica de recogida de muestras biológicas (orina, heces, esputo o sangre), ¿dónde debe adherirse SIEMPRE la etiqueta identificativa con el código de barras y datos del paciente?',
    options: [
      'En la tapa o tapón roscado del bote para que se vea desde arriba.',
      'En el CUERPO del recipiente primario (dejando una franja vertical libre para visualizar el volumen/nivel de llenado), NUNCA en la tapa o tapón.',
      'Únicamente en la bandeja metálica común de transporte sin pegar nada en los botes.',
      'En el guante del TCAE.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Si se etiqueta la tapa, en cuanto el técnico de laboratorio destape dos frascos simultáneamente se pierde la trazabilidad pudiendo intercambiarse resultados entre pacientes.',
    explanationDistractors: 'Error preanalítico clásico preguntado con mucha frecuencia.',
    normativeRef: 'Seguridad Preanalítica Laboratorios SSPA'
  },
  {
    id: 'q-mb4-25',
    topicId: 18,
    epigraphId: 'T18-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Hemocultivos',
    difficulty: 'intermedio',
    statement: '¿Cuál es el momento clínico idóneo para la extracción de muestras de HEMOCULTIVOS ante sospecha de bacteriemia o sepsis y cómo deben conservarse hasta su entrada al autoanalizador?',
    options: [
      'Una semana después de haber terminado el tratamiento antibiótico, congelándolos a -20 ºC.',
      'Lo antes posible al inicio del episodio febril/tiritona y SIEMPRE ANTES de administrar la primera dosis de antibiótico, manteniéndolos a TEMPERATURA AMBIENTE (nunca en nevera) hasta su incubación a 35-37 ºC.',
      'Solo de madrugada y metiéndolos 12 horas en el frigorífico de vacunas a +4 ºC.',
      'Tomando la sangre de la bolsa colectora de un drenaje Redón.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Extraerlos antes de iniciar el antibiótico maximiza la recuperación del patógeno en sangre, y conservarlos a temperatura ambiente preserva la viabilidad bacteriana hasta el incubador.',
    explanationDistractors: 'Suelen tomarse 2-3 parejas (aerobio + anaerobio) de venopunciones periféricas distintas.',
    normativeRef: 'Protocolos Sepsis y Microbiología SEIMC / SAS'
  },
  {
    id: 'q-mb4-26',
    topicId: 19,
    epigraphId: 'T19-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En la estructura histológica de la piel normal, ¿qué característica distingue a la EPIDERMIS frente a la DERMIS, y qué receptores nerviosos dérmicos detectan respectivamente el FRÍO y la PRESIÓN profunda?',
    options: [
      'La epidermis es AVASCULAR (carece de vasos sanguíneos propios y se nutre por difusión desde la dermis); los corpúsculos de Krause detectan el frío y los de Pacini la presión profunda/vibración.',
      'La epidermis contiene grandes arterias, glándulas sudoríparas y tejido adiposo.',
      'La hipodermis es la capa más superficial en contacto con el aire.',
      'Los corpúsculos de Ruffini detectan el frío polar y los de Krause la quemadura por calor.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La epidermis es epitelio estratificado queratinizado avascular (por eso una erosión puramente epidérmica no sangra ni deja cicatriz). En la dermis: Krause = Frío, Ruffini = Calor, Meissner = Tacto fino, Pacini = Presión profunda.',
    explanationDistractors: 'Los adipocitos forman la capa más profunda: la hipodermis o tejido celular subcutáneo.',
    normativeRef: 'Anatomofisiología de la Piel TCAE'
  },
  {
    id: 'q-mb4-27',
    topicId: 19,
    epigraphId: 'T19-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Lencería y Cama Ocupada',
    difficulty: 'basico',
    statement: 'Al realizar el cambio de sábanas de una cama hospitalaria ocupada, ¿cuál de las siguientes normas higiénicas es OBLIGATORIA para prevenir la diseminación aérea y por contacto de microorganismos?',
    options: [
      'Sacudir enérgicamente las sábanas sucias al aire y dejarlas amontonadas en el suelo mientras se estira la bajera limpia.',
      'NO sacudir jamás la lencería, evitar que la ropa sucia entre en contacto con el uniforme del TCAE, no depositarla nunca en el suelo ni sobre otras camas, e introducirla directamente enrollada hacia dentro en la bolsa del carro de ropa sucia.',
      'Apoyar las sábanas limpias encima de la cama del compañero de habitación.',
      'Cambiar la cama sin frenar las ruedas para moverla más rápido.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Airear o sacudir sábanas levanta millones de escamas cutáneas colonizadas por S. aureus o esporas; enrollar de fuera hacia dentro y depositar directo en bolsa sin tocar suelo ni uniforme corta la transmisión.',
    explanationDistractors: 'Las ruedas de la cama deben estar SIEMPRE frenadas antes de iniciar cualquier maniobra.',
    normativeRef: 'Manual Higiene Hospitalaria y Cama Ocupada SAS'
  },
  {
    id: 'q-mb4-28',
    topicId: 20,
    epigraphId: 'T20-EP2',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: 'En la «Escala de Heces de Bristol» utilizada en clínica para clasificar visualmente la forma y consistencia de las deposiciones humanas en 7 tipos, ¿a qué corresponden respectivamente el Tipo 1 y el Tipo 7?',
    options: [
      'Tipo 1: trozos duros separados como nueces difíciles de evacuar (estreñimiento severo); Tipo 7: deposición totalmente líquida acuosa sin trozos sólidos (diarrea).',
      'Tipo 1: diarrea acuosa; Tipo 7: estreñimiento severo.',
      'Todos los tipos del 1 al 7 indican hemorragia digestiva.',
      'Mide el pH químico de la orina.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La escala de Bristol va de menor a mayor hidratación/velocidad de tránsito: Tipos 1-2 (estreñimiento), Tipos 3-4 (normales formadas suaves) y Tipos 5-7 (blandas a diarrea acuosa total en el Tipo 7).',
    explanationDistractors: 'Muy utilizada en registros de cuidados Azahar/Diraya.',
    normativeRef: 'Escala de Bristol — Valoración Eliminación Intestinal'
  },
  {
    id: 'q-mb4-29',
    topicId: 20,
    epigraphId: 'T20-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Sonda Foley 3 Vías',
    difficulty: 'intermedio',
    statement: '¿Para qué sirve específicamente la TERCERA vía (o tercera luz) de una sonda vesical de Foley de 3 vías utilizada frecuentemente en Urología tras resección transuretral de próstata (RTU)?',
    options: [
      'Para inyectar aire a los riñones.',
      'Para conectar un sistema de lavado o irrigación vesical continua estéril (evitando que los coágulos hemáticos obstruyan la sonda).',
      'Para inflar un segundo balón dentro del uréter.',
      'Para administrar nutrición enteral.'
    ],
    correctIndex: 1,
    explanationCorrect: 'En una Foley de 3 luces: 1.ª luz drena orina/líquido a la bolsa colectora, 2.ª luz infla el balón de retención con agua destilada estéril y 3.ª luz permite entrada continua de suero fisiológico estéril de lavado vesical.',
    explanationDistractors: 'Para hallar la diuresis neta real del paciente debe restarse al volumen total vaciado de la bolsa el volumen de suero irrigador infundido.',
    normativeRef: 'Cuidados Urológicos Post-RTU SAS'
  },
  {
    id: 'q-mb4-30',
    topicId: 21,
    epigraphId: 'T21-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: '¿El déficit materno periconcepcional de qué vitamina hidrosoluble se asocia directamente con defectos del cierre del tubo neural fetal (como espina bífida o anencefalia), y el déficit de cuál produce la anemia perniciosa?',
    options: [
      'Tubo neural: Vitamina B9 (Ácido fólico); Anemia perniciosa: Vitamina B12 (Cianocobalamina, cuya absorción requiere factor intrínseco gástrico).',
      'Tubo neural: Vitamina C; Anemia perniciosa: Vitamina D.',
      'Tubo neural: Vitamina K; Anemia perniciosa: Vitamina E.',
      'Ambas se deben a exceso de hierro.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La suplementación con ácido fólico (B9) previene defectos del tubo neural, mientras que la falta de B12 o de factor intrínseco de Castle (ej. tras gastrectomía o gastritis atrófica autoinmune) origina anemia megaloblástica/perniciosa.',
    explanationDistractors: 'El déficit de B1 (tiamina) produce beriberi y encefalopatía de Wernicke.',
    normativeRef: 'Vitaminas y Patologías Carenciales'
  },
  {
    id: 'q-mb4-31',
    topicId: 21,
    epigraphId: 'T21-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Gastrostomía PEG y Medición SNG',
    difficulty: 'intermedio',
    statement: '¿Cómo se calcula externamente la longitud aproximada de sonda nasogástrica (Levin) a introducir en un adulto y a partir de qué duración prevista de nutrición enteral suele indicarse realizar una Gastrostomía Endoscópica Percutánea (PEG)?',
    options: [
      'Midiendo desde la punta de la nariz al lóbulo de la oreja y desde ahí hasta el apéndice xifoides del esternón (regla NOX); y la PEG suele indicarse cuando la nutrición enteral va a prolongarse más de 4 - 6 semanas.',
      'Midiendo desde la frente hasta el ombligo; la PEG se hace para 24 horas.',
      'Introduciendo siempre 120 cm fijos sin medir.',
      'Midiendo la circunferencia del cuello.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La medición anatómica clásica de SNG es Nariz -> Lóbulo Oreja -> Apéndice Xifoides (NOX), y la PEG sustituye a la SNG en disfagias crónicas/neurológicas de > 4-6 semanas evitando lesiones nasofaríngeas.',
    explanationDistractors: 'El método patrón oro para confirmar por primera vez una SNG radiopaca antes de infundir alimentación es la radiografía de control (junto a medición de pH gástrico ácido <=5,5).',
    normativeRef: 'Guía Nutrición Enteral Domiciliaria y Hospitalaria SNS'
  },
  {
    id: 'q-mb4-32',
    topicId: 22,
    epigraphId: 'T22-EP3',
    type: 'caso_clinico',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Transferencia Hemipléjico y Camilla',
    difficulty: 'oposicion_sas',
    statement: 'Para pasar de la cama al sillón a un paciente consciente con hemiplejia izquierda (lado derecho sano), y para pasar de la cama a una camilla a un paciente totalmente no colaborador sin tabla deslizante, indique la técnica CORRECTA:',
    options: [
      'En el hemipléjico izquierdo colocar el sillón frenado pegado a su LADO DERECHO (lado sano) para que pivote sobre su miembro sano; y para pasar de cama a camilla a un paciente no colaborador se requieren como mínimo 3 profesionales sincronizados.',
      'Colocar el sillón sin frenar en el lado paralizado izquierdo a 2 metros de la cama.',
      'Pasar a un paciente en coma de 90 kg de cama a camilla una sola persona tirando de sus brazos.',
      'Nunca levantar a un paciente con hemiplejia.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Colocar el sillón en el lado sano permite al paciente apoyar su mano y pierna fuertes para pivotar con seguridad. El traslado manual en bloque cama-camilla de paciente no colaborador exige mínimo 3 profesionales.',
    explanationDistractors: 'Si el paciente no mantiene bipedestación alguna, debe emplearse grúa mecánica con arnés.',
    normativeRef: 'Manual Movilización Segura de Pacientes SAS'
  },
  {
    id: 'q-mb4-33',
    topicId: 22,
    epigraphId: 'T22-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Decúbito Prono SDRA',
    difficulty: 'intermedio',
    statement: 'Además de emplearse en intervenciones de la zona dorsal, ¿en qué síndrome respiratorio crítico de UCI se utiliza terapéuticamente la colocación controlada del paciente intubado en «Decúbito Prono» para reclutar alvéolos posteriores y mejorar la oxigenación?',
    options: [
      'En el Síndrome de Distrés Respiratorio Agudo (SDRA) grave.',
      'En el esguince leve de muñeca.',
      'Para comer puré con cuchara.',
      'En embarazadas de 39 semanas de gestación.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La pronación en UCI mejora la relación ventilación/perfusión en el SDRA grave, exigiendo al equipo (enfermería, TCAE, celador, intensivista) extremar la protección ocular y almohadillado de zonas de presión anteriores (frente, pómulos, mamas, crestas ilíacas, genitales, rodillas y dorso de pies).',
    explanationDistractors: 'Requiere giro sincronizado vigilando estrictamente que no se acode ni extube el tubo endotraqueal.',
    normativeRef: 'Cuidados Críticos UCI — Pronación Segura SAS'
  },
  {
    id: 'q-mb4-34',
    topicId: 23,
    epigraphId: 'T23-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Control Hemorragia Externa',
    difficulty: 'intermedio',
    statement: 'Al aplicar compresión directa con gasas estériles sobre una herida sangrante aguda en el antebrazo, observa que el primer paquete de gasas se empapa completamente de sangre. ¿Qué debe hacer a continuación?',
    options: [
      'Retirar y despegar rápidamente las gasas empapadas cada minuto para limpiar la herida.',
      'NO retirar las primeras gasas empapadas (para no arrancar el coágulo plaquetario que se está formando) y colocar nuevos apósitos secos encima manteniendo la compresión firme.',
      'Aplicar calor intenso con bolsa de agua caliente sobre la herida para dilatar el vaso.',
      'Poner un torniquete en el cuello.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Levantar el primer apósito destruye el tapón hemostático inicial reiniciando el sangrado; siempre se superponen nuevos apósitos comprimiendo encima.',
    explanationDistractors: 'El torniquete solo se indica en extremidades ante hemorragia exanguinante masiva incontrolable por compresión directa, anotando la hora exacta.',
    normativeRef: 'Guías ERC Primeros Auxilios — Control Hemorragias'
  },
  {
    id: 'q-mb4-35',
    topicId: 24,
    epigraphId: 'T24-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Precaución Mascarilla Simple y Grasas O2',
    difficulty: 'avanzado',
    statement: 'En oxigenoterapia, ¿por qué NUNCA debe pautarse un flujo inferior a 5 L/min en una mascarilla facial simple y por qué está prohibido usar aceites o vaselina petrolada en válvulas de oxígeno a presión?',
    options: [
      'Porque a < 5 L/min no se barre el CO2 espirado acumulándose dentro de la mascarilla (reinhalación hipercápnica); y porque el oxígeno es un gas comburente que en contacto con grasas/hidrocarburos a presión puede inflamarse violentamente.',
      'Porque a < 5 L/min se congela el pulmón; y la vaselina caduca rápido.',
      'Porque el oxígeno es inerte y apaga el fuego.',
      'Las mascarillas simples funcionan siempre a 0,5 L/min.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Flujos <5 L/min en mascarilla simple no lavan el espacio muerto de la máscara reteniendo CO2. El oxígeno no es inflamable por sí solo pero es el principal COMBURENTE: acelera violentamente la combustión en presencia de aceites o grasas.',
    explanationDistractors: 'Para flujos bajos de 1 a 4 L/min deben emplearse gafas nasales, no mascarilla simple.',
    normativeRef: 'Seguridad con Gases Medicinales y Oxigenoterapia SAS'
  },
  {
    id: 'q-mb4-36',
    topicId: 25,
    epigraphId: 'T25-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Quinta Constante Dolor',
    difficulty: 'basico',
    statement: '¿Qué parámetro clínico está reconocido institucionalmente en el SSPA como la «5.ª Constante Vital» de registro sistemático junto a temperatura, pulso, respiración y tensión arterial, y con qué escala unidimensional de 0 a 10 se mide en adultos comunicativos?',
    options: [
      'El Dolor; evaluado mediante la Escala Visual Analógica (EVA) o Escala Numérica Verbal (0 = ausencia de dolor a 10 = máximo dolor imaginable).',
      'El perímetro abdominal; medido con escala de Norton.',
      'El color del cabello; medido con test de Apgar.',
      'La agudeza auditiva; medida con escala de Bristol.'
    ],
    correctIndex: 0,
    explanationCorrect: 'El dolor se monitoriza como 5.ª constante vital con EVA/ENV (0-10) en adultos capaces, escala facial de Wong-Baker en pediatría y escala conductual PAINAD/Campbell en pacientes con demencia avanzada o sedados no comunicativos.',
    explanationDistractors: 'Forma parte del Plan Andaluz de Atención a las Personas con Dolor.',
    normativeRef: 'Plan Andaluz de Atención a las Personas con Dolor SSPA'
  },
  {
    id: 'q-mb4-37',
    topicId: 26,
    epigraphId: 'T26-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Desescalada Verbal Agitación',
    difficulty: 'intermedio',
    statement: 'Ante un paciente que comienza a mostrarse verbalmente tenso e irritable en consulta o planta (fase inicial antes de llegar a agitación violenta), ¿cuál es la pauta correcta de «desescalada verbal» y seguridad espacial?',
    options: [
      'Acorralarlo en una esquina cerrando la puerta con llave por dentro, gritarle más fuerte y mirarle fijamente de forma desafiante a 10 cm de la cara.',
      'Mantener distancia interpersonal de seguridad (fuera del alcance de brazos/piernas), situarse cerca de una vía de salida sin bloquear también la salida del paciente, hablar con tono bajo, sereno y respetuoso, escuchar sin confrontar delirios y reducir estímulos ambientales.',
      'Aplicar directamente contención mecánica de 5 puntos sin hablarle.',
      'Darle la espalda ignorándolo por completo mientras tiene objetos cortantes cerca.'
    ],
    correctIndex: 1,
    explanationCorrect: 'La desescalada verbal precoz, el respeto del espacio personal (en pacientes paranoides/agitados necesitan el triple de distancia proxémica) y asegurar vía de salida sin acorralar desactivan la mayoría de episodios sin llegar a medidas coercitivas.',
    explanationDistractors: 'Nunca dar la espalda ni dejarse encerrar al fondo del cuarto con el paciente entre tú y la puerta.',
    normativeRef: 'Protocolo Manejo Agitación Psicomotriz SSPA'
  },
  {
    id: 'q-mb4-38',
    topicId: 27,
    epigraphId: 'T27-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Cambios Posturales y Talones',
    difficulty: 'intermedio',
    statement: 'Según la Guía de Prevención de Úlceras por Presión del SAS, ¿con qué frecuencia general se programan los cambios posturales en un paciente de riesgo encamado y cómo se realiza la descarga completa de los talones («talones flotantes»)?',
    options: [
      'Cada 12 horas; apoyando los talones directamente sobre una tabla dura.',
      'Cada 2 - 3 horas siguiendo rotación programada (y pulsiones cada 15-30 min si está sentado y puede realizarlas); descargando los talones al aire colocando una almohada longitudinal debajo de las pantorrillas/gemelos sin hiperextender la rodilla ni comprimir el tendón de Aquiles.',
      'Solo una vez por turno de 24 horas si lleva pijama.',
      'Colocando rodetes hinchables pequeños alrededor de cada talón.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Cambios cada 2-3 h en cama (incluso sobre colchón SEMP se mantienen cambios, pudiendo espaciarse hasta 4 h según valoración), lateral a 30º, cabecero <=30º y almohada bajo pantorrillas dejando los talones libres de contacto.',
    explanationDistractors: 'Combinar descarga con Ácidos Grasos Hiperoxigenados (AGHO) y apósitos taloneros de espuma poliuretano sin apretar optimiza la prevención.',
    normativeRef: 'Guía Práctica Clínica UPP del SAS'
  },
  {
    id: 'q-mb4-39',
    topicId: 27,
    epigraphId: 'T27-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Tarjeta +Cuidado Andalucía',
    difficulty: 'basico',
    statement: '¿Qué documento e iniciativa específica del Sistema Sanitario Público de Andalucía identifica positivamente a las personas cuidadoras familiares habituales de pacientes con gran dependencia, Alzheimer u otras demencias para facilitarles acompañamiento hospitalario, flexibilización de citas y apoyo enfermero?',
    options: [
      'La Tarjeta «+Cuidado» del SSPA.',
      'El Pasaporte Europeo de Vacunación.',
      'El Carnet de Manipulador de Alimentos.',
      'La Receta de Estupefacientes.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La Tarjeta +Cuidado forma parte del Plan de Atención a Cuidadoras Familiares en Andalucía, coordinado por las Enfermeras Gestoras de Casos.',
    explanationDistractors: 'Pregunta muy propia de convocatorias andaluzas del SAS dentro del tema de ancianidad y atención al cuidador.',
    normativeRef: 'Plan Atención Cuidadoras Familiares SSPA (Tarjeta +Cuidado)'
  },
  {
    id: 'q-mb4-40',
    topicId: 28,
    epigraphId: 'T28-EP3',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Preparación Biberón y Anticoncepción ITS',
    difficulty: 'basico',
    statement: 'Cuando está indicada la lactancia artificial con fórmula adaptada en polvo, ¿cuál es la proporción estándar universal de reconstitución para evitar deshidratación hipernatrémica, y cuál es el único grupo de métodos anticonceptivos que previene a la vez las Infecciones de Transmisión Sexual (ITS)?',
    options: [
      '1 cacito raso de polvo por cada 30 ml de agua (añadiendo siempre primero el agua exacta al biberón y después el polvo sin compactar); y los métodos de BARRERA (preservativo masculino/femenino) son los únicos que previenen las ITS.',
      '3 cacitos colmados por cada 10 ml de agua; el DIU de cobre previene el VIH y la gonorrea.',
      'Poner primero el polvo hasta la mitad y rellenar a ojo con leche de vaca entera en recién nacidos; los anticonceptivos hormonales orales previenen todas las ITS.',
      '1 cacito por cada 250 ml de agua.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La proporción estándar de leches de fórmula es 1 medida rasa por cada 30 ml de agua (ej. 90 ml agua + 3 cacitos rasos). Ni los anticonceptivos hormonales ni el DIU protegen frente a ITS; solo el preservativo ofrece doble protección.',
    explanationDistractors: 'Concentrar el biberón añadiendo más polvo sobrecarga de solutos el riñón inmaduro del lactante causando hipernatremia grave.',
    normativeRef: 'Cuidados Pediátricos y Planificación Familiar SSPA'
  },
  {
    id: 'q-mb4-41',
    topicId: 29,
    epigraphId: 'T29-EP3',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'avanzado',
    statement: 'Dentro de los signos oculares de deshidratación cadavérica precoz (visibles especialmente si los párpados permanecieron abiertos tras el fallecimiento), el hundimiento del globo ocular con pérdida de la transparencia de la córnea (opacidad corneal) se conoce en medicina legal como:',
    options: [
      'Signo de Stenon-Louis (acompañado posteriormente de la mancha negra esclerótica de Sommer-Larcher).',
      'Reflejo de Babinski positivo.',
      'Signo de Murphy biliar.',
      'Signo de Blumberg peritoneal.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Stenon-Louis (tela glerosa corneal y hundimiento ocular) y Sommer-Larcher (mancha oscura triangular en esclerótica) son los dos signos clásicos de deshidratación cadavérica que suelen aparecer en test tipo editorial/academia.',
    explanationDistractors: 'Por ello es fundamental cerrar suavemente los párpados en los cuidados post-mortem inmediatos antes del rigor mortis.',
    normativeRef: 'Tanatología y Cuidados Post-Mortem TCAE'
  },
  {
    id: 'q-mb4-42',
    topicId: 11,
    epigraphId: 'T11-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Interoperabilidad SNS',
    difficulty: 'intermedio',
    statement: 'Cuando un ciudadano andaluz con prescripción activa en Receta XXI viaja temporalmente a otra Comunidad Autónoma española, ¿puede retirar su medicación en una oficina de farmacia de esa otra comunidad con su Tarjeta Sanitaria?',
    options: [
      'Sí, gracias a la conexión de Diraya / Receta XXI con el sistema de Receta Electrónica Interoperable del Sistema Nacional de Salud (RESNS) y la Historia Clínica Digital del SNS (HCDSNS).',
      'No, la tarjeta sanitaria andaluza queda bloqueada al cruzar Despeñaperros.',
      'Solo si ingresa previamente por urgencias vitales.',
      'Únicamente si lleva receta en papel sellada por un notario.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Diraya está plenamente integrada tanto en la Historia Clínica Digital del SNS (HCDSNS, resumen clínico) como en la Receta Electrónica Interoperable del SNS en todo el territorio nacional.',
    explanationDistractors: 'Utiliza el Código de Identificación Personal del SNS (CIP-SNS) impreso en la tarjeta junto al NUHSA.',
    normativeRef: 'Interoperabilidad Diraya — Ministerio de Sanidad / SAS'
  },
  {
    id: 'q-mb4-43',
    topicId: 12,
    epigraphId: 'T12-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'basico',
    statement: 'En el marco de las habilidades sociales del TCAE ante una queja desproporcionada de un acompañante, expresar con calma y firmeza las normas de la unidad respetando al interlocutor, sin someterse pasivamente ni responder con agresividad, define el estilo comunicativo:',
    options: [
      'Asertivo.',
      'Agresivo-dominante.',
      'Pasivo-inhibido.',
      'Paternalista autoritario.'
    ],
    correctIndex: 0,
    explanationCorrect: 'La asertividad se sitúa en el equilibrio saludable entre la pasividad/sumisión y la agresividad, defendiendo criterios profesionales y derechos propios sin vulnerar los ajenos.',
    explanationDistractors: 'Técnicas asertivas clásicas son el disco rayado, el banco de niebla y el acuerdo asertivo.',
    normativeRef: 'Comunicación y Trabajo en Equipo TCAE'
  },
  {
    id: 'q-mb4-44',
    topicId: 16,
    epigraphId: 'T16-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Residuos Grupo I vs V',
    difficulty: 'intermedio',
    statement: '¿En qué grupo se clasifican los restos anatómicos humanos de ENTIDAD SUFICIENTE (como amputaciones quirúrgicas mayores o abortos regulados por el Reglamento de Policía Sanitaria Mortuoria), diferenciándolos de pequeñas biopsias o piezas dentales?',
    options: [
      'Los de entidad suficiente quedan sujetos a normativa singular (Grupo V / Policía Sanitaria Mortuoria), mientras que los restos anatómicos de pequeña entidad sin relevancia mortuoria se gestionan como biosanitarios especiales del Grupo IIIA.',
      'Se tiran ambos a la papelera de reciclaje de papel azul.',
      'Los gestiona ENRESA como residuos nucleares.',
      'Van a la bolsa negra de cafetería (Grupo I).'
    ],
    correctIndex: 0,
    explanationCorrect: 'La frontera legal la marca la «entidad suficiente» del Reglamento de Policía Sanitaria Mortuoria (inhumación/incineración funeraria especial) frente a pequeños restos quirúrgicos/dentales (Grupo IIIA).',
    explanationDistractors: 'ENRESA gestiona exclusivamente residuos radiactivos.',
    normativeRef: 'Decreto 73/2012 Andalucía y Plan Residuos SAS'
  },
  {
    id: 'q-mb4-45',
    topicId: 18,
    epigraphId: 'T18-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Sangre Oculta en Heces Cribado',
    difficulty: 'intermedio',
    statement: 'En el actual Programa de Cribado de Cáncer Colorrectal en Andalucía mediante test inmunológico cuantitativo de sangre oculta en heces (TSOHi / FIT, específico de hemoglobina humana), ¿requiere el ciudadano realizar 3 días previos de dieta restrictiva sin carne roja, verduras ni vitamina C?',
    options: [
      'No requiere dieta restrictiva previa, porque los anticuerpos del test inmunológico actual solo reaccionan con hemoglobina humana intacta de colon/recto (a diferencia de los antiguos test químicos de guayaco que sí daban falsos positivos con hemoglobina animal o peroxidasas vegetales).',
      'Sí, debe permanecer 5 días en ayuno absoluto solo con agua.',
      'Requiere tomar sulfato de bario la noche anterior.',
      'Solo se recoge mediante colonoscopia quirúrgica.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Distinción modernizada clave: los antiguos métodos químicos (guayaco/bencidina) exigían dieta blanca sin carne/hierro/vitamina C 3 días antes; los actuales test inmunológicos fecales del cribado poblacional del SAS NO precisan restricción dietética.',
    explanationDistractors: 'Sí se evita recoger la muestra durante el sangrado menstrual activo o hemorroides sangrantes activas.',
    normativeRef: 'Programa Cribado Cáncer Colorrectal Andalucía SSPA'
  },
  {
    id: 'q-mb4-46',
    topicId: 19,
    epigraphId: 'T19-EP2',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Baño en Cama Temperatura',
    difficulty: 'basico',
    statement: '¿Cuáles son los rangos óptimos recomendados de temperatura de la habitación y de temperatura del agua en la palangana para realizar el baño completo en cama a un paciente adulto encamado?',
    options: [
      'Habitación a 14 ºC con ventanas abiertas y agua a 55 ºC.',
      'Habitación caldeada sin corrientes a unos 22 ºC - 24 ºC (temperatura general hospitalaria 20-22 ºC) y agua del baño entre 37 ºC y 40 ºC.',
      'Habitación a 35 ºC y agua fría a 18 ºC.',
      'Agua a 25 ºC.'
    ],
    correctIndex: 1,
    explanationCorrect: 'El agua del aseo en adulto debe estar ligeramente por encima de la temperatura corporal cutánea (37-40 ºC; en recién nacido 36-37 ºC) en ambiente templado de 22-24 ºC sin corrientes.',
    explanationDistractors: 'Se comprueba siempre con termómetro de baño o dorso/cara interna de la muñeca enguantada antes de mojar al paciente.',
    normativeRef: 'Manual Procedimientos Higiene SAS'
  },
  {
    id: 'q-mb4-47',
    topicId: 24,
    epigraphId: 'T24-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'Dentro del acrónimo farmacocinético «LADME», ¿qué vía de administración carece por completo de la fase de «Absorción» alcanzando una biodisponibilidad inmediata del 100 % en el torrente circulatorio?',
    options: [
      'La vía oral en comprimidos recubiertos.',
      'La vía intravenosa (endovenosa).',
      'La vía tópica transdérmica.',
      'La vía rectal.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Al depositarse el fármaco directamente dentro del compartimento vascular venoso, en la vía intravenosa no existe paso a través de barreras epiteliales de absorción (biodisponibilidad F = 100 %).',
    explanationDistractors: 'Recuerda que la administración intravenosa es competencia de Enfermería/Medicina, nunca del TCAE.',
    normativeRef: 'Farmacología General TCAE'
  },
  {
    id: 'q-mb4-48',
    topicId: 25,
    epigraphId: 'T25-EP1',
    type: 'concepto_gemelo',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Patrones Respiratorios',
    difficulty: 'avanzado',
    statement: '¿Cómo se denomina el patrón respiratorio patológico caracterizado por oscilaciones periódicas en las que la profundidad de las respiraciones aumenta progresivamente hasta un máximo y luego disminuye gradualmente hasta detenerse en una pausa de apnea de 10-30 segundos, repitiéndose el ciclo (frecuente en insuficiencia cardíaca grave y lesión cerebral)?',
    options: [
      'Respiración de Cheyne-Stokes.',
      'Eupnea fisiológica.',
      'Respiración de Kussmaul.',
      'Ortopnea.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Cheyne-Stokes = ciclos en «crescendo-decrescendo» alternados con pausas de apnea. Kussmaul = respiraciones profundas, rápidas y regulares sin pausas (cetoacidosis). Biot = respiraciones irregulares caóticas con apneas bruscas impredecibles (daño bulbar/meningitis).',
    explanationDistractors: 'Trío clásico de semiología respiratoria en exámenes SAS y editoriales.',
    normativeRef: 'Semiología de las Constantes Vitales TCAE'
  },
  {
    id: 'q-mb4-49',
    topicId: 27,
    epigraphId: 'T27-EP1',
    type: 'test_4',
    origin: 'editorial_academia',
    difficulty: 'intermedio',
    statement: 'En el Índice de Barthel de valoración funcional de Actividades Básicas de la Vida Diaria (ABVD, rango de 0 a 100 puntos), ¿qué significan respectivamente una puntuación de 0 puntos y una puntuación de 100 puntos?',
    options: [
      '0 puntos = Independencia total; 100 puntos = Dependencia total.',
      '0 puntos = Dependencia total (<20 dependencia total); y 100 puntos = Independencia total (90 puntos máxima independencia si se desplaza en silla de ruedas).',
      '0 puntos = Alto riesgo de úlceras; 100 puntos = Coma profundo.',
      'El Índice de Barthel solo puntúa de 5 a 20 puntos.'
    ],
    correctIndex: 1,
    explanationCorrect: '¡Cuidado con invertir el sentido!: Barthel es una escala DIRECTA de autonomía funcional (más puntos = más independiente: 100 autónomo, <20 dependiente total), justo al revés que Norton (5-20) y Braden (6-23) donde menos puntos indica más peligro.',
    explanationDistractors: 'Contraste favorito del tribunal para cazar fallos por lectura rápida.',
    normativeRef: 'Valoración Geriátrica Integral Diraya SAS'
  },
  {
    id: 'q-mb4-50',
    topicId: 28,
    epigraphId: 'T28-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Síndrome Hipotensión Supina',
    difficulty: 'intermedio',
    statement: 'Si una mujer gestante en el tercer trimestre del embarazo sufre mareo, palidez, sudoración e hipotensión brusca mientras permanece tumbada boca arriba (decúbito supino) en una camilla de exploración, ¿a qué se debe y en qué posición debe colocarla inmediatamente el TCAE?',
    options: [
      'Se debe al «Síndrome de hipotensión supina» por compresión del útero grávido sobre la vena cava inferior; debe colocarse inmediatamente en DECÚBITO LATERAL IZQUIERDO.',
      'Se debe a exceso de hierro; debe colocarse boca abajo sobre el abdomen.',
      'Debe colocarse en posición genupectoral.',
      'Debe mantenerse inmóvil boca arriba apretándole el abdomen.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Al girar a la gestante hacia el decúbito lateral izquierdo se desplaza el peso del útero liberando la vena cava inferior (situada a la derecha de la columna), restaurando al instante el retorno venoso al corazón materno y la perfusión placentaria.',
    explanationDistractors: 'También en RCP de gestante avanzada se desplaza manualmente el útero hacia la izquierda.',
    normativeRef: 'Cuidados Obstétricos y Urgencias en el Embarazo SSPA'
  },
  {
    id: 'q-mb4-51',
    topicId: 29,
    epigraphId: 'T29-EP1',
    type: 'test_4',
    origin: 'oficial_sas',
    convocatoria: 'OEP SAS Escalera OMS Escalones',
    difficulty: 'intermedio',
    statement: 'En la Escalera Analgésica de la OMS para el control del dolor oncológico y paliativo, ¿en qué escalón se sitúan respectivamente el Paracetamol/Metamizol, el Tramadol/Codeína y el Fentanilo/Morfina?',
    options: [
      '1.er escalón: Morfina; 2.º escalón: Paracetamol; 3.er escalón: Ibuprofeno.',
      '1.er escalón (no opioides): Paracetamol, Metamizol y AINEs; 2.º escalón (opioides débiles): Tramadol y Codeína; 3.er escalón (opioides potentes): Morfina, Fentanilo, Oxicodona, Metadona y Buprenorfina (pudiendo asociarse fármacos coadyuvantes en cualquier escalón).',
      'Todos pertenecen al primer escalón sin receta.',
      'El Tramadol y la Morfina deben administrarse siempre juntos en la misma jeringa.'
    ],
    correctIndex: 1,
    explanationCorrect: 'Clasificación exacta de los 3 escalones farmacológicos de la OMS. Los fármacos del 1.er escalón y los coadyuvantes (antidepresivos/anticonvulsivantes en dolor neuropático, corticoides) sí pueden sumarse al 2.º o al 3.º, pero nunca se mezclan opioides del 2.º con los del 3.º.',
    explanationDistractors: 'Asociar 2.º + 3.er escalón es un error farmacológico clásico de examen.',
    normativeRef: 'Escalera Analgésica OMS / Plan Andaluz Cuidados Paliativos'
  },
  {
    id: 'q-mb4-52',
    topicId: 11,
    epigraphId: 'T11-EP1',
    type: 'test_4',
    origin: 'didactico_propio',
    difficulty: 'basico',
    statement: '¿Qué significa etimológicamente la palabra «Diraya» elegida para bautizar el sistema integrado de gestión e información sanitaria de Andalucía?',
    options: [
      '«Conocimiento» (o camino del conocimiento, de raíz árabe) y a la vez acrónimo conceptual de Dirección e Historia Digital de Salud.',
      '«Hospital Rápido».',
      '«Archivo de Papel».',
      'No tiene ningún significado.'
    ],
    correctIndex: 0,
    explanationCorrect: 'Diraya proviene del vocablo árabe que significa «conocimiento», implantado en el SSPA para articular la Historia Digital de Salud Única.',
    explanationDistractors: 'Curiosidad institucional preguntada en test introductorios del Tema 11.',
    normativeRef: 'Proyecto Diraya SSPA'
  }
];
