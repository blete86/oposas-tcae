export interface ClinicalPhaseOption {
  label: string;
  isOptimal: boolean;
  points: number; // +10 optimal, 0 partial/suboptimal, -5 dangerous/out of competence
  feedback: string;
  competenceAlert?: string;
}

export interface ClinicalCasePhase {
  phaseTitle: string;
  situationNarrative: string;
  question: string;
  options: ClinicalPhaseOption[];
}

export interface ClinicalCaseSimulation {
  id: string;
  code: string;
  title: string;
  unit: string;
  relatedTopics: number[];
  difficulty: 'intermedio' | 'oposicion_sas';
  patientBrief: string;
  phases: ClinicalCasePhase[];
  nursingHandoverSBAR: string;
}

export interface ProcedureOrderExercise {
  id: string;
  title: string;
  topicId: number;
  epigraphId: string;
  description: string;
  orderedSteps: string[];
  clinicalTip: string;
}

export const CLINICAL_CASES: ClinicalCaseSimulation[] = [
  {
    id: 'case-01-iras-cdiff',
    code: 'SUP-01',
    title: 'Paciente encamado con diarrea aguda por Clostridioides difficile y nutrición enteral',
    unit: 'Planta de Medicina Interna · Hospital Universitario del SAS',
    relatedTopics: [15, 16, 19, 21, 27],
    difficulty: 'oposicion_sas',
    patientBrief: 'Varón de 81 años (Barthel 25, Braden 11), portador de Sonda Nasogástrica con nutrición enteral continua por bomba a 60 ml/h, en aislamiento de contacto por colitis asociada a Clostridioides difficile. Llama al timbre por deposición líquida abundante.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Preparación de barreras y entrada en la habitación',
        situationNarrative: 'Vas a entrar en la habitación individual con una compañera TCAE para realizar la higiene perianal, cambio de absorbente/lencería y prevención de lesiones cutáneas.',
        question: '¿Qué Equipo de Protección Individual y preparación previa debes realizar antes de tocar al paciente o su entorno?',
        options: [
          {
            label: 'Higiene de manos previa, colocación de bata desechable impermeable y guantes al entrar en la habitación, comprobando que dispone de material clínico de uso exclusivo.',
            isOptimal: true,
            points: 10,
            feedback: 'Actuación ajustada al protocolo de Aislamiento de Contacto del SAS: higiene de manos antes de poner el EPI, bata y guantes al entrar, y material exclusivo dentro del box.'
          },
          {
            label: 'Ponerse mascarilla FFP3 con válvula exhalatoria y exigir habitación con presión positiva.',
            isOptimal: false,
            points: 0,
            feedback: 'La presión positiva corresponde al aislamiento protector/inverso de inmunodeprimidos, y FFP3 se reserva a aerosoles respiratorios (C. difficile se transmite por contacto fecal-oral y esporas en superficies).'
          },
          {
            label: 'Entrar solo con doble guante sin bata para tardar menos y rociar los guantes con gel hidroalcohólico.',
            isOptimal: false,
            points: -5,
            feedback: 'Error grave de bioseguridad: el contacto de la ropa de trabajo con las sábanas disemina esporas por la planta, y está prohibido aplicar solución hidroalcohólica sobre los guantes.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Seguridad frente a broncoaspiración antes de movilizar',
        situationNarrative: 'La cama tiene el cabecero elevado a 35º y la bomba de nutrición enteral está infundiendo batido a 60 ml/h. Necesitas poner la cama horizontal y lateralizar al paciente para limpiarlo y cambiar la sábana bajera.',
        question: '¿Cuál es la actuación prioritaria antes de bajar el cabecero de la cama?',
        options: [
          {
            label: 'Bajar el cabecero rápidamente a 0º manteniendo la bomba a 60 ml/h para no retrasar la pauta nutricional.',
            isOptimal: false,
            points: -5,
            feedback: 'Riesgo crítico para el paciente: tumbar en horizontal mientras entra fórmula al estómago favorece el reflujo gastroesofágico inmediato y una neumonía por broncoaspiración.'
          },
          {
            label: 'Pausar temporalmente la bomba de nutrición enteral (o avisar a Enfermería según protocolo de unidad), bajar el cabecero solo el tiempo imprescindible para la higiene/movilización y reanudar tras volver a elevar a 30º-45º.',
            isOptimal: true,
            points: 10,
            feedback: 'Medida clave de Seguridad del Paciente: nunca colocar en decúbito supino plano a un paciente con infusión enteral activa.'
          },
          {
            label: 'Retirar completamente la sonda nasogástrica para hacer el aseo con comodidad y volver a insertarla al terminar.',
            isOptimal: false,
            points: -5,
            feedback: 'Excede los límites competenciales del TCAE y somete al paciente a un procedimiento invasivo innecesario.',
            competenceAlert: 'La inserción y retirada técnica de una SNG es competencia de Enfermería.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 3 · Valoración cutánea sacra durante la higiene',
        situationNarrative: 'Al limpiarle de delante hacia atrás con agua tibia y jabón neutro y secar a toques, observas en la región sacra una zona enrojecida de 3 cm sobre piel íntegra que NO blanquea al presionar suavemente con el dedo.',
        question: '¿Cómo interpretas este hallazgo y qué cuidado aplicas?',
        options: [
          {
            label: 'Es hiperemia reactiva sin importancia; aplicas alcohol de romero y das un masaje circular enérgico para reactivar la circulación.',
            isOptimal: false,
            points: -5,
            feedback: 'Doble práctica prohibida en la Guía UPP del SAS: el eritema que NO palidece ya es una LPP/UPP Categoría I; masajear tejidos isquémicos rompe capilares y el alcohol reseca y lesiona la epidermis.'
          },
          {
            label: 'Identificas una posible UPP Categoría I (eritema no blanqueable), aplicas suavemente Ácidos Grasos Hiperoxigenados (AGHO) sin masajear + barrera antihumedad perianal, lo dejas descargado en decúbito lateral a 30º y comunicas el hallazgo a Enfermería.',
            isOptimal: true,
            points: 10,
            feedback: 'Excelente: detección precoz de Categoría I, aplicación suave de AGHO, descarga lateral a 30º (evitando apoyar sobre el sacro ni a 90º sobre el trocánter) y comunicación al equipo.'
          },
          {
            label: 'Colocas un flotador circular tipo rodete hinchable bajo el sacro para dejar la zona roja en el hueco central.',
            isOptimal: false,
            points: -5,
            feedback: 'Los rodetes o flotadores están expresamente contraindicados porque producen efecto torniquete, edema e isquemia anular.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 4 · Retirada del EPI, residuos e higiene final de manos',
        situationNarrative: 'Terminas de recoger la lencería sucia en su bolsa sin sacudirla y vas a salir de la habitación.',
        question: '¿Cómo gestionas los residuos/EPIs y qué higiene de manos debes realizar obligatoriamente en este caso?',
        options: [
          {
            label: 'Retiras guantes y bata dentro de la habitación sin tocar su cara externa, y realizas lavado obligatorio con AGUA Y JABÓN (40-60 s), ya que el alcohol NO destruye las esporas de Clostridioides difficile.',
            isOptimal: true,
            points: 10,
            feedback: 'Impecable. Frente a microorganismos esporulados como C. difficile (al igual que sarna o norovirus), la solución hidroalcohólica es ineficaz frente a esporas y es obligatorio el arrastre mecánico con agua y jabón.'
          },
          {
            label: 'Sales al control de enfermería con la bata puesta, te quitas los guantes allí y haces fricción con gel hidroalcohólico durante 20 segundos.',
            isOptimal: false,
            points: -5,
            feedback: 'Fallo doble: nunca se sale al pasillo con el EPI contaminado de contacto y el gel hidroalcohólico no elimina esporas de C. difficile.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR a Enfermería: (S) Paciente de cama aislamiento C. difficile higienizado tras deposición líquida abundante. (B) Braden 11, con NE continua pausada 10 min durante el aseo y ya reanudada con cabecero a 35º. (A) Detectado eritema NO blanqueable de 3 cm en sacro compatible con UPP Categoría I. (R) Aplicados AGHO + barrera cutánea y colocado en decúbito lateral izquierdo a 30º con talones flotantes; solicito valoración enfermera de la lesión y balance hídrico.'
  },
  {
    id: 'case-02-urg-tbc-punzante',
    code: 'SUP-02',
    title: 'Traslado urgente de paciente con Tuberculosis activa y accidente percutáneo en box',
    unit: 'Área de Observación de Urgencias · Hospital SAS',
    relatedTopics: [12, 13, 15, 16, 18],
    difficulty: 'oposicion_sas',
    patientBrief: 'Mujer de 46 años ingresada en box de aislamiento por Tuberculosis pulmonar bacilífera activa. Precisa traslado urgente a Radiodiagnóstico y recogida previa de analítica venosa y esputo.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Protección respiratoria del profesional y de la paciente en traslado',
        situationNarrative: 'Debes entrar al box con presión negativa para preparar a la paciente y acompañarla en silla/camilla por el pasillo hasta Rayos.',
        question: '¿Qué protección respiratoria debe llevar el personal sanitario al entrar al box y cuál debe llevar puesta LA PACIENTE durante el traslado por el pasillo?',
        options: [
          {
            label: 'El personal entra al box con respirador FFP2 (o FFP3 si hay aerosoles); y la paciente sale al pasillo con una MASCARILLA QUIRÚRGICA bien ajustada (nunca una FFP2/FFP3 con válvula exhalatoria).',
            isOptimal: true,
            points: 10,
            feedback: 'Exacto: la mascarilla quirúrgica en la paciente retiene sus gotículas/secreciones al espirar, mientras que una mascarilla con válvula exhalatoria expulsaría los bacilos sin filtrar al aire del pasillo.'
          },
          {
            label: 'Tanto el personal como la paciente llevan mascarilla FFP3 con válvula de exhalación durante todo el recorrido.',
            isOptimal: false,
            points: -5,
            feedback: 'Trampa clásica del SAS: poner una mascarilla con válvula exhalatoria a un paciente infeccioso aéreo protege al paciente pero contamina a todo el pasillo.'
          },
          {
            label: 'Como las gotas de tuberculosis miden más de 5 micras (Flügge), basta con mascarilla quirúrgica para el personal dentro del box.',
            isOptimal: false,
            points: 0,
            feedback: 'Incorrecto: Mycobacterium tuberculosis se transmite por vía AÉREA mediante núcleos goticulares de Wells (<= 5 micras), exigiendo presión negativa y respirador FFP2/FFP3 para el personal.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Delimitación competencial y orden de tubos',
        situationNarrative: 'La enfermera te pide preparar en la bandeja los tubos para Hemograma, Coagulación y Bioquímica en suero, y un compañero en prácticas sugiere que pinches tú la vena mientras la enfermera atiende otro box.',
        question: '¿Cuál es la actuación profesional adecuada del TCAE?',
        options: [
          {
            label: 'Realizar la venopunción para agilizar el traslado urgente y llenar primero el tubo morado de EDTA.',
            isOptimal: false,
            points: -5,
            feedback: 'Vulneración grave de límites profesionales (la venopunción es competencia de Enfermería) y orden erróneo de tubos (el EDTA contaminaría el potasio/calcio).',
            competenceAlert: 'El TCAE no realiza punciones venosas ni arteriales en ningún supuesto.'
          },
          {
            label: 'Indicar asertivamente que la venopunción corresponde a Enfermería, verificar la pulsera identificativa (nombre + NUHSA, nunca por nº de box), etiquetar el cuerpo de los tubos y prepararlos en orden CLSI: 1.º Azul (Citrato-Coagulación), 2.º Amarillo/Rojo (Suero-Bioquímica) y 3.º Morado (EDTA-Hemograma).',
            isOptimal: true,
            points: 10,
            feedback: 'Rigor total: respeto competencial, identificación inequívoca, etiquetado en cuerpo del envase (no en tapón) y orden CLSI impecable.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 3 · Accidente biológico percutáneo al recoger instrumental',
        situationNarrative: 'Al retirar el material usado observas una aguja mal desechada fuera del contenedor amarillo rígido (que además supera el 90 % de su capacidad) y sufres un pinchazo superficial en el índice.',
        question: '¿Qué secuencia inmediata debes aplicar según el protocolo de accidente biológico del SAS?',
        options: [
          {
            label: 'Exprimir con fuerza el dedo, frotar con cepillo quirúrgico y sumergirlo en hipoclorito sódico (lejía pura) durante 5 minutos.',
            isOptimal: false,
            points: -5,
            feedback: 'Contraindicado: la lejía y el cepillado dañan la barrera tisular y favorecen la penetración vírica.'
          },
          {
            label: 'Retirar guante, dejar fluir sangre bajo agua corriente sin estrujar violentamente, lavar con agua y jabón, aplicar antiséptico (clorhexidina o povidona), cubrir con apósito impermeable, comunicar a Supervisión (parte CATI + datos paciente fuente) y acudir de inmediato a Preventiva/UPRL o Urgencias (<72 h, ideal primeras 2-4 h).',
            isOptimal: true,
            points: 10,
            feedback: 'Protocolo oficial completo. Además debe sustituirse el contenedor amarillo rígido porque nunca debe superar el 75-80 % de su capacidad.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR a Supervisión / Preventiva: (S) Accidente biológico percutáneo en dedo índice con aguja hueca en box aislamiento aéreo TBC. (B) Paciente fuente identificada con NUHSA para solicitud de serología VHB/VHC/VIH con consentimiento; TCAE vacunada de VHB con anti-HBs >10. (A) Realizada limpieza inmediata agua+jabón+clorhexidina al 2%. (R) Emitido comunicado CATI, retirado contenedor amarillo sobrellenado (>80%) y acudo a valoración inmediata de Vigilancia de la Salud.'
  },
  {
    id: 'case-03-postop-reten-hipoglucemia',
    code: 'SUP-03',
    title: 'Postoperatorio inmediato con drenaje de Kehr, sonda Foley y deterioro brusco de consciencia',
    unit: 'Planta de Cirugía General · Hospital SAS',
    relatedTopics: [19, 20, 23, 25],
    difficulty: 'intermedio',
    patientBrief: 'Varón de 67 años diabético que regresa de URPA tras cirugía hepatobiliar abierta. Porta tubo en «T» de Kehr, drenaje aspirativo Redón abdominal y sonda vesical Foley de 2 vías.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Recepción en cama quirúrgica y revisión de drenajes',
        situationNarrative: 'Recibes al paciente desde la camilla de traslado a su cama en planta y revisas la colocación de bolsas y botes de drenaje.',
        question: '¿Cómo debe estar preparada la cama quirúrgica y cómo funcionan respectivamente el drenaje de Kehr y el de Redón?',
        options: [
          {
            label: 'Cama quirúrgica SIN almohada y abierta en abanico/fuelle lateral; el tubo en «T» de Kehr es un drenaje PASIVO biliar (colédoco) conectado a bolsa por gravedad, mientras que el Redón es un drenaje ACTIVO por vacío cuyo fuelle debe permanecer retraído; la bolsa de la Foley cuelga bajo el nivel vesical sin tocar el suelo.',
            isOptimal: true,
            points: 10,
            feedback: 'Dominio completo del postoperatorio: cama sin almohada antiaspiración, Kehr pasivo biliar, Redón activo con vacío comprobado y Foley en circuito cerrado declive.'
          },
          {
            label: 'Conectar el tubo en «T» de Kehr al vacío central de pared a máxima presión y desconectar la sonda Foley para pasarla por encima del abdomen.',
            isOptimal: false,
            points: -5,
            feedback: 'Grave error: aspirar a alta presión el colédoco lesiona la vía biliar y desconectar la sonda Foley rompe el circuito cerrado ITU-Zero.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Toma de constantes y respuesta ante emergencia en planta',
        situationNarrative: 'Dos horas después entras a tomar constantes: piel fría y muy sudorosa, pulso radial rápido, abre los ojos solo al estímulo doloroso (2), emite sonidos incomprensibles (2) y retira al dolor en flexión (4). De repente presenta vómito oscuro en «posos de café».',
        question: '¿Qué puntuación de Glasgow presenta, cómo se denomina ese vómito y cuál es tu actuación inmediata como TCAE?',
        options: [
          {
            label: 'Glasgow 8 puntos (O2+V2+M4 = deterioro grave), presenta hematemesis; lateralizas inmediatamente la cabeza/cuerpo en posición de seguridad para evitar broncoaspiración, pides ayuda urgente a Enfermería/Médico sin dejarlo solo y acercas carro/aspirador y glucómetro.',
            isOptimal: true,
            points: 10,
            feedback: 'Cálculo exacto (2+2+4 = 8, umbral crítico de protección de vía aérea), identificación de hematemesis (digestiva en posos de café) y prioridad vital ABC: proteger vía aérea lateralizando y alertar al equipo.'
          },
          {
            label: 'Glasgow 0 puntos, presenta hemoptisis; le das un vaso de agua con azúcar por boca inmediatamente.',
            isOptimal: false,
            points: -5,
            feedback: 'Nunca existe Glasgow 0 (el mínimo es 3), posos de café con vómito es hematemesis (no hemoptisis) y dar líquidos por boca a un paciente con Glasgow 8 provoca broncoaspiración grave.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR Urgente a Enfermería/Cirugía: (S) Deterioro neurológico agudo (Glasgow 8: O2-V2-M4), diaforesis fría y episodio de hematemesis en posos de café en postoperatorio biliar. (B) Diabético operado hoy con Kehr permeable bilioso y Redón con vacío conservado. (A) Colocado en decúbito lateral de seguridad manteniendo vía aérea libre, preparado aspirador, toma de O2 y glucómetro capilar. (R) Precisa valoración médica/enfermera inmediata a pie de cama.'
  }
  ,
  {
    id: 'case-04-disfagia-ictus',
    code: 'SUP-04',
    title: 'Paciente con ictus hemisférico derecho, disfagia orofaríngea y transferencia al sillón',
    unit: 'Unidad de Ictus / Neurología · Hospital SAS',
    relatedTopics: [12, 21, 22, 23],
    difficulty: 'oposicion_sas',
    patientBrief: 'Mujer de 74 años con hemiplejia izquierda secundaria a ictus isquémico (lado derecho sano) y disfagia orofaríngea a líquidos diagnosticada mediante test MECV-V (pautada viscosidad néctar). Escala de caídas Downton = 4 puntos.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Transferencia segura de la cama al sillón',
        situationNarrative: 'Debes levantarla al sillón antes del almuerzo aplicando ergonomía y prevención de caídas.',
        question: '¿Dónde colocas el sillón y qué medidas de seguridad aplicas?',
        options: [
          {
            label: 'Frenas la cama, colocas el sillón pegado a su LADO DERECHO (lado sano) para que pivote sobre su pierna fuerte, le pones calzado cerrado antideslizante y realizas incorporación gradual vigilando mareo ortostático.',
            isOptimal: true,
            points: 10,
            feedback: 'Técnica biomecánica óptima: apoyar siempre la transferencia por el hemicuerpo sano con cama frenada y calzado cerrado (Downton >= 3 implica alto riesgo de caídas).'
          },
          {
            label: 'Colocas el sillón en su lado izquierdo paralizado y la levantas en calcetines tirando de sus axilas.',
            isOptimal: false,
            points: -5,
            feedback: 'Alto riesgo de caída y subluxación dolorosa del hombro hemipléjico.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Administración segura del almuerzo y líquidos',
        situationNarrative: 'Llega la bandeja de cocina (identificas antes su pulsera, nunca por nº de cama) y un familiar intenta darle caldo líquido con fideos usando una pajita.',
        question: '¿Cómo intervienes y administras la ingesta de forma segura?',
        options: [
          {
            label: 'Permites la pajita y le extiendes el cuello hacia atrás para que baje antes el líquido.',
            isOptimal: false,
            points: -5,
            feedback: 'Peligro grave de broncoaspiración: pajitas, dobles texturas (caldo con fideos) e hiperextensión cervical abren la glotis provocando aspiración traqueal.'
          },
          {
            label: 'Retiras amablemente la pajita y evitas dobles texturas; te sientas frente a ella a su altura visual en Fowler 90º, espesas el agua/caldo colado a textura néctar, das cucharadas pequeñas con ligera flexión cervical (mentón al pecho) y la mantienes sentada 30-60 min tras comer.',
            isOptimal: true,
            points: 10,
            feedback: 'Cumplimiento estricto del protocolo de disfagia y educación sanitaria familiar del SSPA.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 3 · Episodio agudo de atragantamiento (OVACE)',
        situationNarrative: 'Un visitante de la cama contigua se atraganta con un trozo de manzana: no puede hablar, no emite sonido al intentar toser y se lleva ambas manos al cuello con cianosis incipiente, permaneciendo consciente.',
        question: '¿Qué maniobra ejecutas de inmediato?',
        options: [
          {
            label: 'Pides ayuda y alternas series de 5 golpes interescapulares firmes (inclinándolo hacia delante) con 5 compresiones abdominales (Maniobra de Heimlich); si perdiera la consciencia, lo tumbas en el suelo e inicias RCP 30:2.',
            isOptimal: true,
            points: 10,
            feedback: 'Algoritmo ERC exacto ante obstrucción grave de vía aérea en adulto consciente.'
          },
          {
            label: 'Introduces tus dedos a ciegas hasta el fondo de la garganta y le das un vaso de agua.',
            isOptimal: false,
            points: -5,
            feedback: 'El barrido digital a ciegas está prohibido porque impacta aún más el cuerpo extraño contra la glotis.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR a Enfermería: (S) Paciente con hemiplejia izquierda y disfagia transferida por su lado derecho sano al sillón; ingesta oral completada a textura néctar sin tos ni voz húmeda. (B) Downton 4 puntos, realizada educación sanitaria al familiar retirando pajitas y dobles texturas. (A) Higiene bucal post-ingesta realizada sin restos en carrillos; permanece incorporada 45 min. (R) Dejar cama baja frenada con timbre accesible al acostarla.'
  },
  {
    id: 'case-05-sm-agitacion-contencion',
    code: 'SUP-05',
    title: 'Ingreso involuntario urgente en Salud Mental y contención mecánica parcial humanizada',
    unit: 'Unidad de Hospitalización de Salud Mental (UHSM) · Hospital General SAS',
    relatedTopics: [9, 12, 26],
    difficulty: 'oposicion_sas',
    patientBrief: 'Varón de 34 años traído por 061 en episodio psicótico agudo con alucinaciones auditivas imperativas e intensa agitación psicomotriz con riesgo inminente de autolesión.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Acogida segura, control ambiental y desescalada inicial',
        situationNarrative: 'Ingresa de forma involuntaria urgente en la UHSM integrada en el Hospital General.',
        question: '¿Qué medidas ambientales y de comunicación aplicas en primer lugar y qué plazos judiciales rigen el ingreso involuntario urgente?',
        options: [
          {
            label: 'Retiras objetos peligrosos (cinturón, cordones, mecheros, cristal), reduces estímulos aplicando desescalada verbal serena a distancia de seguridad sin bloquear la salida; sabiendo que el hospital debe comunicar el ingreso urgente al Juez en <= 24 h (ratificación judicial en <= 72 h).',
            isOptimal: true,
            points: 10,
            feedback: 'Exacto: control ambiental preventivo, desescalada verbal como 1.er escalón y garantía judicial del Art. 763 LEC (24 h / 72 h).'
          },
          {
            label: 'Lo encierras con sábanas atadas sin orden médica y sin avisar al Juzgado porque ya firmó su hermano.',
            isOptimal: false,
            points: -5,
            feedback: 'Ilegal y peligroso: ningún familiar suple la autorización/ratificación judicial y jamás se usan sábanas ni contenciones sin indicación facultativa.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Ejecución técnica de contención mecánica parcial',
        situationNarrative: 'Pese a la desescalada verbal y la medicación prescrita, intenta golpearse violentamente la cabeza contra la pared. El psiquiatra indica contención mecánica parcial temporal con sistema magnético homologado.',
        question: '¿Cómo se organiza el equipo y qué puntos anatómicos se sujetan en una contención parcial de 3 puntos?',
        options: [
          {
            label: 'Interviene un equipo coordinado de 5 profesionales (1 líder en la cabeza que dirige y habla al paciente + 1 por cada extremidad), fijando cinturón abdominal más dos extremidades EN DIAGONAL (ej. muñeca derecha y tobillo izquierdo), con cabecero a 30º y vigilancia cada 15-30 minutos.',
            isOptimal: true,
            points: 10,
            feedback: 'Protocolo oficial del SAS: sujeción parcial siempre en diagonal con cintura, cabecero elevado 30º antiaspiración y revisión estrecha de perfusión distal e hidratación.'
          },
          {
            label: 'Se sujeta únicamente el cinturón abdominal dejando brazos y piernas sueltos con la cama plana a 0º.',
            isOptimal: false,
            points: -5,
            feedback: 'Sujetar solo la cintura sin diagonal permite que el paciente se deslice por el lateral sufriendo asfixia mecánica.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR en UHSM: (S) Aplicada contención mecánica parcial homologada (cintura + diagonal MSD/MII) bajo prescripción médica escrita por riesgo autolítico agudo. (B) Ingreso involuntario urgente comunicado al Juzgado (<24h), retirados cordones y objetos lesivos. (A) Cabecero a 30º, relleno capilar y pulsos distales conservados sin compresión nerviosa. (R) Programado control cada 15 min de constantes, confort, hidratación y eliminación para desescalar y retirar sujeción lo antes posible.'
  },
  {
    id: 'case-06-esterilizacion-plasma-bowie',
    code: 'SUP-06',
    title: 'Turno de mañana en la Central de Esterilización: Bowie-Dick, óptica termosensible e implante',
    unit: 'Central de Esterilización · Bloque Quirúrgico SAS',
    relatedTopics: [16, 17, 25],
    difficulty: 'oposicion_sas',
    patientBrief: 'Inicias el turno de las 08:00 h en la Central de Esterilización. Tienes que poner en marcha los autoclaves de vapor, lavar pinzas de Kocher con sangre reciente y esterilizar una óptica laparoscópica termosensible.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Puesta en marcha matinal del autoclave y lavado en zona sucia',
        situationNarrative: 'En zona sucia (presión negativa) llegan cajas con pinzas de Kocher (con dientes) manchadas de sangre, mientras en zona limpia vas a arrancar el autoclave de prevacío.',
        question: '¿Cómo inicias el lavado del instrumental con sangre y cómo ejecutas el Test de Bowie-Dick?',
        options: [
          {
            label: 'Lavas inicialmente las pinzas abiertas con agua fría/tibia (< 40 ºC) y detergente enzimático para no coagular proteínas hemáticas (secando después al completo); y realizas el Test químico de Bowie-Dick (Clase 2) con la cámara del autoclave VACÍA (solo el paquete de prueba junto al desagüe) para verificar la extracción de aire.',
            isOptimal: true,
            points: 10,
            feedback: 'Dominio técnico total de zona sucia y control diario de prevacío.'
          },
          {
            label: 'Sumerges las pinzas cerradas en agua hirviendo a 95 ºC con estropajo metálico y metes el Bowie-Dick dentro de una carga llena de sábanas.',
            isOptimal: false,
            points: -5,
            feedback: 'El agua muy caliente fija la sangre al metal, el estropajo destruye el pasivado y el Bowie-Dick exige cámara vacía.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Elección de envoltorio y control biológico en Peróxido de Hidrógeno',
        situationNarrative: 'En zona limpia debes empaquetar una óptica termosensible para esterilizarla en el equipo de Gas Plasma de Peróxido de Hidrógeno, además de validar un lote de autoclave con prótesis implantable.',
        question: '¿Qué material está PROHIBIDO meter en el Peróxido de Hidrógeno y qué espora biológica comparten ambos equipos?',
        options: [
          {
            label: 'En Peróxido de Hidrógeno está PROHIBIDA la celulosa (papel, gasas de algodón, textil) y líquidos, debiendo empaquetarse en polipropileno/Tyvek®; y tanto el Autoclave de Vapor como el Peróxido de Hidrógeno utilizan como control biológico esporas de Geobacillus stearothermophilus.',
            isOptimal: true,
            points: 10,
            feedback: 'Exacto: la celulosa absorbe el H2O2 abortando el ciclo, y Geobacillus stearothermophilus valida vapor y peróxido (mientras que Bacillus atrophaeus valida óxido de etileno y Poupinel).'
          },
          {
            label: 'Envuelves la óptica en gasas de algodón y papel crepé de celulosa usando esporas de Escherichia coli.',
            isOptimal: false,
            points: -5,
            feedback: 'La celulosa invalida la esterilización por plasma de peróxido de hidrógeno.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR a Supervisión de Esterilización: (S) Autoclaves de prevacío operativos con Test de Bowie-Dick virado uniforme sin bolsas de aire. (B) Óptica laparoscópica procesada en Peróxido de Hidrógeno envuelta en Tyvek® (cero celulosa). (A) Lote con material implantable retenido hasta lectura negativa certificada del indicador biológico de Geobacillus stearothermophilus y almacenado en zona estéril (presión positiva, 18-22 ºC). (R) Trazabilidad informática completa registrada.'
  },
  {
    id: 'case-07-paliativos-agonia-postmortem',
    code: 'SUP-07',
    title: 'Cuidados al final de la vida en habitación individual, Voluntad Vital y amortajamiento',
    unit: 'Planta de Oncología / Cuidados Paliativos · Hospital SAS',
    relatedTopics: [9, 14, 29],
    difficulty: 'intermedio',
    patientBrief: 'Paciente de 72 años en situación terminal de últimos días (agonía) alojada en habitación individual (Ley 2/2010), con infusor elastomérico subcutáneo y Declaración de Voluntad Vital Anticipada inscrita en Diraya.',
    phases: [
      {
        phaseTitle: 'Fase 1 · Confort bucal en agonía y respeto a la Voluntad Vital Anticipada',
        situationNarrative: 'La paciente presenta intensa sequedad bucal (xerostomía) y estertores; un sobrino recién llegado exige trasladarla a UCI para intubarla en contra de lo inscrito en su Voluntad Vital Anticipada.',
        question: '¿Qué prevalece legalmente según la Ley 5/2003 de Andalucía y qué cuidado aplicas como TCAE?',
        options: [
          {
            label: 'Prevalece SIEMPRE la Voluntad Vital Anticipada válidamente inscrita por la paciente sobre la opinión de los familiares (avisando al médico/enfermera para atender al familiar); colocas postura cómoda semiprona y alivias la xerostomía humedeciendo frecuentemente boca y labios con gasas húmedas frías sin forzar líquidos.',
            isOptimal: true,
            points: 10,
            feedback: 'Respeto impecable a la Ley 5/2003 y Ley 2/2010 de Andalucía y cuidados de excelencia en situación de últimos días.'
          },
          {
            label: 'Anulas el testamento vital porque manda el familiar presente y le das de beber medio litro de agua con pajita tumbada boca arriba.',
            isOptimal: false,
            points: -5,
            feedback: 'Vulnera el Art. 7 de la Ley 5/2003 y provocaría asfixia por aspiración.'
          }
        ]
      },
      {
        phaseTitle: 'Fase 2 · Actuación tras parada y cuidados post-mortem',
        situationNarrative: 'Horas más tarde cesa la respiración en paz acompañada de su familia (muerte natural esperada, NO judicial).',
        question: '¿Cuándo y cómo debes realizar los cuidados post-mortem (amortajamiento)?',
        options: [
          {
            label: 'Únicamente DESPUÉS de que el médico certifique oficialmente el éxitus y tras respetar un tiempo íntimo de despedida familiar; realizas higiene antes de que aparezca el rigor mortis (2-4 h), colocas su prótesis dental cerrando ojos y mandíbula sobre pequeña almohada, retiras vías (al NO ser caso judicial) y pones DOBLE identificación (en cuerpo/muñeca y en el exterior del sudario).',
            isOptimal: true,
            points: 10,
            feedback: 'Procedimiento post-mortem completo y humanizado conforme a protocolos del SAS.'
          },
          {
            label: 'Inicias el amortajamiento inmediatamente sin esperar a que el médico confirme el fallecimiento y pones solo el número de habitación con rotulador en la sábana.',
            isOptimal: false,
            points: -5,
            feedback: 'Jamás se inicia ningún cuidado post-mortem sin certificación médica previa del fallecimiento, y es obligatoria la doble identificación nominal con NUHSA.'
          }
        ]
      }
    ],
    nursingHandoverSBAR: 'SBAR Post-Mortem: (S) Éxitus certificado por facultativo a las 11:40 h tras situación de últimos días confortable en compañía familiar. (B) Respetada Voluntad Vital Anticipada y privacidad en habitación individual. (A) Realizados cuidados post-mortem completos previos al rigor mortis, colocada prótesis dental y verificada doble etiqueta identificativa (pulsera corporal + exterior del sudario). (R) Entregadas pertenencias bajo inventario firmado a la familia y coordinado traslado discreto a mortuorio.'
  }
];


export const PROCEDURE_ORDER_EXERCISES: ProcedureOrderExercise[] = [
  {
    id: 'proc-01-donning',
    title: 'Colocación del EPI completo antes de entrar en aislamiento (Donning)',
    topicId: 15,
    epigraphId: 'T15-EP3',
    description: 'Ordena del 1.º al 5.º paso la secuencia estándar de colocación del Equipo de Protección Individual.',
    orderedSteps: [
      'Realizar higiene previa de manos (retirando joyas y con manos secas)',
      'Colocar la Bata impermeable cubriendo torso y atándola detrás',
      'Colocar la Mascarilla quirúrgica o respirador FFP2/FFP3 ajustando puente nasal',
      'Colocar las Gafas protectoras o pantalla facial antisalpicaduras',
      'Colocar los Guantes en último lugar extendiéndolos sobre los puños de la bata'
    ],
    clinicalTip: 'Regla B-M-G-Gu: Los guantes van al final montados sobre el elástico de la manga de la bata.'
  },
  {
    id: 'proc-02-doffing',
    title: 'Retirada segura del EPI contaminado (Doffing)',
    topicId: 15,
    epigraphId: 'T15-EP3',
    description: 'Ordena de más contaminado a más limpio la secuencia de retirada del EPI para evitar autoinoculación.',
    orderedSteps: [
      'Retirar los Guantes (elemento más contaminado) mediante técnica guante-con-guante',
      'Retirar las Gafas o pantalla facial sujetándolas únicamente por las patillas o cinta trasera',
      'Desatar y retirar la Bata enrollándola de dentro hacia fuera sin sacudir',
      'Retirar la Mascarilla o respirador FFP2/FFP3 (fuera del box aéreo) sujetando solo por las gomas traseras',
      'Realizar Higiene final completa de las manos'
    ],
    clinicalTip: 'La mascarilla respiratoria se retira al final fuera de la habitación y tocando solo las cintas.'
  },
  {
    id: 'proc-03-bedbath',
    title: 'Orden anatómico del Baño Completo en Cama del paciente encamado',
    topicId: 19,
    epigraphId: 'T19-EP2',
    description: 'Ordena secuencialmente las 7 regiones anatómicas siguiendo el principio de limpio a sucio y de arriba abajo.',
    orderedSteps: [
      'Ojos (del ángulo interno al externo solo con agua/suero, sin jabón), cara, orejas y cuello',
      'Miembros superiores: hombros, brazos, axilas y manos',
      'Tórax y mamas (secando pliegues submamarios)',
      'Abdomen y pliegues inguinales',
      'Miembros inferiores: muslos, piernas y pies (secando espacios interdigitales)',
      'Espalda y nalgas en decúbito lateral (aplicando hidratación/AGHO)',
      'Región genital y perianal en último lugar (cambiando antes el agua y limpiando de pubis a ano)'
    ],
    clinicalTip: 'En el varón recuerda restituir el prepucio tras lavar el glande para prevenir parafimosis.'
  },
  {
    id: 'proc-04-tubes',
    title: 'Orden CLSI de llenado de Tubos de Extracción Sanguínea por vacío',
    topicId: 18,
    epigraphId: 'T18-EP3',
    description: 'Ordena del 1.º al 6.º el orden de llenado de tubos para impedir contaminación cruzada de aditivos (como el potasio del EDTA).',
    orderedSteps: [
      'Frascos estériles de Hemocultivo (microbiología)',
      'Tubo tapón Azul celeste (Citrato sódico 9:1 para Coagulación)',
      'Tubo tapón Rojo o Amarillo-Oro (con gel separador sin anticoagulante para Suero/Bioquímica)',
      'Tubo tapón Verde (Heparina de litio/sodio para Plasma urgente)',
      'Tubo tapón Morado o Lila (EDTA para Hemograma y Banco de Sangre)',
      'Tubo tapón Gris (Fluoruro/Oxalato para Glucemia y Lactato)'
    ],
    clinicalTip: 'Mnemotecnia He-Ci-Su-He-ED-Flu: el EDTA morado va detrás de bioquímica para no causar falsa hiperpotasemia.'
  }
  ,
  {
    id: 'proc-05-kubler-ross',
    title: 'Las 5 Etapas Psicológicas de Elisabeth Kübler-Ross ante el proceso de muerte / duelo',
    topicId: 29,
    epigraphId: 'T29-EP2',
    description: 'Ordena cronológicamente del 1.º al 5.º estadio el modelo clásico de adaptación emocional de Kübler-Ross.',
    orderedSteps: [
      'Negación y aislamiento («No puede ser verdad, habrá un error en las pruebas»)',
      'Ira, rabia o cólera («¿Por qué me pasa esto a mí? Todo está mal»)',
      'Negociación o Pacto («Si supero este mes y llego a ver a mi nieto, prometo...»)',
      'Depresión (tristeza reactiva y duelo preparatorio silencioso de despedida)',
      'Aceptación (serenidad final, paz interior y desprendimiento tranquilo)'
    ],
    clinicalTip: 'Mnemotecnia N-I-N-D-A: Negación -> Ira -> Negociación -> Depresión -> Aceptación.'
  },
  {
    id: 'proc-06-pinchazo-sas',
    title: 'Protocolo inmediato ante Accidente Biológico Percutáneo (Pinchazo con aguja)',
    topicId: 13,
    epigraphId: 'T13-EP2',
    description: 'Ordena del 1.º al 5.º paso la actuación inmediata del TCAE tras sufrir un pinchazo accidental.',
    orderedSteps: [
      'Retirar el objeto punzante y dejar fluir la sangre 2-3 min bajo agua corriente (sin exprimir violentamente ni usar lejía)',
      'Lavar concienzudamente la zona con abundante agua y jabón',
      'Aplicar antiséptico tópico en la herida (clorhexidina al 2 % o povidona yodada) y cubrir con apósito impermeable',
      'Comunicar de inmediato a Supervisión identificando al paciente fuente y cumplimentando el parte CATI',
      'Acudir de urgencia a Medicina Preventiva / UPRL o Urgencias para serología y profilaxis post-exposición (ideal <2-4 h, siempre <72 h)'
    ],
    clinicalTip: 'Recuerda la regla 30-3-0,3 % (VHB - VHC - VIH) y que está prohibido echar lejía o cepillar la herida.'
  },
  {
    id: 'proc-07-svb-adulto-erc',
    title: 'Algoritmo ERC de Soporte Vital Básico (SVB y DEA) en Adulto',
    topicId: 23,
    epigraphId: 'T23-EP1',
    description: 'Ordena del 1.º al 6.º paso la secuencia oficial de actuación ante una posible parada cardiorrespiratoria en adulto.',
    orderedSteps: [
      'Garantizar la seguridad de la escena para el reanimador y la víctima',
      'Comprobar consciencia sacudiendo suavemente los hombros y preguntando en voz alta',
      'Abrir la vía aérea (maniobra frente-mentón) y comprobar si respira normalmente (Ver, Oír, Sentir máximo 10 segundos)',
      'Alertar al 112 / equipo de paradas intrahospitalario y solicitar de inmediato un DEA/DESA',
      'Iniciar compresiones torácicas de alta calidad en el centro del pecho (30 compresiones a 5-6 cm y 100-120/min : 2 ventilaciones)',
      'Encender el DEA en cuanto llegue, adherir los parches siguiendo las instrucciones sin tocar al paciente en el análisis/descarga y reanudar 2 min de RCP 30:2'
    ],
    clinicalTip: 'Las respiraciones agónicas (gasping/boqueadas) equivalen a NO respirar normalmente e indican iniciar RCP inmediata.'
  }
];
