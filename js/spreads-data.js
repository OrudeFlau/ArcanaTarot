/* ==========================================================================
   Arcana Tarot — Spreads Library, Ritual Guides, Cases & Tarot Fundamentals
   ========================================================================== */

const SPREADS = {
  daily_1: {
    id: 'daily_1',
    name: 'Carta del Día / Consejo Central',
    shortName: 'Carta del Día',
    count: 1,
    level: 'Iniciado',
    duration: '2 min',
    category: 'Práctica diaria',
    layout: 'single',
    description: 'La práctica más eficaz para intimar con las 78 cartas: extrae una sola carta por la mañana y observa cómo se refleja en tu jornada.',
    whenToUse: 'Para entrenar tu intuición cada mañana, buscar un enfoque claro del día o pedir un consejo directo.',
    howToSteps: [
      'Respira hondo y formula una pregunta abierta: «¿Qué energía me conviene cultivar hoy?»',
      'Baraja con calma, corta el mazo y extrae una única carta dejándola boca abajo.',
      'Antes de leer la teoría, observa 10 segundos los colores, postura y orientación (Al Derecho o Invertida).',
      'Al final del día, anota en tu diario cómo se manifestó realmente en situaciones cotidianas.'
    ],
    readingTips: 'Si sale Invertida, pregúntate si esa energía necesita trabajarse hacia adentro hoy o si advierte de un exceso a moderar.',
    sampleQuestions: [
      '¿Qué energía debo cultivar hoy para avanzar con serenidad?',
      '¿Qué lección o detalle importante conviene observar hoy?',
      '¿Cuál es el consejo principal del Tarot para mi momento actual?'
    ],
    positions: [
      { num: 1, title: 'La Energía / El Consejo', shortTitle: 'Consejo', desc: 'El mensaje central, actitud recomendada o aprendizaje clave del momento.' }
    ]
  },

  yes_no_3: {
    id: 'yes_no_3',
    name: 'Claridad y Sí / No Matizado',
    shortName: 'Sí / No Matizado',
    count: 3,
    level: 'Iniciado',
    duration: '4 min',
    category: 'Respuesta rápida',
    layout: 'row3',
    description: 'En lugar de una respuesta seca de una sola carta, esta tirada ofrece un Sí/No responsable mostrando el impulso, la condición clave y la tendencia final.',
    whenToUse: 'Cuando necesitas evaluar si conviene dar un paso concreto o comprobar las condiciones antes de decir sí.',
    howToSteps: [
      'Redacta una pregunta clara y concreta en positivo (ej.: «¿Me conviene aceptar esta propuesta ahora?»).',
      'Coloca tres cartas de izquierda a derecha: 1. Impulso a favor, 2. Condición o matiz, 3. Tendencia / Respuesta.',
      'Observa cuántas cartas caen Al Derecho vs. Invertidas y su polaridad Sí/No.',
      'Lee siempre la Posición 2 como la clave práctica que puede inclinar la balanza.'
    ],
    readingTips: 'Dos o tres cartas afirmativas Al Derecho indican un «Sí» claro; si la Posición 2 está Invertida, hay una condición que debes resolver primero.',
    sampleQuestions: [
      '¿Es buen momento para lanzar este proyecto este mes?',
      '¿Me conviene dar el primer paso y proponer esta conversación?',
      '¿Resulta favorable aceptar esta nueva oportunidad laboral?'
    ],
    positions: [
      { num: 1, title: 'El Impulso (Qué suma)', shortTitle: 'Impulso', desc: 'La energía que respalda la opción o lo que ya juega a favor.' },
      { num: 2, title: 'La Condición / Matiz', shortTitle: 'Condición', desc: 'El factor decisivo, precaución o requisito a tener en cuenta antes de actuar.' },
      { num: 3, title: 'Respuesta / Tendencia', shortTitle: 'Respuesta', desc: 'La inclinación final del Tarot (Sí, No o Pausa) y su sentido práctico.' }
    ]
  },

  time_3: {
    id: 'time_3',
    name: 'Línea del Tiempo: Pasado, Presente y Futuro',
    shortName: 'Pasado · Presente · Futuro',
    count: 3,
    level: 'Iniciado',
    duration: '5 min',
    category: 'Evolución',
    layout: 'row3',
    description: 'La tirada lineal clásica que cuenta una historia en tres actos: de dónde vienes, dónde estás hoy y hacia dónde apunta la inercia actual.',
    whenToUse: 'Cuando quieres comprender la evolución de una situación, proyecto o etapa vital con perspectiva temporal.',
    howToSteps: [
      'Enfócate en el tema y define un horizonte temporal concreto (próximos 1 a 3 meses).',
      'Coloca las tres cartas en fila horizontal de izquierda a derecha.',
      'Observa hacia dónde miran los personajes en las ilustraciones: ¿miran al pasado o hacia el futuro?',
      'Recuerda que la Posición 3 es una tendencia modificable si cambias tu acción en la Posición 2.'
    ],
    readingTips: 'Busca progresión elemental o numérica (por ejemplo, pasar de un 5 de Espadas a un 6 de Espadas muestra transición directa de crisis a calma).',
    sampleQuestions: [
      '¿Cómo evolucionará mi situación profesional en los próximos tres meses?',
      '¿Qué trayectoria está siguiendo este aprendizaje personal en mi vida?',
      '¿De dónde viene este bloqueo creativo y hacia dónde se dirige?'
    ],
    positions: [
      { num: 1, title: 'El Pasado', shortTitle: 'Pasado', desc: 'El origen, antecedente o decisión previa que moldeó la situación actual.' },
      { num: 2, title: 'El Presente', shortTitle: 'Presente', desc: 'La energía activa ahora mismo y el punto desde el que tienes poder de elección.' },
      { num: 3, title: 'El Futuro / Tendencia', shortTitle: 'Futuro', desc: 'El desenlace más probable si mantienes el rumbo y actitud actuales.' }
    ]
  },

  dynamic_3: {
    id: 'dynamic_3',
    name: 'Tirada Dinámica: A Favor, Bloqueo y Consejo',
    shortName: 'A Favor · Bloqueo · Consejo',
    count: 3,
    level: 'Iniciado',
    duration: '5 min',
    category: 'Resolución práctica',
    layout: 'row3',
    description: 'Una de las tiradas más empoderadoras del Tarot moderno: identifica tus recursos, nombra el obstáculo exacto y entrega una acción resolutiva.',
    whenToUse: 'Cuando te sientes atascado en un proyecto, hábito o dilema y buscas claridad práctica en lugar de adivinación pasiva.',
    howToSteps: [
      'Formula tu consulta preguntando «¿Cómo puedo avanzar en…?» o «¿Qué debo ver sobre…?»',
      'Coloca 1 (A favor) a la izquierda, 2 (Bloqueo) en el centro y 3 (Consejo) a la derecha.',
      'Atención a la Posición 2: una carta positiva allí puede indicar exceso o resistencia a usar esa cualidad.',
      'Traduce la Posición 3 a una acción concreta que puedas hacer esta misma semana.'
    ],
    readingTips: 'Si la Posición 2 (Bloqueo) sale Invertida, suele señalar un obstáculo interno (miedo, duda o hábito) más que un enemigo externo.',
    sampleQuestions: [
      '¿Qué factores están a mi favor y qué bloqueos debo transformar en mi proyecto?',
      '¿Cómo puedo desbloquear mi economía personal con pasos concretos?',
      '¿Qué me impulsa y qué me frena en esta nueva etapa de estudio?'
    ],
    positions: [
      { num: 1, title: 'Lo que está a tu favor', shortTitle: 'A Favor', desc: 'Tus fortalezas, apoyos disponibles o ventajas con las que ya cuentas.' },
      { num: 2, title: 'El Bloqueo Principal', shortTitle: 'Bloqueo', desc: 'El obstáculo interno o externo, miedo o fricción que frena el avance.' },
      { num: 3, title: 'Consejo / Resolución', shortTitle: 'Consejo', desc: 'La actitud o acción concreta que disuelve el bloqueo y abre camino.' }
    ]
  },

  mind_heart_3: {
    id: 'mind_heart_3',
    name: 'Alineación: Mente, Corazón y Acción',
    shortName: 'Mente · Corazón · Acción',
    count: 3,
    level: 'Intermedio',
    duration: '5 min',
    category: 'Autoconocimiento',
    layout: 'row3',
    description: 'Revela la coherencia (o contradicción) entre lo que piensas, lo que sientes de verdad y lo que finalmente haces en el mundo.',
    whenToUse: 'Ideal cuando sientes ruido interno, dudas afectivas o incoherencia entre tus pensamientos y tus emociones.',
    howToSteps: [
      'Piensa en la persona, decisión o asunto que te genera contradicción interior.',
      'Saca tres cartas: 1. La Mente (Aire), 2. El Corazón (Agua), 3. La Acción (Fuego/Tierra).',
      'Compara los elementos de las posiciones 1 y 2: ¿dialogan en armonía o tiran en direcciones opuestas?',
      'Usa la Posición 3 como el puente práctico para actuar con integridad.'
    ],
    readingTips: 'Fíjate si salen Espadas en el Corazón (racionalizar emociones) o Copas en la Mente (pensar desde el anhelo afectivo).',
    sampleQuestions: [
      '¿Cómo puedo alinear lo que pienso y siento respecto a este vínculo?',
      '¿Por qué dudo tanto ante este cambio y qué paso coherente debo dar?',
      '¿Qué necesita mi mente soltar y qué pide mi corazón expresar hoy?'
    ],
    positions: [
      { num: 1, title: 'La Mente (Qué piensas)', shortTitle: 'Mente', desc: 'Tus ideas racionales, creencias, planes o preocupaciones intelectuales.' },
      { num: 2, title: 'El Corazón (Qué sientes)', shortTitle: 'Corazón', desc: 'Tu verdad emocional profunda, anhelos reales y vulnerabilidad.' },
      { num: 3, title: 'La Acción (Qué hacer)', shortTitle: 'Acción', desc: 'El paso concreto que integra razón y emoción con coherencia.' }
    ]
  },

  cross_5: {
    id: 'cross_5',
    name: 'La Cruz Simple',
    shortName: 'La Cruz Simple',
    count: 5,
    level: 'Intermedio',
    duration: '10 min',
    category: 'Análisis integral',
    layout: 'cross5',
    description: 'Clásica tirada europea en forma de cruz que examina un asunto en sus cuatro polos (a favor, en contra, consciente e inconsciente) convergiendo en una síntesis central.',
    whenToUse: 'Cuando una tirada de 3 cartas se queda corta y necesitas ver tanto los factores visibles como las raíces ocultas.',
    howToSteps: [
      'Coloca 1 a la Izquierda (A favor) y 2 a la Derecha (En contra) formando el eje horizontal del conflicto.',
      'Coloca 3 Arriba (Consciente/Meta) y 4 Abajo (Inconsciente/Raíz) formando el eje vertical.',
      'Finalmente coloca 5 en el Centro como la síntesis integradora de las cuatro fuerzas.',
      'Lee primero el eje horizontal (1 vs 2), luego el eje vertical (3 vs 4) y cierra uniendo todo en la carta 5.'
    ],
    readingTips: 'Compara siempre la Carta 3 (lo que crees querer) con la Carta 4 (lo que buscas en el inconsciente): ahí suelen esconderse las mayores revelaciones.',
    sampleQuestions: [
      '¿Qué fuerzas visibles y ocultas actúan en mi situación laboral actual?',
      '¿Cuál es el panorama completo de este proyecto que deseo consolidar?',
      '¿Qué debo equilibrar entre mis metas y mis raíces emocionales ahora?'
    ],
    positions: [
      { num: 1, title: 'Izquierda: A Favor', shortTitle: 'A Favor', desc: 'Apoyos, recursos activos y energías favorables con las que cuentas.' },
      { num: 2, title: 'Derecha: En Contra', shortTitle: 'En Contra', desc: 'Resistencias, retos externos o fuerzas que se oponen al asunto.' },
      { num: 3, title: 'Arriba: El Consciente', shortTitle: 'Consciente', desc: 'Tu meta declarada, lo que piensas, ves y esperas conseguir.' },
      { num: 4, title: 'Abajo: El Inconsciente', shortTitle: 'Inconsciente', desc: 'La raíz oculta, miedos profundos o motivaciones subterráneas.' },
      { num: 5, title: 'Centro: La Síntesis', shortTitle: 'Síntesis', desc: 'El consejo integrador o resolución hacia el que converge toda la cruz.' }
    ]
  },

  paths_5: {
    id: 'paths_5',
    name: 'Los Dos Caminos (Decisión A vs. B)',
    shortName: 'Los Dos Caminos',
    count: 5,
    level: 'Intermedio',
    duration: '10 min',
    category: 'Decisiones',
    layout: 'paths5',
    description: 'Estructura bifurcada en «V» diseñada específicamente para comparar dos alternativas concretas sin caer en la parálisis por análisis.',
    whenToUse: 'Cuando estás ante una encrucijada clara entre dos opciones (dos trabajos, mudarse o quedarse, aceptar o rechazar).',
    howToSteps: [
      'Antes de barajar, nombra en voz alta qué es exactamente el Camino A y qué es el Camino B.',
      'Coloca la Carta 1 a la izquierda representando tu estado actual en la encrucijada.',
      'Arriba despliega 2 (Desarrollo A) y 3 (Resultado A); abajo despliega 4 (Desarrollo B) y 5 (Resultado B).',
      'Compara no solo «cuál parece mejor», sino qué aprendizaje y precio energético implica cada ruta.'
    ],
    readingTips: 'El Tarot no elige por ti: evalúa qué rama tiene mayor presencia de Arcanos Mayores (mayor peso vital) y cuál resuena con tus prioridades.',
    sampleQuestions: [
      'Si comparo aceptar el nuevo empleo (A) frente a seguir aquí (B), ¿cómo evoluciona cada camino?',
      '¿Qué me ofrece mudarme de ciudad (A) frente a quedarme este año (B)?',
      '¿Cómo se desarrolla emprender por mi cuenta (A) vs. asociarme (B)?'
    ],
    positions: [
      { num: 1, title: 'La Encrucijada', shortTitle: 'Encrucijada', desc: 'Tu punto de partida actual y tu actitud ante la elección.' },
      { num: 2, title: 'Camino A: Desarrollo', shortTitle: 'Camino A · Inicio', desc: 'Cómo arranca y qué energías activa a corto plazo la Opción A.' },
      { num: 3, title: 'Camino A: Resultado', shortTitle: 'Camino A · Meta', desc: 'El desenlace o aprendizaje a medio plazo si eliges la Opción A.' },
      { num: 4, title: 'Camino B: Desarrollo', shortTitle: 'Camino B · Inicio', desc: 'Cómo arranca y qué energías activa a corto plazo la Opción B.' },
      { num: 5, title: 'Camino B: Resultado', shortTitle: 'Camino B · Meta', desc: 'El desenlace o aprendizaje a medio plazo si eliges la Opción B.' }
    ]
  },

  mirror_5: {
    id: 'mirror_5',
    name: 'El Espejo de las Relaciones',
    shortName: 'El Espejo',
    count: 5,
    level: 'Intermedio',
    duration: '10 min',
    category: 'Vínculos',
    layout: 'mirror5',
    description: 'Coloca a ambas personas frente a frente para comprender con empatía la dinámica real de una pareja, amistad o sociedad laboral.',
    whenToUse: 'Para entender cómo vive cada parte una relación, qué fortalece el vínculo y qué sombra pide sanarse.',
    howToSteps: [
      'Concéntrate en el vínculo (pareja, amistad, familiar o socio) desde el respeto y la apertura.',
      'Coloca 1 a la izquierda (Tú) y 2 a la derecha (La otra persona) frente a frente.',
      'En la columna central coloca 3 arriba (El Puente), 4 en medio (La Sombra) y 5 abajo (Evolución/Consejo).',
      'Compara las cartas 1 y 2 para ver compatibilidad elemental (ej. Fuego + Aire se avivan; Agua + Tierra se nutren).'
    ],
    readingTips: 'Esta tirada busca comprensión mutua, nunca espionaje emocional: lee la Carta 2 como la perspectiva y necesidad de la otra persona en el vínculo.',
    sampleQuestions: [
      '¿Cómo está vibrando actualmente mi relación y qué necesita para fortalecerse?',
      '¿Qué nos une y qué genera distancia en esta colaboración profesional?',
      '¿Cómo puedo comprender mejor a esta persona y cuidar nuestro vínculo?'
    ],
    positions: [
      { num: 1, title: 'Tú en el vínculo', shortTitle: 'Tú', desc: 'Cómo sientes, percibes y actúas tú dentro de esta relación.' },
      { num: 2, title: 'La otra persona', shortTitle: 'Otra persona', desc: 'La energía, perspectiva y postura de la otra parte en el vínculo.' },
      { num: 3, title: 'El Puente (Lo que une)', shortTitle: 'El Puente', desc: 'La afinidad principal, fortaleza compartida o punto de encuentro.' },
      { num: 4, title: 'La Sombra (El reto)', shortTitle: 'La Sombra', desc: 'Lo que genera fricción, malentendidos o pide trabajarse con honestidad.' },
      { num: 5, title: 'Evolución / Consejo', shortTitle: 'Evolución', desc: 'Hacia dónde tiende el vínculo o la actitud más sanadora a adoptar.' }
    ]
  },

  horseshoe_7: {
    id: 'horseshoe_7',
    name: 'La Herradura',
    shortName: 'La Herradura',
    count: 7,
    level: 'Avanzado',
    duration: '15 min',
    category: 'Estrategia completa',
    layout: 'horseshoe7',
    description: 'Recorrido en arco de 7 cartas que une línea temporal, influencias ocultas, impacto del entorno y estrategia de acción en un solo mapa.',
    whenToUse: 'Cuando quieres una lectura profunda y estratégica más completa que 5 cartas pero más ágil que la Cruz Celta.',
    howToSteps: [
      'Coloca las cartas en forma de «U» o arco de herradura: desciende de 1 a 4 (el punto más hondo, el Obstáculo) y asciende de 5 a 7.',
      'Lee el descenso (1-2-3) como la trama temporal hasta la crisis o núcleo en la Posición 4.',
      'Lee el ascenso (5-6-7) como los factores de entorno, tu mejor acción y el resultado.',
      'Relaciona en espejo 1 con 7 (origen vs. destino), 2 con 6 (presente vs. acción) y 3 con 5 (oculto vs. entorno).'
    ],
    readingTips: 'La Posición 4 es la bisagra de la herradura: entender bien ese obstáculo multiplica el efecto de la acción aconsejada en la Posición 6.',
    sampleQuestions: [
      '¿Cuál es la mejor estrategia completa para sacar adelante mi cambio de carrera?',
      '¿Qué fuerzas ocultas y externas influyen en este objetivo personal?',
      '¿Cómo evolucionará este proyecto del origen al desenlace si aplico el consejo?'
    ],
    positions: [
      { num: 1, title: 'El Pasado', shortTitle: 'Pasado', desc: 'Antecedentes clave que pusieron esta historia en movimiento.' },
      { num: 2, title: 'El Presente', shortTitle: 'Presente', desc: 'La circunstancia inmediata que atraviesas hoy.' },
      { num: 3, title: 'Influencias Ocultas', shortTitle: 'Oculto', desc: 'Lo que se gesta tras el telón o aún no ves con claridad.' },
      { num: 4, title: 'El Obstáculo Central', shortTitle: 'Obstáculo', desc: 'El núcleo del desafío que ocupa el fondo de la herradura.' },
      { num: 5, title: 'El Entorno', shortTitle: 'Entorno', desc: 'Cómo influyen otras personas, el ambiente o factores externos.' },
      { num: 6, title: 'La Mejor Acción', shortTitle: 'Acción', desc: 'La estrategia más sabia que depende directamente de ti.' },
      { num: 7, title: 'Resultado Probable', shortTitle: 'Resultado', desc: 'El desenlace más probable al integrar el consejo de la lectura.' }
    ]
  },

  celtic_10: {
    id: 'celtic_10',
    name: 'La Cruz Celta Clásica',
    shortName: 'Cruz Celta',
    count: 10,
    level: 'Maestro',
    duration: '20 min',
    category: 'Lectura maestra',
    layout: 'celtic10',
    description: 'La tirada arquetípica por excelencia (popularizada por A. E. Waite): combina la Cruz Interna del asunto (1-6) con el Báculo vertical del consultante y su destino (7-10).',
    whenToUse: 'Para preguntas vitales de gran calado, cambios de etapa importantes o panorámicas profundas de 6 a 12 meses.',
    howToSteps: [
      'Coloca la Carta 1 en el centro (Presente) y cruza la Carta 2 horizontalmente sobre ella (El Cruce/Desafío).',
      'Rodea el núcleo con 3 Abajo (Raíz), 4 a la Izquierda (Pasado reciente), 5 Arriba (Corona/Meta) y 6 a la Derecha (Futuro próximo).',
      'A la derecha, construye el Báculo vertical de abajo hacia arriba: 7 (Tú), 8 (Entorno), 9 (Esperanzas y Temores) y 10 (Desenlace).',
      'Lee en bloques narrativos: Núcleo (1+2), Eje vertical (3-5), Eje temporal (4-1-6) y finalmente el Báculo ascendente (7→10).'
    ],
    readingTips: 'La Carta 2 siempre se lee en clave de tensión o reto (aunque sea una carta luminosa, muestra algo que exige integración). Compara siempre 5 (Meta) con 10 (Desenlace).',
    sampleQuestions: [
      '¿Qué gran proceso de transformación estoy viviendo en este ciclo de mi vida?',
      '¿Cuál es la panorámica profunda de mi vocación y crecimiento este año?',
      '¿Qué debo comprender en profundidad sobre esta decisión trascendental?'
    ],
    positions: [
      { num: 1, title: 'El Presente', shortTitle: 'Presente', desc: 'El corazón de la situación que envuelve al consultante ahora.' },
      { num: 2, title: 'El Cruce / Desafío', shortTitle: 'El Cruce', desc: 'La fuerza que cruza horizontalmente: obstáculo inmediato o impulso retador.' },
      { num: 3, title: 'La Raíz Inconsciente', shortTitle: 'Raíz', desc: 'Base profunda, cimiento o causa subterránea que sostiene la situación.' },
      { num: 4, title: 'El Pasado Reciente', shortTitle: 'Pasado', desc: 'Influencia reciente que está perdiendo fuerza o quedando atrás.' },
      { num: 5, title: 'La Corona / Meta', shortTitle: 'Corona', desc: 'Tu aspiración consciente, ideal o mejor potencial visible.' },
      { num: 6, title: 'El Futuro Próximo', shortTitle: 'Futuro', desc: 'La energía o acontecimiento que entra en escena a corto plazo.' },
      { num: 7, title: 'El Consultante', shortTitle: 'Consultante', desc: 'Tu postura personal, recursos y actitud interna frente al asunto.' },
      { num: 8, title: 'El Entorno / Casa', shortTitle: 'Entorno', desc: 'Influencia de personas cercanas, familia, equipo o circunstancias.' },
      { num: 9, title: 'Esperanzas y Temores', shortTitle: 'Esperanzas', desc: 'Tus anhelos más íntimos y miedos secretos respecto al desenlace.' },
      { num: 10, title: 'El Desenlace Final', shortTitle: 'Desenlace', desc: 'Culminación y síntesis de todas las cartas anteriores.' }
    ]
  }
};

/* --------------------------------------------------------------------------
   Diagnostic Spread Selector Challenges (Which spread fits this querent?)
   -------------------------------------------------------------------------- */
const SPREAD_SELECTOR_CHALLENGES = [
  {
    querent: 'Clara recibió dos ofertas laborales la misma semana: una en una startup con mucho riesgo y otra en una empresa estable. Quiere comparar hacia dónde lleva cada una.',
    correctSpreadId: 'paths_5',
    distractors: ['mirror_5', 'time_3', 'daily_1'],
    explanation: '«Los Dos Caminos» (5 cartas) está diseñada expresamente para bifurcar una encrucijada y comparar el desarrollo y resultado de la Opción A frente a la Opción B.'
  },
  {
    querent: 'Mateo y su socio atraviesan una racha de malentendidos. Quiere comprender cómo vive la relación cada uno, qué les une todavía y qué sombra deben resolver.',
    correctSpreadId: 'mirror_5',
    distractors: ['paths_5', 'horseshoe_7', 'yes_no_3'],
    explanation: '«El Espejo de las Relaciones» (5 cartas) coloca a ambas personas frente a frente (Posiciones 1 y 2) junto al Puente, la Sombra y la Evolución del vínculo.'
  },
  {
    querent: 'Sofía acaba de empezar a estudiar Tarot y dispone de 3 minutos cada mañana con el café para conectar con una energía y aprender poco a poco las 78 cartas.',
    correctSpreadId: 'daily_1',
    distractors: ['celtic_10', 'cross_5', 'horseshoe_7'],
    explanation: 'La «Carta del Día» (1 carta) es el ritual diario por excelencia para interiorizar progresivamente el simbolismo del mazo sin saturarse.'
  },
  {
    querent: 'Daniel siente una contradicción enorme: racionalmente sabe que debe mudarse, pero emocionalmente siente miedo y apego, y no sabe qué paso dar.',
    correctSpreadId: 'mind_heart_3',
    distractors: ['yes_no_3', 'paths_5', 'daily_1'],
    explanation: '«Mente, Corazón y Acción» (3 cartas) ilumina exactamente la brecha entre pensamientos, emociones reales y la acción coherente que las une.'
  },
  {
    querent: 'Elena quiere hacer una lectura profunda de cierre de año sobre su transformación vital, analizando presente, desafíos, inconsciente, entorno, miedos y desenlace.',
    correctSpreadId: 'celtic_10',
    distractors: ['dynamic_3', 'daily_1', 'yes_no_3'],
    explanation: '«La Cruz Celta Clásica» (10 cartas) es la tirada maestra para preguntas de gran envergadura que requieren cruzar factores internos, temporales y del entorno.'
  },
  {
    querent: 'Raúl está atascado terminando su tesis y quiere una lectura ágil que le muestre con qué recursos cuenta, cuál es su bloqueo exacto y qué consejo aplicar hoy.',
    correctSpreadId: 'dynamic_3',
    distractors: ['mirror_5', 'celtic_10', 'time_3'],
    explanation: 'La «Tirada Dinámica» (A Favor, Bloqueo y Consejo) va directa a la solución práctica de cualquier estancamiento.'
  },
  {
    querent: 'Lucía pregunta si le conviene lanzar su tienda online este mes o si existe alguna condición previa que debería cuidar antes de abrir.',
    correctSpreadId: 'yes_no_3',
    distractors: ['mirror_5', 'celtic_10', 'mind_heart_3'],
    explanation: '«Claridad y Sí / No Matizado» (3 cartas) evalúa el impulso, la condición clave y la respuesta final de forma mucho más rica que un sí/no ciego.'
  },
  {
    querent: 'Javier busca una estrategia completa en arco de 7 cartas para su emprendimiento, incluyendo lo oculto tras el telón, el obstáculo central y la influencia del entorno.',
    correctSpreadId: 'horseshoe_7',
    distractors: ['time_3', 'paths_5', 'daily_1'],
    explanation: '«La Herradura» (7 cartas) combina línea temporal, influencias ocultas, obstáculo central, entorno, mejor acción y resultado probable.'
  },
  {
    querent: 'Valeria quiere analizar su situación financiera en cuatro dimensiones cardinales (a favor, en contra, metas conscientes y creencias inconscientes) resumidas en una carta central.',
    correctSpreadId: 'cross_5',
    distractors: ['daily_1', 'mirror_5', 'mind_heart_3'],
    explanation: '«La Cruz Simple» (5 cartas) contrasta el eje horizontal (A favor vs. En contra) y el eje vertical (Consciente vs. Inconsciente) convergiendo en la Síntesis central.'
  },
  {
    querent: 'Andrés quiere ver la película completa en tres actos: qué originó su cambio profesional, cómo está hoy y hacia dónde apunta la tendencia si sigue igual.',
    correctSpreadId: 'time_3',
    distractors: ['mirror_5', 'paths_5', 'cross_5'],
    explanation: '«Pasado, Presente y Futuro» (3 cartas) traza exactamente la evolución lineal en tres tiempos.'
  }
];

/* --------------------------------------------------------------------------
   Real Querent Reading Cases (for Integrated Spread Synthesis Training)
   -------------------------------------------------------------------------- */
const QUERENT_SCENARIOS = [
  {
    title: '«Quiero lanzar mi propio estudio creativo, pero me da vértigo dejar mi empleo estable»',
    category: 'Carrera y Emprendimiento',
    spreadName: 'Tirada Dinámica (3 Cartas)',
    positions: ['1. Lo que está a favor', '2. El bloqueo principal', '3. Consejo resolutivo']
  },
  {
    title: '«Conocí a alguien que me ilusiona mucho, pero aún cargo miedo por una ruptura pasada»',
    category: 'Amor y Vínculos',
    spreadName: 'Mente, Corazón y Acción (3 Cartas)',
    positions: ['1. Qué piensa la Mente', '2. Qué siente el Corazón', '3. Qué Acción tomar']
  },
  {
    title: '«Siento que este año mi vida está en pausa y no sé hacia dónde enfocar mis energías»',
    category: 'Propósito Vital',
    spreadName: 'Línea del Tiempo (3 Cartas)',
    positions: ['1. Raíz en el Pasado', '2. Estado en el Presente', '3. Tendencia Futura']
  },
  {
    title: '«Me ofrecieron liderar un proyecto importante en otra ciudad, ¿me conviene aceptarlo ahora?»',
    category: 'Decisión Concreta',
    spreadName: 'Claridad y Sí / No Matizado (3 Cartas)',
    positions: ['1. Impulso a favor', '2. Condición o matiz', '3. Respuesta y tendencia']
  },
  {
    title: '«Llevo meses intentando ahorrar y ordenar mis finanzas, pero siempre surgen imprevistos»',
    category: 'Economía y Orden',
    spreadName: 'Tirada Dinámica (3 Cartas)',
    positions: ['1. Recurso a tu favor', '2. Bloqueo económico', '3. Acción de mejora']
  },
  {
    title: '«Tengo una amistad muy querida que se ha enfriado últimamente y quiero saber cómo acercarme»',
    category: 'Relaciones',
    spreadName: 'Mente, Corazón y Acción (3 Cartas)',
    positions: ['1. Tu visión mental', '2. Tu sentir profundo', '3. El paso recomendado']
  },
  {
    title: '«Estoy escribiendo un libro desde hace un año y he perdido la motivación en el último tramo»',
    category: 'Creatividad',
    spreadName: 'Tirada Dinámica (3 Cartas)',
    positions: ['1. Tu fortaleza creativa', '2. Qué apaga el impulso', '3. Consejo para concluir']
  },
  {
    title: '«Siento que en mi trabajo actual ya aprendí todo lo que podía y quiero ver cómo evoluciona»',
    category: 'Transición Laboral',
    spreadName: 'Línea del Tiempo (3 Cartas)',
    positions: ['1. Lo que te trajo aquí', '2. Situación presente', '3. Horizonte cercano']
  }
];

/* --------------------------------------------------------------------------
   Tarot Fundamentals Study Guide (Displayed inside the Grimoire)
   -------------------------------------------------------------------------- */
const TAROT_FUNDAMENTALS = {
  reversals: [
    {
      title: '1. Energía Bloqueada o Frenada',
      desc: 'La cualidad de la carta quiere manifestarse pero encuentra resistencia externa o interna. Ej.: As de Bastos invertido = chispa creativa retenida.'
    },
    {
      title: '2. Energía Interiorizada',
      desc: 'El mensaje apunta hacia tu mundo privado en lugar de mostrarse afuera. Ej.: La Fuerza invertida pide compasión y reposo contigo mismo.'
    },
    {
      title: '3. Exceso o Desequilibrio',
      desc: 'Demasiada intensidad de ese elemento rompe la armonía. Ej.: El Emperador invertido = rigidez o autoritarismo; Caballero de Bastos invertido = impulsividad.'
    },
    {
      title: '4. Liberación de una Sombra',
      desc: '¡No toda carta invertida es negativa! Cuando una carta tensa sale invertida suele anunciar alivio o salida: El Diablo (romper cadenas), 8 de Espadas (liberación mental), 5 de Copas (sanar el duelo).'
    }
  ],
  elements: [
    {
      name: 'Bastos · Fuego',
      suitKey: 'wands',
      color: 'fire',
      themes: 'Voluntad, pasión, proyectos, creatividad, coraje, acción y carrera.',
      excess: 'Impulsividad, desgaste o conflictos de ego.',
      lack: 'Falta de iniciativa, desmotivación o apatía.'
    },
    {
      name: 'Copas · Agua',
      suitKey: 'cups',
      color: 'water',
      themes: 'Emociones, amor, vínculos, intuición, sueños, empatía y arte.',
      excess: 'Desborde sentimental, idealización o hipersensibilidad.',
      lack: 'Frialdad, desconexión afectiva o reprimir sentimientos.'
    },
    {
      name: 'Espadas · Aire',
      suitKey: 'swords',
      color: 'air',
      themes: 'Mente, verdad, decisiones, comunicación, conflictos y claridad.',
      excess: 'Ansiedad, sobreanálisis, crítica dura o insomnio.',
      lack: 'Falta de objetividad, indecisión o evitar conversaciones.'
    },
    {
      name: 'Oros · Tierra',
      suitKey: 'pentacles',
      color: 'earth',
      themes: 'Trabajo material, dinero, salud, cuerpo, hogar, oficio y constancia.',
      excess: 'Rigidez, materialismo, terquedad o miedo a perder.',
      lack: 'Ideas sin aterrizar, desorden práctico o poca constancia.'
    }
  ],
  ritual: [
    { step: '1. Formula una pregunta abierta', text: 'Cambia «¿Me irá mal?» por «¿Qué energía y acciones me ayudan a construir el mejor resultado en…?»' },
    { step: '2. Elige la tirada adecuada', text: 'Usa 1–3 cartas para claridad cotidiana, 5 cartas para decisiones o relaciones y 7–10 para panoramas profundos.' },
    { step: '3. Baraja y decide si usar invertidas', text: 'Para introducir cartas invertidas naturalmente, gira la mitad del mazo 180° mientras mezclas con calma.' },
    { step: '4. Mira primero, teoriza después', text: 'Antes de leer el texto, observa la imagen: colores, gestos, dirección de las miradas y balance de elementos.' },
    { step: '5. Teje la historia completa', text: 'Conecta las cartas entre sí: cuenta Arcanos Mayores (lecciones grandes) vs. Menores (acciones cotidianas) y observa si falta algún elemento.' }
  ]
};
