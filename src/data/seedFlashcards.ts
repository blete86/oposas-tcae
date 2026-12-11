import { FlashcardItem } from '../types/domain';

const today = new Date().toISOString();

export const SEED_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-01',
    topicId: 1,
    epigraphId: 'T01-EP1',
    category: 'legislacion',
    front: '¿Cuáles son los 4 Valores Superiores del ordenamiento jurídico según el Art. 1.1 de la CE 1978?',
    back: 'Libertad, Justicia, Igualdad y Pluralismo político (Regla: LI-JU-IG-PLU). ¡Ojo! Ni la dignidad (10.1) ni la solidaridad (Art. 2) están en el 1.1.',
    origin: 'didactico_propio',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-02',
    topicId: 1,
    epigraphId: 'T01-EP2',
    category: 'trampa_sas',
    front: '¿Cabe Recurso de Amparo ante el Tribunal Constitucional por vulneración del Art. 43 CE (Protección de la Salud)?',
    back: 'NO. El Art. 43 está en el Capítulo III del Título I (Principios rectores). El amparo solo protege el Art. 14, la Sección 1.ª (Arts. 15-29) y la objeción de conciencia (30.2).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-03',
    topicId: 1,
    epigraphId: 'T01-EP1',
    category: 'legislacion',
    front: '¿Qué 3 artículos de la Constitución Española se han reformado y en qué años?',
    back: '1) Art. 13.2 en 1992 ("y pasivo" en elecciones municipales). 2) Art. 135 en 2011 (estabilidad presupuestaria). 3) Art. 49 en febrero de 2024 ("personas con discapacidad"). Todas por vía Art. 167.',
    origin: 'didactico_propio',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-04',
    topicId: 15,
    epigraphId: 'T15-EP3',
    category: 'procedimiento',
    front: 'Orden exacto de COLOCACIÓN (Donning) y RETIRADA (Doffing) del EPI completo',
    back: 'PONER: 1.º Bata -> 2.º Mascarilla/FFP2 -> 3.º Gafas/Pantalla -> 4.º Guantes (sobre puños).
QUITAR: 1.º Guantes -> 2.º Gafas -> 3.º Bata -> 4.º Mascarilla (fuera del box y por las gomas) + Higiene de manos.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-05',
    topicId: 15,
    epigraphId: 'T15-EP3',
    category: 'trampa_sas',
    front: '¿Qué presión de aire lleva la habitación en Aislamiento Aéreo (Tuberculosis) frente a Aislamiento Protector/Inverso (Neutropénico)?',
    back: 'Aislamiento Aéreo = Presión NEGATIVA (impide que los bacilos salgan al pasillo).
Aislamiento Protector/Inverso = Presión POSITIVA (impide que gérmenes del pasillo entren al paciente inmunodeprimido).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-06',
    topicId: 15,
    epigraphId: 'T15-EP2',
    category: 'procedimiento',
    front: 'Tiempos oficiales OMS de Higiene de Manos y excepción crítica frente a Clostridioides difficile',
    back: 'Solución hidroalcohólica: 20-30 segundos.
Agua y jabón: 40-60 segundos.
Excepción crítica: ante esporas de C. difficile (o sarna/norovirus) es OBLIGATORIO lavar con agua y jabón (el alcohol no mata esporas).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-07',
    topicId: 27,
    epigraphId: 'T27-EP3',
    category: 'valores',
    front: 'Escala de Norton vs Escala de Braden: parámetros, rango y sentido de la puntuación',
    back: 'Ambas son INVERSAS (menos puntos = MÁS riesgo de UPP).
• Norton (5 ítems, 5-20 pts): Estado físico, Mental, Actividad, Movilidad, Incontinencia (<=14 riesgo; <=12 alto).
• Braden (6 ítems, 6-23 pts): Percepción sensorial, Humedad, Actividad, Movilidad, Nutrición, Fricción/roce (<=12 alto riesgo).',
    origin: 'editorial_academia',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-08',
    topicId: 8,
    epigraphId: 'T08-EP3',
    category: 'legislacion',
    front: 'Prescripción de Faltas Disciplinarias en el Estatuto Marco (Art. 72 Ley 55/2003)',
    back: '• Muy graves: 4 años.
• Graves: 2 años.
• Leves: 6 meses.
(¡No confundir con los 3 años del TREBEP general!).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  }
  ,
  {
    id: 'fc-09',
    topicId: 2,
    epigraphId: 'T02-EP3',
    category: 'legislacion',
    front: 'Art. 55 Estatuto Andalucía (LO 2/2007): ¿Qué es EXCLUSIVO (55.1), COMPARTIDO (55.2) y EJECUTIVO (55.3) en salud?',
    back: '• 55.1 EXCLUSIVA: Organización/inspección centros + Ordenación farmacéutica + Investigación terapéutica.
• 55.2 COMPARTIDA: Sanidad interior + Salud pública + Prestaciones + Régimen estatutario.
• 55.3 EJECUCIÓN: Productos farmacéuticos.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-10',
    topicId: 2,
    epigraphId: 'T02-EP2',
    category: 'trampa_sas',
    front: '¿En qué artículo del Estatuto de Autonomía de Andalucía está la Voluntad Vital Anticipada frente a la Segunda Opinión Médica?',
    back: '• Art. 20: Voluntad Vital Anticipada, tratamiento del dolor y dignidad en el proceso de muerte.
• Art. 22.2: Segunda opinión facultativa, libre elección, tiempos máximos y consejo genético.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-11',
    topicId: 3,
    epigraphId: 'T03-EP3',
    category: 'trampa_sas',
    front: '¿Quién ELABORA, quién APRUEBA y a quién se REMITE el Plan Andaluz de Salud (Arts. 31-32 Ley 2/1998)?',
    back: '1.º ELABORA: Consejería competente en Salud.
2.º APRUEBA: Consejo de Gobierno de la Junta de Andalucía.
3.º SE REMITE: Al Parlamento de Andalucía para su conocimiento y estudio (¡no lo aprueba el Parlamento!).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-12',
    topicId: 4,
    epigraphId: 'T04-EP1',
    category: 'legislacion',
    front: 'Naturaleza jurídica del SAS y sus 4 Direcciones Generales vigentes (Decreto 189/2026)',
    back: 'Naturaleza: AGENCIA ADMINISTRATIVA (Art. 65 LAJA).
Bajo Dirección Gerencia tiene 4 DD.GG.:
1) Asistencia Sanitaria y Resultados en Salud.
2) Recursos Económicos y Financieros, y Contratación.
3) Personal.
4) Transformación e Infraestructuras Sanitarias (nueva en 2026).',
    origin: 'didactico_propio',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-13',
    topicId: 4,
    epigraphId: 'T04-EP2',
    category: 'concepto',
    front: 'Diferencia entre Consultorio Local y Consultorio Auxiliar en el SAS (Decreto 197/2007)',
    back: '• Consultorio LOCAL: En un municipio de la ZBS que NO dispone de Centro de Salud.
• Consultorio AUXILIAR: En un barrio, pedanía o núcleo menor de un municipio que YA tiene Centro de Salud o Consultorio Local.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-14',
    topicId: 8,
    epigraphId: 'T08-EP1',
    category: 'legislacion',
    front: 'Topes máximos del nombramiento estatutario INTERINO tras el RDL 12/2022 (Art. 9 Ley 55/2003)',
    back: '1) Plaza vacante: máx. 3 años.
2) Programas temporales: máx. 3 años.
3) Exceso o acumulación de tareas: máx. 9 MESES dentro de un período de 18 MESES (desapareció el antiguo eventual de 12 en 24).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-15',
    topicId: 16,
    epigraphId: 'T16-EP2',
    category: 'procedimiento',
    front: 'Código oficial de colores en el Plan de Gestión de Residuos del SAS (Grupos I, II, IIIA, IIIB y IV)',
    back: '• Grupo I (Urbano): Bolsa NEGRA + reciclaje.
• Grupo II (Sanitario no peligroso): Bolsa MARRÓN.
• Grupo IIIA (Biosanitario/punzante, sangre >100 ml): Rígido VERDE y rígido AMARILLO.
• Grupo IIIB (Citostáticos): Contenedor rígido ROJO (incineración >=1000 ºC).
• Grupo IV (Radiactivos): ENRESA.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-16',
    topicId: 17,
    epigraphId: 'T17-EP3',
    category: 'trampa_sas',
    front: 'Esporas de Control Biológico en Esterilización y prohibición clave del Peróxido de Hidrógeno',
    back: '• Autoclave de Vapor y Peróxido de Hidrógeno: Geobacillus stearothermophilus.
• Óxido de Etileno y Poupinel: Bacillus atrophaeus (subtilis).
• En Gas Plasma de Peróxido de Hidrógeno está PROHIBIDA la CELULOSA (papel, gasas, algodón, lino).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-17',
    topicId: 17,
    epigraphId: 'T17-EP3',
    category: 'procedimiento',
    front: '¿Qué es y cómo se realiza el Test de Bowie-Dick?',
    back: 'Control QUÍMICO específico (Clase 2 ISO 11140) que se hace A DIARIO a primera hora en autoclaves de prevacío con la CÁMARA VACÍA (solo el paquete de prueba junto al desagüe) para comprobar la extracción de aire (eficacia del vacío) y penetración uniforme del vapor.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-18',
    topicId: 18,
    epigraphId: 'T18-EP3',
    category: 'trampa_sas',
    front: '¿Qué muestras microbiológicas tienen PROHIBIDO entrar en la nevera (4 ºC) ante una demora?',
    back: '1) Líquido Cefalorraquídeo (LCR para microbiología).
2) Hemocultivos.
3) Exudado uretral/cervical para Gonococo.
Se mantienen a temperatura ambiente o estufa a 35-37 ºC (en cambio urocultivo, esputo y coprocultivo SÍ van a nevera 4 ºC).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-19',
    topicId: 18,
    epigraphId: 'T18-EP3',
    category: 'procedimiento',
    front: 'Orden CLSI de llenado de tubos de sangre y color de cada tapón',
    back: '1.º Hemocultivos -> 2.º AZUL (Citrato: Coagulación) -> 3.º ROJO/AMARILLO (Suero: Bioquímica/Serología) -> 4.º VERDE (Heparina) -> 5.º MORADO/LILA (EDTA: Hemograma) -> 6.º GRIS (Fluoruro: Glucosa). Tapón NEGRO = VSG.',
    origin: 'editorial_academia',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-20',
    topicId: 27,
    epigraphId: 'T27-EP2',
    category: 'valores',
    front: 'Categorías I a IV de Úlceras por Presión (GNEAUPP) y 3 prácticas PROHIBIDAS en el SAS',
    back: '• I: Piel íntegra con eritema NO blanqueable.
• II: Dermis parcial o FLICTENA (ampolla).
• III: Grasa subcutánea (sin ver músculo/hueso).
• IV: Músculo, tendón o hueso expuesto.
PROHIBIDO: Masajear rojeces, rodetes/flotadores tipo donut y alcoholes/colonias.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  }
  ,
  {
    id: 'fc-21',
    topicId: 5,
    epigraphId: 'T05-EP3',
    category: 'trampa_sas',
    front: 'Plazo de resolución y sentido del silencio en la Ley 1/2014 de Transparencia Pública de Andalucía (Art. 32)',
    back: '• Plazo máximo: 20 DÍAS HÁBILES (ampliables otros 20 hábiles por complejidad/volumen).
• Silencio administrativo: DESESTIMATORIO (negativo).
(¡Ojo!: en la ley estatal es 1 mes, en Andalucía son 20 días hábiles).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-22',
    topicId: 5,
    epigraphId: 'T05-EP1',
    category: 'legislacion',
    front: 'Edad del menor para consentir datos personales (LO 3/2018) vs mayoría sanitaria clínica (Ley 41/2002) y plazo de brecha RGPD',
    back: '• Protección de datos (Art. 7 LOPDGDD): > 14 AÑOS.
• Mayoría sanitaria clínica (Art. 9 Ley 41/2002): 16 AÑOS.
• Notificar brecha de seguridad (Art. 33 RGPD): máx. 72 HORAS.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-23',
    topicId: 6,
    epigraphId: 'T06-EP2',
    category: 'legislacion',
    front: 'Escala de Delegados de Prevención (Art. 35 LPRL) y Nivel más completo de UPRL en el SAS (Orden 11/03/2004)',
    back: '• Escala: <50(1) | 50-100(2) | 101-500(3) | 501-1000(4) | 1001-2000(5) | 2001-3000(6) | 3001-4000(7) | >=4001(8). Comité >=50 trab. (paritario, trimestral).
• En el SAS la UPRL de NIVEL 3 es la que integra las 4 especialidades completas y depende de Dirección Gerencia.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-24',
    topicId: 7,
    epigraphId: 'T07-EP1',
    category: 'legislacion',
    front: 'Regla de Representación Equilibrada (Ley 12/2007) y ámbito de Violencia de Género en Andalucía (Ley 13/2007 mod. Ley 7/2018)',
    back: '• Representación equilibrada: ningún sexo > 60 % ni < 40 %.
• Ley 13/2007 (ref. 2018): incluye violencia física, psicológica, económica, sexual y vicaria CON o SIN relación de pareja previa, y declara víctimas directas a hijas/os menores.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-25',
    topicId: 9,
    epigraphId: 'T09-EP2',
    category: 'legislacion',
    front: 'Plazo mínimo de conservación de la Historia Clínica (Ley 41/2002) y prevalencia de la Voluntad Vital Anticipada (Ley 5/2003)',
    back: '• Conservación HC: mínimo 5 AÑOS contados desde la FECHA DEL ALTA de cada proceso asistencial.
• La Voluntad Vital Anticipada inscrita en Andalucía PREVALECE SIEMPRE sobre la opinión de familiares y representantes.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-26',
    topicId: 10,
    epigraphId: 'T10-EP2',
    category: 'concepto',
    front: 'Las 5 dimensiones del Esquema Nacional de Seguridad (ENS — RD 311/2022) y siglas TIC del SAS',
    back: '• 5 Dimensiones ENS (DAICT): Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad.
• SAS: DIRAYA (Clínica), GERHONTE (RRHH/Turnos), SIGLO (Logística/Almacén), VEC (OEP/Méritos), CGESIC (Soporte).',
    origin: 'didactico_propio',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-27',
    topicId: 19,
    epigraphId: 'T19-EP2',
    category: 'procedimiento',
    front: 'Orden exacto en 7 pasos del Baño Completo en Cama y preparación de la Cama Quirúrgica',
    back: '1.º Ojos (interno->externo sin jabón)/cara/cuello -> 2.º Brazos/manos -> 3.º Tórax/mamas -> 4.º Abdomen -> 5.º Piernas/pies -> 6.º Espalda/nalgas -> 7.º Genitales/ano (SIEMPRE ÚLTIMO, cambio agua, pubis->ano).
• Cama quirúrgica: SIN almohada.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-28',
    topicId: 20,
    epigraphId: 'T20-EP3',
    category: 'valores',
    front: 'Balance Hídrico: ¿Dónde va el Agua Endógena vs Pérdidas Insensibles, y con qué se infla el balón de la sonda Foley?',
    back: '• Agua endógena (+300 ml/24h) suma en ENTRADAS.
• Pérdidas insensibles (~800-900 ml/24h o 0,5 ml/kg/h) suman en SALIDAS.
• El balón de la sonda Foley se infla SOLO con AGUA DESTILADA ESTÉRIL (nunca suero salino).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-29',
    topicId: 21,
    epigraphId: 'T21-EP3',
    category: 'procedimiento',
    front: 'Diferencia entre sondas digestivas Levin, Salem y Sengstaken-Blakemore, y 3 prohibiciones en Disfagia',
    back: '• Levin = 1 luz | Salem = 2 luces (aspiración + aire) | Sengstaken-Blakemore = 3 luces y 2 balones (varices esofágicas).
• En Disfagia (Fowler 90º, mentón al pecho): PROHIBIDAS pajitas, jeringas orales y dobles texturas.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-30',
    topicId: 22,
    epigraphId: 'T22-EP2',
    category: 'trampa_sas',
    front: 'Posiciones de Morestin, Kraske y Roser + ¿En qué mano va el bastón?',
    back: '• Morestin = Antitrendelenburg (cabeza más alta: hernia hiato/HTIC).
• Kraske = Navaja Sevillana (prono caderas altas: cirugía hemorroides).
• Roser = Cabeza colgando (lavar pelo/intubar).
• El bastón va SIEMPRE en la mano del LADO SANO (altura trocánter).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  }
  ,
  {
    id: 'fc-31',
    topicId: 11,
    epigraphId: 'T11-EP1',
    category: 'concepto',
    front: 'Diraya: ¿Qué hacen los módulos BDU, MACO y AZAHAR, y cuántos caracteres tiene el NUHSA?',
    back: '• BDU: Base de Datos de Usuarios (asigna el NUHSA = 12 caracteres: "AN" + 10 dígitos).
• MACO: Módulo de Acceso Centralizado de Operadores (permisos y perfiles profesionales).
• AZAHAR: Estación de Cuidados (enfermería y TCAE).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-32',
    topicId: 12,
    epigraphId: 'T12-EP2',
    category: 'concepto',
    front: 'Las 4 áreas del Plan de Humanización del SSPA y la regla de Identificación Inequívoca del Paciente',
    back: '• 4 Áreas Humanización (O-E-A-R): Organizativa, Estructural, Asistencial y Relacional.
• Identificación inequívoca: pulsera con >= 2 identificadores (nombre/apellidos, fecha nacimiento, NUHSA). ¡JAMÁS identificar por número de cama o habitación!',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-33',
    topicId: 13,
    epigraphId: 'T13-EP2',
    category: 'procedimiento',
    front: 'Riesgo de transmisión tras pinchazo ("Regla del 3"), Grupo RD 664/1997 de TBC/VHB/VIH y actuación inmediata',
    back: '• Grupo 3 RD 664/1997: TBC, VHB, VHC y VIH (Grupo 4 = Ébola).
• Riesgo pinchazo: VHB ~30 % | VHC ~3 % | VIH ~0,3 %.
• Actuación: Dejar sangrar bajo agua (PROHIBIDO usar lejía o cepillar), agua y jabón, antiséptico, CATI y Preventiva/UPRL (<72 h, ideal <2-4 h).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-34',
    topicId: 14,
    epigraphId: 'T14-EP1',
    category: 'concepto',
    front: 'Jerarquía de Diego Gracia (Ética de Mínimos vs Máximos) y sede/carácter del Biobanco del SSPA',
    back: '• Nivel 1 Ética de Mínimos (pública): NO MALEFICENCIA y JUSTICIA.
• Nivel 2 Ética de Máximos (privada): AUTONOMÍA y BENEFICENCIA.
• CEA = consultivo NO vinculante. Biobanco SSPA (D. 1/2013): SIN ánimo de lucro, en red con nodo coordinador en GRANADA.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-35',
    topicId: 23,
    epigraphId: 'T23-EP1',
    category: 'valores',
    front: 'RCP ERC Adulto vs Pediátrico sanitario, rango de Glasgow y Regla de los 9 de Wallace',
    back: '• RCP Adulto: 30:2 (5-6 cm, 100-120/min). Niño sanitario: 5 ventilaciones rescate + 15:2 (lactante OVACE: torácicas, NO Heimlich).
• Glasgow: 3 (mínimo) a 15 pts (O4-V5-M6; <=8 coma).
• Wallace adulto: Cabeza 9%, cada brazo 9%, tronco ant. 18%, post. 18%, cada pierna 18%, periné 1% (3.er grado = indolora).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-36',
    topicId: 24,
    epigraphId: 'T24-EP3',
    category: 'trampa_sas',
    front: 'Oxigenoterapia: ¿Cuál es el sistema de ALTO FLUJO de elección en EPOC y rango de Cadena de Frío de Vacunas?',
    back: '• ALTO FLUJO (FiO2 fija exacta, elección EPOC): Mascarilla VENTURI (la mascarilla con reservorio da 80-95% pero es de BAJO flujo).
• Cadena de frío vacunas (Andavac): +2 ºC a +8 ºC (ideal +5 ºC), bandejas centrales, NUNCA en la puerta ni congelar VHB/Td.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-37',
    topicId: 25,
    epigraphId: 'T25-EP3',
    category: 'procedimiento',
    front: 'Colores de Gráfica de Constantes, diferencia Kocher vs Pean y Drenajes Pasivos vs Activos',
    back: '• Gráfica: Negro=Respiración, Azul=T.ª, Rojo=Pulso (NO pulgar), Verde=TA.
• Kocher = hemostasia CON dientes | Pean = SIN dientes | Farabeuf = separador manual.
• Pasivos: Penrose y Tubo en T de KEHR (colédoco biliar). Activos (vacío): Redón y Jackson-Pratt.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-38',
    topicId: 26,
    epigraphId: 'T26-EP1',
    category: 'legislacion',
    front: 'Puerta de entrada a Salud Mental SAS (Decreto 77/2008), papel de FAISEM y regla de Contención Mecánica Parcial',
    back: '• Puerta de entrada especializada: USMC (Unidad de Salud Mental Comunitaria). UHSM está en Hospital General (juez 24h/72h). FAISEM = viviendas/empleo.
• Contención parcial: último recurso, 5 personas (1 líder en cabeza), cintura + 2 extremidades EN DIAGONAL, cabecero 30º y control cada 15-30 min.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-39',
    topicId: 28,
    epigraphId: 'T28-EP2',
    category: 'valores',
    front: 'Vasos del cordón umbilical, Test de Apgar, Prueba del Talón y Calostro vs Leche Madura',
    back: '• Cordón: 2 ARTERIAS y 1 VENA ("AVA"), cura seca sin yodo. Dormir boca arriba (supino).
• Apgar (1' y 5'): Color, FC, Reflejos, Tono, Respiración (7-10 normal).
• Talón: caras LATERALES a las 48-72 h. Calostro: +Proteínas y +IgA secretora, -Grasa que la madura.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-40',
    topicId: 29,
    epigraphId: 'T29-EP1',
    category: 'procedimiento',
    front: 'Vía de elección en Paliativos, orden de las 5 Etapas de Kübler-Ross y Algor/Livor/Rigor mortis',
    back: '• Vía elección paliativos (sin vía oral): SUBCUTÁNEA. Escalera OMS: prohibido mezclar 2.º + 3.er escalón.
• Kübler-Ross ("NINDA"): 1.Negación -> 2.Ira -> 3.Negociación -> 4.Depresión -> 5.Aceptación.
• Algor (frío), Livor (livideces declives), Rigor (rigidez 2-4h). Caso judicial: NO retirar vías ni tubos.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  }
  ,
  {
    id: 'fc-41',
    topicId: 1,
    epigraphId: 'T01-EP2',
    category: 'legislacion',
    front: '¿Cuál es el plazo máximo de la detención preventiva policial según el Art. 17.2 de la Constitución Española?',
    back: 'El tiempo estrictamente necesario para esclarecer los hechos y, en todo caso, un plazo MÁXIMO de 72 HORAS para ponerlo en libertad o a disposición judicial.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-42',
    topicId: 2,
    epigraphId: 'T02-EP1',
    category: 'legislacion',
    front: 'Estatuto Andalucía LO 2/2007: Capital, Sede del TSJA, número mínimo de Diputados e instituciones de la Junta (Art. 99)',
    back: '• Capital: Sevilla | Sede TSJA: Granada.
• Junta de Andalucía (Art. 99.1): Parlamento (mínimo 109 Diputados/as) + Presidencia de la Junta + Consejo de Gobierno.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-43',
    topicId: 3,
    epigraphId: 'T03-EP1',
    category: 'legislacion',
    front: 'Población y 3 órganos del Área de Salud en la Ley 14/1986 General de Sanidad (Arts. 56 y 57)',
    back: '• Población general: entre 200.000 y 250.000 habitantes (mínimo 1 Área por provincia).
• 3 Órganos: Dirección = Consejo de Dirección | Gestión = Gerente de Área | Participación = Consejo de Salud.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-44',
    topicId: 6,
    epigraphId: 'T06-EP1',
    category: 'legislacion',
    front: 'Art. 4.2 Ley 31/1995 PRL: ¿Qué dos variables califican la gravedad de un riesgo y es un EPI el uniforme blanco común?',
    back: '• Gravedad del riesgo = PROBABILIDAD de que se produzca el daño x SEVERIDAD del mismo.
• NO: el Art. 4.8 excluye expresamente la ropa de trabajo corriente y los uniformes no destinados específicamente a proteger frente a un riesgo.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-45',
    topicId: 8,
    epigraphId: 'T08-EP2',
    category: 'legislacion',
    front: 'Ley 55/2003 Estatuto Marco: Requisitos Excedencia Interés Particular, Suspensión firme que pierde puesto y Promoción Interna Temporal',
    back: '• Exc. interés particular: 5 años previos trabajados y mínimo 2 años de permanencia (sin reserva).
• Suspensión firme > 6 MESES: pérdida del puesto de trabajo.
• Promoción interna temporal: cobra como la categoría superior EXCEPTO los trienios (que cobra los de su plaza fija origen).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-46',
    topicId: 9,
    epigraphId: 'T09-EP2',
    category: 'legislacion',
    front: 'Ley 41/2002: ¿Cuándo es por ESCRITO el Consentimiento Informado y cuál es la mayoría de edad sanitaria?',
    back: '• Regla general: VERBAL. Es POR ESCRITO en 3 casos: 1) Intervención quirúrgica, 2) Procedimientos invasores, 3) Riesgos notorios previsibles. (Revocación: siempre escrita).
• Mayoría sanitaria: 16 AÑOS (salvo ensayos clínicos y reproducción asistida = 18 años).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-47',
    topicId: 13,
    epigraphId: 'T13-EP1',
    category: 'valores',
    front: 'Manipulación Manual de Cargas (INSST / RD 487/1997): Pesos límite y 3 dimensiones del Burnout de Maslach',
    back: '• Pesos cargas: Riesgo desde >3 kg | Sentado: 5 kg | Mujeres/jóvenes/mayores (protección 95%): 15 kg | General: 25 kg | Entrenados: 40 kg.
• Burnout Maslach: 1) Agotamiento emocional, 2) Despersonalización, 3) Baja realización personal.',
    origin: 'editorial_academia',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-48',
    topicId: 16,
    epigraphId: 'T16-EP3',
    category: 'procedimiento',
    front: 'Plazo máximo en almacén final de residuos Grupo III, tope de llenado de envases y recogida de polvo citostático derramado',
    back: '• Llenado máximo bolsas/contenedores: 75 % - 80 %.
• Almacén final Grupo III: máx. 72 horas sin frío (hasta 7 días refrigerado a <= 4 ºC).
• Polvo citostático derramado: Kit con doble guante + FFP3 + bata impermeable y gasas HUMEDECIDAS (para no levantar aerosol) al contenedor ROJO.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-49',
    topicId: 17,
    epigraphId: 'T17-EP2',
    category: 'trampa_sas',
    front: 'Tres trampas clásicas de la Clorhexidina, del Alcohol 70º y del lavado de instrumental con sangre',
    back: '• Clorhexidina: efecto residual 6 h, OTOTÓXICA en oído medio y da manchas MARRONES indelebles si la ropa se lava con lejía.
• Alcohol 70º es mejor bactericida que el de 96º.
• Sangre reciente en pinzas: lavar primero con agua FRÍA/TIBIA (<40 ºC) para no coagular proteínas.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-50',
    topicId: 18,
    epigraphId: 'T18-EP1',
    category: 'procedimiento',
    front: 'Orina de 24 horas, Urocultivo en paciente sondado, Bolsa de lactante y Test de Graham',
    back: '• Orina 24 h: DESECHAR la 1.ª micción del día 1 e INCLUIR la 1.ª micción del día 2.
• Sondado: pinzar y puncionar puerto del circuito cerrado (jamás de la bolsa).
• Bolsa lactante: cambiar cada 30 min si no orina.
• Test de Graham: celo transparente perianal al despertar para oxiuros (Enterobius vermicularis).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-51',
    topicId: 19,
    epigraphId: 'T19-EP3',
    category: 'concepto',
    front: 'Camas Hospitalarias Especiales: Judet vs Electrocircular (Stryker) vs Levitación (Clinitron)',
    back: '• Judet (Ortopédica): marco y triángulo de Balkan con poleas de tracción para fracturas.
• Electrocircular / Stryker: giro de 180º (supino <-> prono) para lesionados medulares.
• Levitación (Clinitron): suspensión por chorros de aire caliente para grandes quemados.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-52',
    topicId: 20,
    epigraphId: 'T20-EP1',
    category: 'valores',
    front: 'Diuresis (Poliuria, Oliguria, Anuria, Polaquiuria) y colores de heces (Melenas, Rectorragia, Acolia)',
    back: '• Poliuria >2.000-2.500 ml | Oliguria <400-500 ml | Anuria <100 ml | Polaquiuria = muchas veces poquita cantidad.
• Melenas = negras alquitranadas fétidas (HDA) | Rectorragia = roja fresca (HDB) | Acolia = blancas sin bilis (va con coluria).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-53',
    topicId: 21,
    epigraphId: 'T21-EP1',
    category: 'valores',
    front: 'Kcal/g de Atwater, las 4 Vitaminas Liposolubles y déficits de B1, B3, B9, B12, C y D',
    back: '• Atwater: Glúcidos 4 kcal/g · Proteínas 4 kcal/g (plástica) · Lípidos 9 kcal/g.
• Liposolubles: A, D, E y K ("KEDA").
• Déficits: B1 Beriberi/Wernicke · B3 Pelagra (3D) · B9 Espina bífida · B12 Perniciosa · C Escorbuto · D Raquitismo/Osteomalacia.',
    origin: 'editorial_academia',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-54',
    topicId: 22,
    epigraphId: 'T22-EP3',
    category: 'procedimiento',
    front: 'Subir y bajar escaleras con muletas y punto de corte de la Escala de Caídas J.H. Downton',
    back: '• Escaleras: Al SUBIR avanza primero la pierna SANA ("sube al cielo"); al BAJAR bajan primero muletas + pierna LESIONADA ("baja al infierno").
• Bastón y sillón de transferencia: siempre en el LADO SANO.
• Escala J.H. Downton: >= 3 puntos = ALTO RIESGO de caídas.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-55',
    topicId: 23,
    epigraphId: 'T23-EP3',
    category: 'trampa_sas',
    front: 'Hemoptisis vs Hematemesis, Epistaxis, Otorragia post-TCE y Antídotos de Opioides y Benzodiacepinas',
    back: '• Hemoptisis: TOS, sangre roja brillante espumosa (pulmón) | Hematemesis: VÓMITO, oscura/posos de café (digestivo).
• Epistaxis: cabeza hacia DELANTE. Otorragia tras TCE: PROHIBIDO taponar.
• Antídotos: Opioides = Naloxona | Benzodiacepinas = Flumazenilo | Paracetamol = N-acetilcisteína.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-56',
    topicId: 24,
    epigraphId: 'T24-EP1',
    category: 'procedimiento',
    front: 'Gotas óticas (Adulto vs Niño <3 años), orden Colirio/Pomada y flujo mínimo de Mascarilla Simple de O2',
    back: '• Gotas óticas: Adulto pabellón hacia ARRIBA y atrás | Niño <3 años hacia ABAJO y atrás.
• Ojos: 1.º Colirio -> esperar 5 min -> 2.º Pomada.
• Mascarilla simple O2: flujo 5-8 L/min (NUNCA <5 L/min por reinhalación de CO2). Humidificador: agua destilada estéril.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-57',
    topicId: 25,
    epigraphId: 'T25-EP1',
    category: 'concepto',
    front: 'Respiración de Kussmaul vs Cheyne-Stokes y cuidados obligatorios del drenaje torácico Pleur-evac',
    back: '• Kussmaul: rápida, profunda y suspirante (cetoacidosis diabética).
• Cheyne-Stokes: ciclos crecientes y decrecientes con pausas de apnea.
• Pleur-evac (sello agua 2 cm): siempre VERTICAL por debajo del tórax y NO pinzar rutinariamente en traslados.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-58',
    topicId: 26,
    epigraphId: 'T26-EP1',
    category: 'legislacion',
    front: 'Plazos judiciales del Internamiento Involuntario Urgente en Salud Mental (Art. 763 LEC) y Alucinación vs Ilusión',
    back: '• Art. 763 LEC: El hospital comunica al Juez en máximo 24 HORAS; el Juez ratifica o alza la medida en máximo 72 HORAS.
• Alucinación = percepción SIN objeto real | Ilusión = percepción deformada de un objeto real existente.',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-59',
    topicId: 27,
    epigraphId: 'T27-EP1',
    category: 'valores',
    front: 'Mapa de las 6 Escalas Geriátricas del SAS: Barthel, Katz, Lawton-Brody, Pfeiffer, Yesavage y Zarit',
    back: '• Barthel (0-100, directa: 100 indep.) y Katz (A-G): Actividades Básicas (ABVD).
• Lawton-Brody (0-8): Actividades Instrumentales (AIVD).
• Pfeiffer: Deterioro cognitivo (cuenta errores sobre 10).
• Yesavage: Depresión geriátrica.
• Zarit: Sobrecarga del cuidador (Tarjeta +Cuidado SSPA).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  },
  {
    id: 'fc-60',
    topicId: 28,
    epigraphId: 'T28-EP1',
    category: 'concepto',
    front: 'Las 3 fases del parto, orden de los Loquios puerperales y reconstitución estándar del biberón',
    back: '• Parto: 1.ª Dilatación (hasta 10 cm) -> 2.ª Expulsivo (sale bebé) -> 3.ª Alumbramiento (sale PLACENTA).
• Loquios: Rubra (rojos 1-3d) -> Serosa (rosados 4-10d) -> Alba (blancos >10d).
• Biberón: 1 cacito raso por cada 30 ml de agua (primero el agua, luego el polvo).',
    origin: 'oficial_sas',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: today
  }
];
