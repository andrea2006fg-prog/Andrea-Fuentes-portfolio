/* =====================================================================
   THE SCENIC ROUTE — CONTENIDO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para completar la web.

   · Todo lo que aparece como  TBD("...")  es material que solo tú
     tienes (textos de cada proyecto, imágenes, vídeo, enlaces).
     Sustitúyelo por texto normal entre comillas:
        body: TBD("Contexto del proyecto")   →   body: "Nutella quería..."

   · Mientras  config.showPending  sea true, la web te enseña en cada
     sitio qué falta (bloques con borde discontinuo). Cuando lo tengas
     todo, ponlo en false: lo que siga pendiente se oculta solo.

   · Imágenes: guárdalas en  assets/projects/<id-del-proyecto>/  y
     añádelas a  media: [...]  (ver ejemplos en cada proyecto).
   ===================================================================== */

window.SR = window.SR || {};

/* Marca un contenido como pendiente de completar */
function TBD(hint) { return { tbd: true, hint: hint }; }

SR.config = {
  showPending: false,                // ← ponlo en false al publicar

  name: "Andrea Fuentes González",
  email: "andreafuentesg20@gmail.com",
  linkedin: "https://www.linkedin.com/in/andrea-fuentesgonzalez",
  location: "Mediterráneo → Nueva York",
  photo: "assets/img/retrato.jpg",
};

/* ---------------------------------------------------------------------
   NARRATIVA
   --------------------------------------------------------------------- */
SR.copy = {
  introTitle: "Elige el destino. Rompe la ruta.",
  introLine: "Algunos destinos requieren una forma diferente de llegar.",
  introHold: "Mantén pulsado para arrancar",
  introReturning: "Has vuelto. Te esperaba en {gear}.",

  mapKicker: "Tu ruta",
  mapTitle: "El destino está claro.<br><em>La ruta es lo que me hace diferente.</em>",
  mapText: "Nunca me ha bastado con quedarme en la superficie. Me interesa descubrir qué hay detrás de una idea, qué mueve a las personas y cómo una decisión puede cambiarlo todo.\n\nDe la creatividad a los datos, de las marcas a las finanzas: me gusta conectar perspectivas, cuestionar lo establecido y encontrar nuevas formas de mirar las cosas.\n\nCinco destinos. Dieciséis proyectos. Una forma propia de entender el mundo.",
  mapNext: { kicker: "¿Seguimos?", title: "Nueva York, quizá.", cta: "Hablemos" },

  gearRule: "Cada marcha se gana. Ninguna se salta.",
  gearUnlocked: "Has recorrido las cinco áreas. Así funciono yo: cuando llego a un objetivo, lo celebro… y busco el siguiente nivel.",

  ambition: [
    "No se trata de quererlo todo.",
    "Se trata de saber qué importa, decidir,",
    "y trabajar para llegar al siguiente nivel."
  ],

  closingTitle: "La ruta continúa.",
  closingSub: "Lo mejor está por decidir.",
  closingMessage: "Si has llegado hasta aquí, ya conoces la ruta. Lo siguiente es hablar. Me interesan los equipos donde la creatividad y el análisis se sientan en la misma mesa.",
  closingUnlocked: "Has recorrido la ruta completa. Eso ya dice algo de ti también."
};

/* ---------------------------------------------------------------------
   TRAYECTORIA · EXPERIENCIA LABORAL
   --------------------------------------------------------------------- */
SR.experience = [
  { company: "KECH Development",
    text: "Análisis y valoración de propiedades inmobiliarias mediante la elaboración de informes. Investigación, búsqueda y contraste de datos de mercado para fundamentar las valoraciones." }
];

/* ---------------------------------------------------------------------
   CONEXIONES ENTRE ÁREAS
   --------------------------------------------------------------------- */
SR.connections = [
  { a: "comunicacion", b: "datos",
    title: "Audiencias e información",
    text: "Ambos ámbitos requieren comprender audiencias, interpretar información y comunicar valor." },
  { a: "marcas", b: "datos",
    title: "Decidir con criterio",
    text: "La estrategia de marca y el análisis empresarial implican comprender objetivos, evaluar alternativas y tomar decisiones fundamentadas." },
  { a: "experiencias", b: "comunicacion",
    title: "Captar la atención",
    text: "Los eventos y las campañas dependen de la capacidad de captar la atención, construir experiencias y comunicar mensajes." },
  { a: "impacto", b: "marcas",
    title: "Creatividad con propósito",
    text: "La creatividad puede aplicarse tanto al desarrollo de marcas como a la comunicación de problemas sociales y medioambientales." }
];

/* ---------------------------------------------------------------------
   ÁREAS
   --------------------------------------------------------------------- */
SR.areas = [
  {
    id: "datos", n: "01",
    name: "Datos, Negocio y Finanzas",
    short: "Datos y Finanzas",
    subtitle: "Datos que orientan decisiones.",
    tags: "Análisis · Investigación · Finanzas · Pensamiento estratégico",
    place: "El distrito financiero",
    intro: "La publicidad me enseñó a entender a las personas. Los datos me enseñan a entender sus decisiones. Aquí empieza la ruta: con la información que orienta cada decisión.",
    hint: "Sube en el ascensor: cada planta es una fase de cómo pienso.",
    projects: ["stats-1", "stats-2", "bofa", "fidelity"],
    phases: [
      { n: "01", name: "Observar", text: "Identificar una situación o un problema.",
        links: [ { p: "stats-1", s: "pregunta" }, { p: "stats-2", s: "pregunta" } ] },
      { n: "02", name: "Cuestionar", text: "Explorar la información disponible y determinar qué es necesario investigar.",
        links: [ { p: "stats-1", s: "metodologia" }, { p: "stats-2", s: "metodologia" }, { p: "stats-1", s: "muestra" }, { p: "stats-2", s: "muestra" } ] },
      { n: "03", name: "Interpretar", text: "Analizar variables, patrones y resultados.",
        links: [ { p: "stats-1", s: "variables" }, { p: "stats-1", s: "resultados" }, { p: "stats-2", s: "tecnicas" }, { p: "stats-2", s: "resultados" } ] },
      { n: "04", name: "Aplicar", text: "Relacionar el razonamiento con un proyecto concreto.",
        links: [ { p: "stats-1", s: "conclusiones" }, { p: "stats-2", s: "conclusiones" }, { p: "bofa" }, { p: "fidelity" } ] }
    ]
  },
  {
    id: "marcas", n: "02",
    name: "Marcas y Estrategia",
    short: "Marcas",
    subtitle: "Marcas que conectan.",
    tags: "Branding · Marketing · Posicionamiento · Estrategia creativa",
    place: "La calle de los escaparates",
    intro: "Una marca es una promesa que alguien tiene que creerse. Cada escaparate es un reto distinto: entender la marca, a su público y la decisión estratégica que los une.",
    hint: "Arrastra la calle y entra en el escaparate que quieras.",
    projects: ["tous", "doctori", "demiurg", "noise", "mantequerias"]
  },
  {
    id: "comunicacion", n: "03",
    name: "Comunicación y Publicidad",
    short: "Comunicación",
    subtitle: "Ideas que comunican.",
    tags: "Conceptualización · Publicidad · Comunicación visual",
    place: "La avenida de las pantallas",
    intro: "Una idea tiene tres segundos para ganarse una mirada. Estas pantallas enseñan cómo convierto un brief en un concepto, y un concepto en algo que se ve.",
    hint: "Pasa por las pantallas. Las que se encienden esconden un proyecto.",
    projects: ["nutella-1", "nutella-2", "erasmus"]
  },
  {
    id: "experiencias", n: "04",
    name: "Experiencias y Storytelling",
    short: "Experiencias",
    subtitle: "Experiencias que se recuerdan.",
    tags: "Eventos · Storytelling · Experiencias de marca",
    place: "Reservado",
    intro: "La gente olvida lo que vio, pero recuerda lo que vivió. Tres experiencias pensadas para que alguien las cuente al día siguiente.",
    hint: "Hay tres mesas reservadas. Elige una.",
    projects: ["marie", "donettes", "caritas"]
  },
  {
    id: "impacto", n: "05",
    name: "Impacto y Nuevas Perspectivas",
    short: "Impacto",
    subtitle: "Creatividad con propósito.",
    tags: "Pensamiento crítico · Impacto social · Comunicación medioambiental",
    place: "El muro",
    intro: "Un objeto que todo el mundo reconoce puede decir algo que nadie espera. Este muro tiene dos lecturas.",
    hint: "Enciende la linterna y recorre el muro.",
    projects: ["funko"]
  }
];

/* ---------------------------------------------------------------------
   PLANTILLAS DE APARTADOS (lo que el brief pide para cada tipo)
   --------------------------------------------------------------------- */
SR.sectionSets = {
  advertising: [
    ["contexto", "Contexto"], ["brief", "Brief"], ["objetivo", "Objetivo"],
    ["concepto", "Concepto creativo"], ["propuesta", "Propuesta de comunicación"], ["ejecucion", "Ejecución final"]
  ],
  brand: [
    ["marca", "La marca y su contexto"], ["reto", "El reto de comunicación"], ["objetivo", "Objetivo"],
    ["publico", "Público objetivo"], ["concepto", "Concepto creativo"], ["estrategia", "Estrategia"], ["ejecucion", "Ejecución"]
  ],
  research: [
    ["pregunta", "Pregunta de investigación"], ["metodologia", "Metodología"], ["muestra", "Encuesta y muestra"],
    ["variables", "Variables analizadas"], ["tecnicas", "Técnicas estadísticas"], ["resultados", "Resultados"],
    ["conclusiones", "Conclusiones y limitaciones"]
  ],
  simulation: [
    ["que", "Qué es"], ["tareas", "Tareas realizadas"], ["aprendizaje", "Qué aprendí"], ["porque", "Por qué la hice"]
  ]
};

/* Crea los apartados de un proyecto a partir de su plantilla.
   Para completar un apartado, sustituye su TBD en "texts". */
function sections(set, texts) {
  texts = texts || {};
  return SR.sectionSets[set].map(function (pair) {
    return { key: pair[0], label: pair[1], body: texts[pair[0]] || TBD(pair[1]) };
  });
}

/* ---------------------------------------------------------------------
   PROYECTOS
   ---------------------------------------------------------------------
   Ejemplo de media:
     media: [
       { type: "image", src: "assets/projects/tous/01.jpg", caption: "Key visual" },
       { type: "video", src: "assets/projects/tous/spot.mp4", poster: "assets/projects/tous/poster.jpg" },
       { type: "pdf",   src: "assets/projects/tous/presentacion.pdf", caption: "Presentación completa" }
     ]
   --------------------------------------------------------------------- */
SR.projects = {

  /* ---------- 01 · COMUNICACIÓN Y PUBLICIDAD ---------- */
  "nutella-1": {
    area: "comunicacion", layout: "billboard",
    title: "Brief Publicitario Nutella I", brand: "Nutella",
    kicker: "Brief publicitario · Navidad",
    summary: "El brief escrito de una campaña navideña para Nutella, «CHOC FULL OF JOY»: qué es la marca, en qué momento está, qué tiene que conseguir la campaña, a quién habla y con qué se va a producir. Es la base estratégica de la pieza que se presenta en Nutella II. Trabajo en grupo.",
    screen: { bg: "#b3121f", fg: "#fbf1e2", accent: "#f3d9b1" },
    sections: [
      { key: "producto", label: "El producto", body: "USP: Nutella es la única crema de cacao que combina un sabor irrepetible con un fuerte valor emocional y convierte cualquier momento cotidiano en un instante especial." },
      { key: "contexto", label: "Situación y contexto", body: "La Navidad es uno de los periodos más fuertes para Nutella, en ventas y en visibilidad. Es también la época en la que más marcas compiten por la atención: un consumidor saturado, pero muy receptivo a los mensajes emocionales y a las ideas para compartir.\n\nEn esta campaña Nutella se presenta como un imprescindible de las celebraciones: desayunos, meriendas y repostería en familia." },
      { key: "objetivos", label: "Objetivos", body: "Generar notoriedad en Navidad con una pieza visual de alto impacto. Reforzar el vínculo emocional con la marca. Inspirar usos en repostería y desayunos. Conseguir engagement y viralidad en redes. Convertir a Nutella en el producto imprescindible de la temporada." },
      { key: "publico", label: "Público objetivo", body: "Familias jóvenes de 25 a 45 años, jóvenes adultos de 18 a 30, aficionados a la repostería casera y, en general, un público emocional que asocia la Navidad con compartir." },
      { key: "mensaje", label: "Mensaje y concepto", body: "«CHOC FULL OF JOY»: CHOC, de chocolate, y FULL OF JOY, la alegría de las fiestas. Un juego de palabras corto y fácil de recordar.\n\nVisualmente, una «dualidad equilibrada»: rojo saturado frente a crema, tradición frente a modernidad. Galletas decoradas con la «n» de Nutella y con un corazón. Estilo limpio de fotografía gastronómica premium. Referencias: Milka, Ferrero/Kinder y campañas anteriores de la propia marca." },
      { key: "produccion", label: "Requisitos y calendario", body: "Formato cuadrado 1:1 a 3780 × 3780 px. Elementos obligatorios: el tarro, las galletas, el claim y el logotipo. Medios: Instagram, TikTok, Facebook, banners, pantallas en punto de venta, email y catálogos.\n\nCalendario: concepto, 1 semana; sesión de fotos, 2–3 días; edición, 2 días; revisión, 1 día; adaptaciones, 2 días." }
    ],
    media: [
      { type: "image", src: "assets/projects/nutella-1/01-definicion.jpg", caption: "Definición del producto y contexto" },
      { type: "image", src: "assets/projects/nutella-1/02-objetivo-publico.jpg", caption: "Objetivos y público" },
      { type: "image", src: "assets/projects/nutella-1/03-intencion-concepto.jpg", caption: "Mensaje y concepto visual" },
      { type: "image", src: "assets/projects/nutella-1/04-boceto.jpg", caption: "Boceto" },
      { type: "pdf", src: "assets/projects/nutella-1/presentacion.pdf", caption: "Brief completo (PDF)" }
    ]
  },
  "nutella-2": {
    area: "comunicacion", layout: "billboard",
    title: "Brief Publicitario Nutella II", brand: "Nutella",
    kicker: "Brief creativo · pieza final",
    summary: "La presentación creativa de «CHOC FULL OF JOY»: del brief de Nutella I a la pieza final. Objetivo, target, referencias, boceto y la imagen terminada: el tarro sobre rojo, las galletas sobre crema. Trabajo en grupo.",
    screen: { bg: "#f4e7d3", fg: "#3a1408", accent: "#c4161c" },
    sections: [
      { key: "marca", label: "Punto de partida", body: "Nutella es líder mundial, con un sabor único, un fuerte vínculo emocional y una calidad reconocida. Su posicionamiento gira en torno a la alegría, la calidez y la familiaridad, y su identidad mezcla ternura, optimismo y cercanía." },
      { key: "objetivo", label: "Objetivo", body: "Que Nutella sea el imprescindible de la Navidad: una pieza visual que se vea, se recuerde y se comparta, y que conecte la marca con los momentos de estar en familia." },
      { key: "target", label: "Target", body: "De 18 a 45 años: desde jóvenes adultos que comparten en redes hasta familias jóvenes que cocinan y celebran en casa." },
      { key: "concepto", label: "Concepto creativo", body: "«CHOC FULL OF JOY» y una «dualidad equilibrada»: la imagen se divide en dos mitades. Rojo intenso con el tarro y crema con las galletas. Tradición y modernidad en la misma pieza." },
      { key: "ejecucion", label: "Del boceto a la pieza", body: "Se partió de un boceto con las especificaciones técnicas (formato 1:1, elementos obligatorios: tarro, galletas, claim y logo) y se llegó a la imagen final: tarro de Nutella sobre fondo rojo, galletas con la «n» y el corazón sobre fondo crema, y el claim como cierre." }
    ],
    media: [
      { type: "image", src: "assets/projects/nutella-2/05-resultado.jpg", caption: "Resultado: la pieza final" },
      { type: "image", src: "assets/projects/nutella-2/04-concepto.jpg", caption: "CHOC FULL OF JOY · dualidad equilibrada" },
      { type: "image", src: "assets/projects/nutella-2/03-referencias.jpg", caption: "Referencias" },
      { type: "image", src: "assets/projects/nutella-2/02-target.jpg", caption: "Target" },
      { type: "image", src: "assets/projects/nutella-2/01-portada.jpg", caption: "Brief creativo" },
      { type: "pdf", src: "assets/projects/nutella-2/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },
  "erasmus": {
    area: "comunicacion", layout: "poster",
    title: "Cartel Erasmus", brand: "Erasmus",
    kicker: "Diseño gráfico · cartel",
    summary: "Un cartel para los programas de movilidad internacional de la UAO CEU (2027–2028). La letra de «My Way» como titular y un claim que lo cierra todo: «Erasmus, hazlo tuyo».",
    screen: { bg: "#f3ff2c", fg: "#1a1a1a", accent: "#e8609e" },
    poster: "assets/projects/erasmus/cartel.jpg",
    sections: [
      { key: "contexto", label: "Contexto", body: "Cartel para promocionar los Programas UAO CEU de Movilidad Internacional 2027–2028 entre los estudiantes de la universidad." },
      { key: "concepto", label: "Concepto gráfico", body: "El titular es una canción: «I did it my way», de «My Way», con sus versos adaptados encima («I've lived a life aboard, I travelled each and every city, and more, much more than this»). La idea es que un Erasmus se vive a tu manera. El claim en castellano lo traduce en una invitación: «Erasmus, hazlo tuyo»." },
      { key: "decisiones", label: "Decisiones de diseño", body: "Titular con letras recortadas una a una, en estilo collage. Fondo amarillo intenso y letras rosas. Un código de Spotify lleva directamente a la canción, así que el cartel también se escucha." },
      { key: "ejecucion", label: "Ejecución final", body: "Cartel vertical con el titular arriba, el claim en el centro y, abajo, el código de Spotify, el programa y el logotipo de la UAO CEU." }
    ],
    media: [
      { type: "pdf", src: "assets/projects/erasmus/presentacion.pdf", caption: "Cartel (PDF)" }
    ]
  },

  /* ---------- 02 · MARCAS Y ESTRATEGIA ---------- */
  "tous": {
    area: "marcas", layout: "brand", theme: "luxe",
    title: "TOUS", brand: "TOUS",
    kicker: "Plan de marketing · TOUS × María Pombo",
    summary: "Un plan de marketing completo para una colección de verano de TOUS con María Pombo: objetivos, target, producto, precio, distribución, promoción, calendario, recursos y presupuesto. Trabajo en grupo.",
    store: { bg: "#efe3cf", fg: "#3b2a1a", accent: "#b48a4a", sign: "TOUS", signFont: "serif" },
    sections: [
      { key: "objetivos", label: "Objetivos", body: "Dar a conocer la colección en 3 meses. Aumentar las ventas un 7 %. En 5 meses, llegar a 2,4 millones de seguidores en Instagram y 400.000 en TikTok. Aumentar un 3 % los miembros del programa de fidelización." },
      { key: "target", label: "Segmentación y target", body: "Dos públicos: la Generación Z, a la que se dirige la línea SUOT Studio, y los millennials, a los que se dirige TOUS Atelier. Se trabajó con un buyer persona para cada uno." },
      { key: "producto", label: "Producto", body: "Dos sets de 12 piezas cada uno. Set 1, «Olas de verano»: joyas resistentes al agua, con estrellas de mar, conchas y turquesa. Set 2, «Brillos de atardecer»: oro y azul real.\n\nCo-branding con María Pombo (3,3 millones de seguidores), edición de 5.000 unidades por modelo y un packaging con forma de concha." },
      { key: "precio", label: "Precio y distribución", body: "Precio medio-alto y premium: el set 1, de 69 a 150 €; el set 2, de 49 a 249 €. Distribución selectiva: tiendas propias, ecommerce, El Corte Inglés, duty free de aeropuertos y social commerce." },
      { key: "promocion", label: "Promoción", body: "Evento de lanzamiento. Publicaciones, reels y TikToks de María Pombo sobre el proceso de creación. Hauls de siete influencers y contenido GRWM. Una demostración en la playa de que las joyas resisten el agua. Entrevista en Vogue España y episodio en el podcast «Entre el cielo y las nubes». Campañas de SEM y social ads. Sorteo y meet & greet para las primeras 1.000 altas en el programa de fidelización, código de descuento y un 20 % en septiembre." },
      { key: "presupuesto", label: "Calendario y presupuesto", body: "Las acciones se reparten en un calendario por fases (antes, durante y después del lanzamiento). Presupuesto: 146.581 € más un 10 % de imprevistos (14.658,10 €), en total 161.239,10 €." }
    ],
    media: [
      { type: "image", src: "assets/projects/tous/01-portada.jpg", caption: "Colección verano TOUS × María Pombo" },
      { type: "image", src: "assets/projects/tous/02-coleccion.jpg", caption: "La colección" },
      { type: "image", src: "assets/projects/tous/03-set-olas.jpg", caption: "Set 1 · Olas de verano" },
      { type: "image", src: "assets/projects/tous/04-set-atardecer.jpg", caption: "Set 2 · Brillos de atardecer" },
      { type: "image", src: "assets/projects/tous/05-packaging.jpg", caption: "Packaging" },
      { type: "image", src: "assets/projects/tous/06-precio.jpg", caption: "Precio · Set 1" },
      { type: "image", src: "assets/projects/tous/07-evento.jpg", caption: "Relaciones públicas · evento de lanzamiento" },
      { type: "image", src: "assets/projects/tous/08-influencers.jpg", caption: "Influencer marketing" },
      { type: "image", src: "assets/projects/tous/09-rrpp.jpg", caption: "Relaciones públicas · Vogue España y podcast" },
      { type: "image", src: "assets/projects/tous/10-presupuesto.jpg", caption: "Presupuesto" },
      { type: "pdf", src: "assets/projects/tous/presentacion.pdf", caption: "Plan de marketing completo (PDF)" }
    ]
  },
  "doctori": {
    area: "marcas", layout: "brand", theme: "clinic",
    title: "Doctor i", brand: "Doctor i",
    kicker: "Campaña de posicionamiento",
    summary: "Una campaña de posicionamiento para Doctor i, el comparador de seguros. La pregunta de partida: ¿y si el dinero que podrías ahorrar en tu seguro se escapara, literalmente, delante de tus ojos? Trabajo en grupo.",
    store: { bg: "#e9f1f3", fg: "#0f3340", accent: "#2b8a9b", sign: "Doctor i", signFont: "sans" },
    sections: [
      { key: "marca", label: "La marca y el reto", body: "Doctor i se presenta como el comparador nº 1 en seguros. El reto era posicionarlo: que la gente entienda que no comparar el seguro tiene un coste real." },
      { key: "idea", label: "La idea", body: "«¿Y si el dinero que podrías estar ahorrando en tu seguro se escapara literalmente delante de tus ojos?» El dinero es el protagonista. La campaña juega con la sorpresa y el humor y termina siempre con la misma revelación: el dinero se escapa cuando no comparas tu seguro." },
      { key: "concepto", label: "Concepto", body: "«TU DINERO SE ESTÁ ESCAPANDO»." },
      { key: "acciones", label: "Acciones", body: "Cápsula de dinero en la calle. Show callejero con un carterista. Un maletín que va perdiendo billetes. Un billete que se escapa cuando intentas cogerlo. Y publicidad exterior (lonas, vallas, mupis y marquesinas) con el mismo mensaje." },
      { key: "medios", label: "Plan de medios", body: "Spots en plataformas digitales, mini reportajes en redes sociales que muestran las acciones de street marketing, y prensa." }
    ],
    media: [
      { type: "image", src: "assets/projects/doctori/02-concepto.jpg", caption: "Concepto: tu dinero se está escapando" },
      { type: "image", src: "assets/projects/doctori/03-elementos.jpg", caption: "Elementos de la campaña" },
      { type: "image", src: "assets/projects/doctori/04-idea-capsula.jpg", caption: "Acción · cápsula de dinero" },
      { type: "image", src: "assets/projects/doctori/05-idea-maletin.jpg", caption: "Acción · maletín que pierde dinero" },
      { type: "image", src: "assets/projects/doctori/06-idea-billete.jpg", caption: "Acción · billete que se escapa" },
      { type: "image", src: "assets/projects/doctori/07-idea-exterior.jpg", caption: "Exterior · lonas, vallas, mupis y marquesinas" },
      { type: "pdf", src: "assets/projects/doctori/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },
  "demiurg": {
    area: "marcas", layout: "brand", theme: "brew",
    title: "Demiurg", brand: "Demiurg",
    kicker: "Campaña · cerveza de invierno",
    summary: "Una campaña para Demiurg, una cerveza de invierno: la cerveza de los planes de invierno. Concepto: «el invierno no invierno». Trabajo en grupo.",
    store: { bg: "#1c130c", fg: "#f1dcb4", accent: "#d08a2e", sign: "DEMIURG", signFont: "serif" },
    sections: [
      { key: "publico", label: "Público objetivo", body: "Adultos a quienes les gusta pasar tiempo acompañados, la aventura (esquiar, el après-ski), celebrar y la cerveza." },
      { key: "insight", label: "Insight", body: "«Quiero una excusa para juntarme con los míos sin importar el frío.»" },
      { key: "posicionamiento", label: "Idea y posicionamiento", body: "Demiurg es la cerveza que acompaña los mejores planes de invierno: el invierno ya no se sufre, se celebra. Posicionamiento: «La cerveza para los planes de invierno»." },
      { key: "concepto", label: "Concepto", body: "«EL INVIERNO NO INVIERNO»." },
      { key: "campanas", label: "Acciones", body: "Acción 1: un après-ski patrocinado por Demiurg en la Val d'Aran el 28 de febrero.\n\nAcción 2: pistas de patinaje sobre hielo en Madrid, Barcelona y Zaragoza a precio fijo. Al salir, los mayores de edad recogen una botella de Demiurg, y un pequeño stand permite comprar el producto." }
    ],
    media: [
      { type: "image", src: "assets/projects/demiurg/01-portada.jpg", caption: "Demiurg" },
      { type: "image", src: "assets/projects/demiurg/02-idea.jpg", caption: "La idea" },
      { type: "image", src: "assets/projects/demiurg/03-insight.jpg", caption: "Insight" },
      { type: "image", src: "assets/projects/demiurg/04-concepto.jpg", caption: "El invierno no invierno" },
      { type: "image", src: "assets/projects/demiurg/05-apreski.jpg", caption: "Acción 1 · après-ski en la Val d'Aran" },
      { type: "image", src: "assets/projects/demiurg/06-pista-patinaje.jpg", caption: "Acción 2 · pistas de patinaje" },
      { type: "pdf", src: "assets/projects/demiurg/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },
  "noise": {
    area: "marcas", layout: "brand", theme: "noise",
    title: "NØISE", brand: "NØISE",
    kicker: "Creación y desarrollo de marca",
    summary: "Una marca de moda creada desde cero, con alma de calle neoyorquina. Identidad visual, web, público, tienda en Nueva York, packaging, líneas de producto, publicidad y redes. Trabajo en grupo.",
    store: { bg: "#0b0b0b", fg: "#f2f2f2", accent: "#8fa47b", sign: "NØISE", signFont: "mono" },
    sections: [
      { key: "marca", label: "La marca", body: "NØISE es una marca de moda urbana inspirada en las calles de Nueva York. La «Ø» del nombre es también el monograma." },
      { key: "identidad", label: "Identidad visual", body: "Logotipo en positivo, en negativo y en color, un patrón y el monograma Ø. Tipografía corporativa: Parachason Neue (ExtraBold). Colores: Pantone 7494 C (verde), 663 C y Black 3 C." },
      { key: "publico", label: "Público", body: "La «chica NØISE»: sus gustos, su estética y su forma de vestir definen todo lo demás, desde la web hasta las prendas." },
      { key: "espacio", label: "Tienda y packaging", body: "Fachada e interior de una tienda en Nueva York, tote bags y packaging propio con la identidad de la marca." },
      { key: "producto", label: "Líneas de producto", body: "Tres líneas, cada una con sus prendas: Urban Fashion, Sporty y Loungewear, además de accesorios." },
      { key: "comunicacion", label: "Comunicación", body: "Página web, piezas de publicidad y presencia en redes sociales con el mismo lenguaje visual." }
    ],
    media: [
      { type: "image", src: "assets/projects/noise/01-portada.jpg", caption: "NØISE" },
      { type: "image", src: "assets/projects/noise/02-moodboard.jpg", caption: "Moodboard" },
      { type: "image", src: "assets/projects/noise/03-logo.jpg", caption: "Logotipo" },
      { type: "image", src: "assets/projects/noise/04-monograma.jpg", caption: "Monograma Ø" },
      { type: "image", src: "assets/projects/noise/05-tipografia.jpg", caption: "Tipografía corporativa" },
      { type: "image", src: "assets/projects/noise/06-fachada.jpg", caption: "Tienda en Nueva York · fachada" },
      { type: "image", src: "assets/projects/noise/07-interior.jpg", caption: "Tienda · interior" },
      { type: "image", src: "assets/projects/noise/08-packaging.jpg", caption: "Packaging" },
      { type: "image", src: "assets/projects/noise/09-publicidad.jpg", caption: "Publicidad" },
      { type: "image", src: "assets/projects/noise/10-redes.jpg", caption: "Redes sociales" },
      { type: "image", src: "assets/projects/noise/11-urban.jpg", caption: "Línea Urban Fashion" },
      { type: "image", src: "assets/projects/noise/12-accesorios.jpg", caption: "Accesorios y otros productos" },
      { type: "pdf", src: "assets/projects/noise/presentacion.pdf", caption: "Manual de marca completo (PDF)" }
    ]
  },
  "mantequerias": {
    area: "marcas", layout: "brand", theme: "rustic",
    title: "Mantequerías Pirenaicas", brand: "Mantequerías Pirenaicas",
    kicker: "Influencer marketing",
    summary: "Una propuesta de colaboración, escrita en catalán, entre Mantequerías Pirenaicas, un clásico de Barcelona desde 1957, y la creadora Betty Anfruns. «Els clàssics mai fallen.»",
    store: { bg: "#f4ecd8", fg: "#23402e", accent: "#9c6b2f", sign: "Mantequerías Pirenaicas", signFont: "serif" },
    sections: [
      { key: "marca", label: "La marca", body: "Mantequerías Pirenaicas abrió en Barcelona en 1957 y se recuperó en 2015, renovando su propuesta sin perder su esencia. Hoy es conocida por sus tortillas de patatas y su cocina tradicional." },
      { key: "reto", label: "El reto", body: "«La tradició també és cosa de joves»: acercar la cocina tradicional al público joven y actualizar la presencia digital de la marca." },
      { key: "creadora", label: "Por qué Betty Anfruns", body: "Naturalidad, raíces y cultura catalana, y contenido de lifestyle. La elección se apoya en un análisis de su comunidad." },
      { key: "concepto", label: "Concepto creativo", body: "«Redescobrint un clàssic»: Betty va al local de Muntaner con tres amigos y lo descubre como si fuera la primera vez. La acción se vincula al Día de la Tortilla de Patatas." },
      { key: "entregables", label: "Entregables", body: "Un TikTok de 45–60 s (gancho, 0–6 s; historia, 6–18 s; experiencia, 18–40 s; cierre, 40–60 s), un Reel colaborativo de 30–45 s y 3 Stories con el código BETTYMAIFALLA (15 % de descuento a domicilio). Incluye guía de estilo, proceso de aprobación, calendario, compensación (700 € y una comida para cuatro) y acuerdos legales." },
      { key: "objetivos", label: "Objetivos", body: "Que el 60 % de la audiencia alcanzada tenga entre 18 y 30 años. 40.000 visualizaciones en 30 días. Un engagement del Reel un 15 % superior a la media. 5.000 clics en el enlace en 60 días. 500 comentarios en TikTok en 24 horas." }
    ],
    media: [
      { type: "image", src: "assets/projects/mantequerias/01-portada.jpg", caption: "Els clàssics mai fallen" },
      { type: "image", src: "assets/projects/mantequerias/02-marca.jpg", caption: "Qui som?" },
      { type: "image", src: "assets/projects/mantequerias/03-por-que-betty.jpg", caption: "Per què tu, Betty?" },
      { type: "image", src: "assets/projects/mantequerias/04-concepto.jpg", caption: "Concepto creativo · Redescobrint un clàssic" },
      { type: "image", src: "assets/projects/mantequerias/05-tiktok.jpg", caption: "Estructura del TikTok" },
      { type: "image", src: "assets/projects/mantequerias/06-objetivos.jpg", caption: "Objetivos de la colaboración" },
      { type: "pdf", src: "assets/projects/mantequerias/presentacion.pdf", caption: "Propuesta completa (PDF)" }
    ]
  },

  /* ---------- 03 · EXPERIENCIAS Y STORYTELLING ---------- */
  "marie": {
    area: "experiencias", layout: "screening",
    title: "El Sueño de Marie", brand: "La Llegenda",
    kicker: "Experiencia gastronómica · La Llegenda",
    summary: "La Llegenda es un restaurante de cocina catalana y holandesa en un castillo. Lo dirige una chef inventada para el proyecto, Marie Jansen, y su menú degustación es un recorrido por fábulas de las dos culturas: cada plato es una historia. Trabajo en grupo.",
    table: "Mesa 1 · Cena",
    poster: "assets/projects/marie/01-la-llegenda.jpg",
    video: null,
    sections: [
      { key: "chef", label: "La chef", body: "Marie Jansen nace en Alkmaar en 1990, con raíces catalanas (el mar de Cadaqués) y la tradición holandesa del norte. Es elegante, sensible y meticulosa. Marcada por la pérdida de sus padres, trata de reconstruir su legado a través de la imaginación.\n\nSu cocina es narrativa: une producto, territorio y memoria, y cada plato es un relato." },
      { key: "concepto", label: "Concepto creativo", body: "Una fusión gastronómica entre la tradición catalana y la holandesa. El punto de partida son las fábulas clásicas más representativas de ambas culturas, reinterpretadas con una mirada contemporánea y adaptadas a la estética señorial del castillo y a la presentación de cada plato." },
      { key: "publico", label: "A quién va dirigido", body: "Un público adulto de 30 a 55 años, con un nivel adquisitivo medio-alto o alto, interesado en la alta gastronomía y en las experiencias exclusivas. Valora la creatividad y el cuidado del detalle y busca mucho más que una comida." },
      { key: "experiencia", label: "La experiencia", body: "Empieza al entrar al castillo: iluminación tenue, decoración señorial y música ambiente para despertar la curiosidad.\n\nEn la mesa, un menú degustación cerrado diseñado como un recorrido narrativo. Antes de cada plato, el comensal recibe una carta ilustrada con su fábula. Después, el camarero explica la inspiración, los ingredientes y la elaboración." },
      { key: "volver", label: "Por qué volver", body: "El menú cambia con las estaciones. En invierno, platos más cálidos inspirados en paisajes fríos y leyendas; en verano, opciones más frescas y ligadas al mar. Cada temporada trae fábulas y platos nuevos." },
      { key: "cierre", label: "El cierre", body: "Al despedirse, cada cliente recibe un recuerdo: onzas de chocolate con el logotipo del restaurante y carquinyolis, en homenaje a la tradición catalana." }
    ],
    media: [
      { type: "image", src: "assets/projects/marie/02-la-chef.jpg", caption: "La chef Marie Jansen" },
      { type: "image", src: "assets/projects/marie/03-concepto.jpg", caption: "Concepto creativo" },
      { type: "image", src: "assets/projects/marie/04-ambiente.jpg", caption: "Ambiente y espacio" },
      { type: "image", src: "assets/projects/marie/05-relato.jpg", caption: "Relato de la experiencia" },
      { type: "image", src: "assets/projects/marie/06-menu.jpg", caption: "Menú degustación" },
      { type: "image", src: "assets/projects/marie/07-fabulas.jpg", caption: "Las cartas ilustradas de cada fábula" },
      { type: "image", src: "assets/projects/marie/08-ejemplo.jpg", caption: "Ejemplo de plato" },
      { type: "image", src: "assets/projects/marie/09-estaciones.jpg", caption: "¿Por qué desearía el cliente volver?" },
      { type: "image", src: "assets/projects/marie/10-cierre.jpg", caption: "Cierre de la experiencia" },
      { type: "pdf", src: "assets/projects/marie/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },
  "donettes": {
    area: "experiencias", layout: "zodiac",
    title: "Horóscopo Donettes", brand: "Donettes",
    kicker: "Evento de lanzamiento · 2026",
    summary: "Un evento para Donettes con el horóscopo como hilo conductor, planificado en cinco fases: tecnología y datos, redes sociales, experiencias inmersivas, diseño y medición de resultados. Trabajo en grupo.",
    table: "Mesa 2 · Evento",
    sections: [
      { key: "planificacion", label: "Tech stack", body: "Al entrar, un quiz decide «qué Donettes eres»: ¿plan espontáneo o agenda cerrada?, ¿con o sin leche?, ¿líder o creativo?… A cambio, un sorteo exclusivo, acceso a una sala VIP virtual y un descuento según el perfil. A la vez, recoge datos: signo, preferencias y momento de consumo, estilo de vida e intención de compra.\n\nCada asistente suma puntos (lead scoring) por asistir, publicar, usar el hashtag o comprar con código. Herramientas: Asana, Slack y Google Drive para el proyecto; HubSpot, Eventbrite, StreamYard, Meta Business Suite y Google Analytics para el marketing." },
      { key: "social", label: "Redes sociales", body: "FOMO: 12 influencers, uno por signo, publican durante días mensajes enigmáticos sobre su horóscopo sin desvelar el evento. Una semana antes, todos publican a la vez un post que conecta las pistas.\n\nDurante el evento, con #DonettesHoróscopo: una pantalla con las stories etiquetadas en directo, un premio al «signo más viral» y un QR para subir fotos. Después, un vídeo recap y, para quien escaneó el QR, su perfil zodiacal personalizado por email." },
      { key: "inmersivo", label: "Inmersivo", body: "Un videomapping 3D convierte un edificio de Barcelona en una rueda zodiacal donde cada signo «explota» y muestra su Donette.\n\nCon realidad aumentada, al escanear un QR aparece un Donette flotando con tu signo, un mini test y un filtro de Instagram. Al mover el móvil, el Donette «explota» y revela un código de descuento personalizado." },
      { key: "diseno", label: "Diseño", body: "Las piezas del evento: un roll up físico, la invitación digital y una invitación física para los influencers." },
      { key: "analitica", label: "Resultados", body: "La propuesta incluye un escenario de medición: 800 registros, 630 asistentes reales, 520.000 impresiones, 2.800 visitas a la web y 72 compras. Con esas cifras, la tasa de asistencia sería del 78,75 % y la de conversión, del 11,4 %.\n\nLa lectura estratégica: mucho alcance, pero pocas visitas a la web en proporción. Ahí está lo que habría que mejorar." }
    ],
    media: [
      { type: "image", src: "assets/projects/donettes/01-portada.jpg", caption: "Donettes Horóscopo 2026" },
      { type: "image", src: "assets/projects/donettes/02-gamificacion.jpg", caption: "Gamificación · el quiz de entrada" },
      { type: "image", src: "assets/projects/donettes/03-lead-scoring.jpg", caption: "Lead scoring" },
      { type: "image", src: "assets/projects/donettes/04-martech.jpg", caption: "Martech" },
      { type: "image", src: "assets/projects/donettes/05-fomo.jpg", caption: "FOMO · 12 influencers, 12 signos" },
      { type: "image", src: "assets/projects/donettes/06-holografia.jpg", caption: "Videomapping 3D" },
      { type: "image", src: "assets/projects/donettes/07-realidad-aumentada.jpg", caption: "Realidad aumentada" },
      { type: "image", src: "assets/projects/donettes/08-diseno.jpg", caption: "Roll up e invitaciones" },
      { type: "image", src: "assets/projects/donettes/09-datos.jpg", caption: "Escenario de medición" },
      { type: "pdf", src: "assets/projects/donettes/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },
  "caritas": {
    area: "experiencias", layout: "message",
    title: "Cáritas", brand: "Cáritas",
    kicker: "Campaña · trabajo decente",
    summary: "Una campaña en catalán para Cáritas Diocesana de Barcelona sobre el trabajo decente, inspirada en la leyenda japonesa del hilo rojo: Cáritas es el hilo que une a quien necesita ayuda con quien puede ofrecerla. Trabajo en grupo.",
    table: "Mesa 3 · Campaña",
    message: "Més del que creus.",
    sections: [
      { key: "idea", label: "La idea: el hilo rojo", body: "Según la leyenda japonesa del hilo rojo, todas las personas destinadas a encontrarse y ayudarse están unidas por un hilo invisible atado al dedo meñique. Puede tensarse o parecer a punto de romperse, pero nunca se rompe.\n\nEn la campaña, ese hilo es Cáritas: el medio que conecta a las dos personas." },
      { key: "mensaje", label: "El mensaje", body: "«Més del que creus» (más de lo que crees). Un trabajo digno no es solo un sueldo: también es rutina, autoestima, aceptación y formación. La campaña habla de todo lo que no se ve." },
      { key: "publicos", label: "Los dos extremos del hilo", body: "Quien recibe ayuda: personas en paro, con empleo irregular o en riesgo de exclusión social, y personas que necesitan aprender el idioma o formarse para trabajar.\n\nQuien ofrece ayuda: mujeres de 40 a 70 años, de clase media o media-alta, que viven en la diócesis de Barcelona. Profesionales en puestos directivos, con hijos que empiezan a ser mayores, usuarias expertas de internet, lectoras de La Vanguardia o del Ara, interesadas en la política y consumidoras de cultura." },
      { key: "exterior", label: "Publicidad exterior", body: "Una primera fase en puntos estratégicos de Barcelona: lonas minimalistas atravesadas por un hilo rojo, con un código QR que lleva a la web de Cáritas. El objetivo es generar intriga en la ciudad." },
      { key: "landing", label: "Landing page", body: "La web de la campaña reúne las ayudas que ofrece Cáritas, datos sobre trabajo irregular, paro y precariedad en la diócesis de Barcelona, los resultados de las ayudas, casos reales y cómo colaborar." },
      { key: "directo", label: "Marketing directo", body: "A partir de los datos de audiencia de La Vanguardia y el Ara se identifican los segmentos más afines a la campaña. A esas personas se les envía a casa una pulsera de Cáritas, un trozo del hilo rojo, junto a una carta: «El destí a les teves mans»." }
    ],
    media: [
      { type: "image", src: "assets/projects/caritas/01-fil-vermell.jpg", caption: "La teoría del hilo rojo" },
      { type: "image", src: "assets/projects/caritas/02-mes-del-que-creus.jpg", caption: "Quien recibe, Cáritas y quien ofrece" },
      { type: "image", src: "assets/projects/caritas/03-mapa-lonas.jpg", caption: "Publicidad exterior · ubicaciones en Barcelona" },
      { type: "image", src: "assets/projects/caritas/04-lonas.jpg", caption: "Las lonas" },
      { type: "image", src: "assets/projects/caritas/05-landing.jpg", caption: "Landing page" },
      { type: "image", src: "assets/projects/caritas/06-polsera.jpg", caption: "Marketing directo · la pulsera" },
      { type: "image", src: "assets/projects/caritas/07-carta.jpg", caption: "La carta: El destí a les teves mans" },
      { type: "pdf", src: "assets/projects/caritas/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },

  /* ---------- 05 · IMPACTO ---------- */
  "funko": {
    area: "impacto", layout: "reveal",
    title: "Funko Pop", brand: "Funko Pop",
    kicker: "Gestión de crisis · RSC",
    summary: "Propuesta de resolución de crisis para una marca señalada por su impacto medioambiental: convertir el exceso de producto en una experiencia cultural y en comunidad. Trabajo en grupo.",
    wallFront: "Coleccionable",
    wallBack: "35 millones de figuras destruidas en 2023 por falta de espacio.",
    sections: [
      { key: "problema", label: "El problema",
        body: "En 2023 se destruyeron unos 35 millones de figuras por falta de espacio de almacenaje. En 2025 la propia marca admitió no ser sostenible, y su producto se fabrica con PVC, un plástico no degradable." },
      { key: "crisis", label: "La crisis de comunicación",
        body: "La decisión de destruir el producto se percibió como una falta de responsabilidad social corporativa. La empresa no logró comunicar un plan de sostenibilidad creíble: el foco seguía en la producción masiva, no en la calidad ni en el impacto ambiental." },
      { key: "publico", label: "Público objetivo",
        body: "Consumidores jóvenes, de 16 a 25 años, concienciados con el medioambiente y el consumo responsable, que buscan experiencias más que objetos." },
      { key: "objetivos", label: "Objetivos",
        body: "1. Transformar el exceso de producto en una experiencia cultural colectiva que conecte comunidad, sostenibilidad y cultura pop.\n\n2. Activar acciones que generen sentimiento de pertenencia y comunidad." },
      { key: "propuesta", label: "La propuesta",
        body: "Grandes ciudades de España: zonas temáticas de cultura pop con macrofiguras de personajes icónicos y espacios interactivos y fotografiables.\n\nMembresía: registro gratuito como miembro, con beneficios exclusivos, eventos privados y reconocimiento como miembro activo.\n\nOtro acceso a la experiencia: quien entrega figuras que ya no usa obtiene acceso o recompensas exclusivas. El consumidor pasa a formar parte de la solución." },
      { key: "relacion", label: "La relación usuario-marca",
        body: "Antes: el comprador acumula producto y, cuando deja de quererlo, lo tira.\nDespués: el consumidor contribuye para pertenecer a una comunidad. Deja huella física en la exposición, forma parte del universo de la marca y contribuye a un impacto positivo." },
      { key: "impacto", label: "ODS e impacto RSC",
        body: "ODS 12 (producción y consumo responsables): reutilización, economía circular y menos residuos plásticos. ODS 13 (acción por el clima): menos plástico virgen y menor huella. ODS 11 (ciudades sostenibles): espacios culturales abiertos y cultura accesible.\n\nImpacto medible: reducción de residuos, educación ambiental, participación ciudadana, transparencia y compromiso." },
      { key: "conclusion", label: "Conclusión y claim",
        body: "La marca deja de ser solo una marca de figuras para convertirse en una comunidad cultural sostenible.\n\nClaim: «Forma parte del universo.»" }
    ],
    media: [
      { type: "image", src: "assets/projects/funko/01-problema.jpg", caption: "Problema y público objetivo" },
      { type: "image", src: "assets/projects/funko/02-crisis.jpg", caption: "La crisis de comunicación" },
      { type: "image", src: "assets/projects/funko/03-propuesta.jpg", caption: "La propuesta" },
      { type: "image", src: "assets/projects/funko/04-usuario-marca.jpg", caption: "Relación usuario-marca" },
      { type: "image", src: "assets/projects/funko/05-ods.jpg", caption: "Objetivos de Desarrollo Sostenible" },
      { type: "image", src: "assets/projects/funko/06-conclusion.jpg", caption: "Conclusión y claim" },
      { type: "pdf", src: "assets/projects/funko/presentacion.pdf", caption: "Presentación completa (PDF)" }
    ]
  },

  /* ---------- 01 · DATOS, NEGOCIO Y FINANZAS ---------- */
  "stats-1": {
    area: "datos", layout: "research",
    title: "El apagón del 28 de abril", brand: "El apagón",
    kicker: "Investigación · Estadística aplicada",
    summary: "¿Cómo vivió la población española el apagón del 28 de abril de 2025, qué echó en falta y a quién recurrió para informarse?",
    sections: sections("research", {
      pregunta: "El 28 de abril de 2025 España se quedó sin electricidad. A partir de la Encuesta Flash del CIS sobre el apagón, analizo cuánto afectó a la población, si generó miedo, qué se echó más en falta y qué papel tuvo la radio como fuente de información.",
      metodologia: "Análisis de datos secundarios a partir de las tablas de resultados del CIS (abril de 2025). Los porcentajes de la muestra se extrapolan al universo real de población, con el dato poblacional del INE y el porcentaje de menores de edad publicado en mayo de 2025.",
      muestra: "Universo: 41.878.089 españoles mayores de edad. Muestra de la encuesta: 1.752 entrevistas.\n\nPara cada pregunta trabajo sobre el universo completo o sobre subuniversos (por ejemplo, las 25.964.415 personas que se informaron por la radio).",
      variables: "Grado de afectación, miedo, carencias durante el apagón, uso de la radio, tiempo de escucha, número de emisoras, emisora elegida y valoración de la información.\n\nCruzadas con sexo, edad, tamaño del municipio, nivel de estudios, ocupación y clase social.",
      tecnicas: "Distribuciones de frecuencias y tablas de contingencia. Comparación con la frecuencia esperada para detectar los perfiles sobrerrepresentados. Conversión de porcentajes a personas sobre el universo, reconstrucción de subtotales y cálculo de la desviación frente al total. Gráficos para cada pregunta.",
      resultados: "El 52,4 % se vio muy o bastante afectado. El 78 % no sintió miedo, aunque el 21,5 % sí: más de nueve millones de personas, con más incidencia en mujeres (29,1 %) y jóvenes de 25 a 34 años (31,6 %).\n\nLo que más se echó en falta fue la electricidad en casa (62,1 %) y el teléfono (55,5 %). El 62,1 % se informó por la radio. RNE lideró (21,3 % de los oyentes), seguida de la SER (16,7 %) y la COPE (14,5 %), y el 89,2 % valoró bien o muy bien la información recibida.",
      conclusiones: "El apagón tuvo un impacto amplio pero desigual, condicionado por la edad y la dependencia de determinados servicios. Aparece una jerarquía clara de necesidades básicas: electricidad y teléfono por delante de internet, el pago con tarjeta o el transporte.\n\nLa radio se consolidó como medio de referencia en una crisis: muy utilizada, con audiencias segmentadas por emisora y muy bien valorada.\n\nLimitación: es un análisis de datos secundarios. Al reconstruir los totales por variable aparecen pequeñas desviaciones respecto al total por el redondeo de los porcentajes."
    }),
    media: [
      { type: "image", src: "assets/projects/stats-1/01-tabla1.jpg", caption: "Grado de afectación y miedo durante el apagón" },
      { type: "image", src: "assets/projects/stats-1/02-emisoras.jpg", caption: "Emisoras más escuchadas y valoración de la información" },
      { type: "pdf", src: "assets/projects/stats-1/informe-apagon.pdf", caption: "Informe completo (PDF)" }
    ]
  },
  "stats-2": {
    area: "datos", layout: "research",
    title: "Audiencias de medios de comunicación", brand: "Audiencias",
    kicker: "Investigación · Estadística para comunicadores",
    summary: "¿Quién se informa a través de las redes sociales en España, con qué frecuencia y en qué plataformas?",
    sections: sections("research", {
      pregunta: "Analizar el uso de las redes sociales como medio de información en la población adulta: quién las usa para informarse, con qué frecuencia y en qué plataformas, con especial atención a los jóvenes de 18 a 24 años.",
      metodologia: "Explotación del estudio del CIS «Audiencias de Medios de Comunicación» (8 de mayo a 12 de junio de 2025). El estudio usa un muestreo estratificado por comunidad autónoma y tamaño de hábitat, con selección aleatoria de teléfonos y cuotas de sexo y edad.",
      muestra: "Universo: 41.135.932 personas mayores de edad (INE, 1 de enero de 2025: 49.097.877 habitantes, menos 7.960.945 menores).\n\n15.017 entrevistas válidas en 2.270 municipios de las 50 provincias. Nivel de confianza del 95 % y margen de error de ±0,8 %.",
      variables: "Uso de redes sociales para informarse (P19), frecuencia de uso (P20a) y redes utilizadas (P20b).\n\nCruzadas con sexo, edad, tamaño del municipio, nivel de estudios, ocupación y clase social.",
      tecnicas: "Frecuencias y tablas de contingencia, con comparación frente a la frecuencia esperada. Extrapolación al universo y a subuniversos (22.419.083 usuarios informativos de redes) y cálculo de desviaciones. Análisis específico del segmento de 18 a 24 años y síntesis en una infografía.",
      resultados: "El 54,5 % de los adultos (22,4 millones) se informa por redes sociales. El uso sube con la juventud: 87,7 % entre los 18 y 24 años y 14,5 % entre los mayores de 75. El 86,2 % de estos usuarios entra a diario.\n\nInstagram lidera (62,6 %), seguida de Facebook (47,1 %), Twitter (31,3 %) y TikTok (26,4 %). Entre los 18 y 24 años, Instagram, TikTok y Twitter concentran el uso; Facebook pierde peso.",
      conclusiones: "Las redes sociales se han consolidado como fuente habitual de información, sobre todo entre jóvenes y personas con más nivel educativo, y con un uso muy intensivo. Aun así, conviven modelos de consumo distintos: una parte relevante de la población sigue al margen y mantiene hábitos tradicionales.\n\nCada plataforma tiene un perfil propio de audiencia, un dato clave para decidir dónde y cómo comunicar.\n\nLimitación: el redondeo de los porcentajes y las respuestas «no sabe / no contesta» generan pequeñas desviaciones al reconstruir los totales."
    }),
    media: [
      { type: "image", src: "assets/projects/stats-2/02-infografia.jpg", caption: "Infografía de conclusiones" },
      { type: "image", src: "assets/projects/stats-2/01-portada.jpg", caption: "Portada del informe" },
      { type: "pdf", src: "assets/projects/stats-2/informe-audiencias.pdf", caption: "Informe completo (PDF)" }
    ]
  },
  "bofa": {
    area: "datos", layout: "simulation",
    title: "Bank of America", brand: "Bank of America",
    kicker: "Investment Banking Job Simulation",
    simulation: true,
    summary: "Simulación formativa de banca de inversión, realizada en la plataforma Forage (agosto de 2026).",
    sections: sections("simulation", {
      que: "Un programa virtual de Bank of America en Forage que reproduce tareas reales de un equipo de banca de inversión. Es una experiencia formativa con certificado de finalización, no un puesto de trabajo.",
      tareas: "Entender la compañía: evolución financiera histórica y análisis DAFO.\n\nAlternativas estratégicas disponibles para la compañía.\n\nModelización financiera.\n\nComunicar con eficacia.\n\nConstruir relaciones a largo plazo.",
      aprendizaje: "Cómo se analiza una empresa desde sus estados financieros, cómo se plantean y comparan alternativas estratégicas, y la importancia de traducir un modelo financiero en un mensaje claro para el cliente.",
      porque: "Para poner a prueba, con tareas concretas, la dirección hacia la que quiero llevar mi perfil: la banca de inversión y el análisis financiero."
    }),
    credential: "assets/projects/bofa/certificado.pdf",
    media: []
  },
  "fidelity": {
    area: "datos", layout: "simulation",
    title: "Fidelity International", brand: "Fidelity International",
    kicker: "Investment Management Job Simulation",
    simulation: true,
    summary: "Simulación formativa de gestión de inversiones, realizada en la plataforma Forage (agosto de 2026).",
    sections: sections("simulation", {
      que: "Un programa virtual de Fidelity International en Forage que reproduce tareas de un equipo de gestión de inversiones. Es una experiencia formativa con certificado de finalización, no un puesto de trabajo.",
      tareas: "Responder a las preguntas de un cliente sobre gestión de inversiones.\n\nOptimizar una cartera gestionada.\n\nValorar una acción cotizada.\n\nAnalizar un conjunto de inversiones de renta fija.\n\nCrear una cartera multiactivo optimizada.\n\nProponer ideas innovadoras basadas en el mercado.",
      aprendizaje: "Cómo se construye y se equilibra una cartera entre distintos activos, cómo se valora una acción y se analiza la renta fija, y cómo se explica todo ello a un cliente.",
      porque: "Para conocer desde dentro la gestión de inversiones, uno de los ámbitos hacia los que oriento mi formación."
    }),
    credential: "assets/projects/fidelity/certificado.pdf",
    media: []
  }
};

/* ---------------------------------------------------------------------
   PERFIL
   --------------------------------------------------------------------- */
SR.profile = {
  headline: "Publicidad para entender a las personas. Datos para comprender sus decisiones.",
  summary: "Estudiante de Publicidad y Relaciones Públicas, con una curiosidad que va más allá de la comunicación. Me interesa descubrir qué hay detrás de las marcas, cómo se comportan las personas y qué información determina las decisiones.\n\nCombino pensamiento creativo y estratégico con una creciente orientación hacia el análisis de datos, los negocios y las finanzas. Me gusta observar, cuestionar, investigar y conectar perspectivas para encontrar nuevas formas de entender las cosas.\n\nCon la mirada puesta en un entorno profesional internacional y Nueva York como horizonte.",
  licence: {
    category: "PUB · RRPP → FIN"
  },
  education: [
    { title: "Grado en Publicidad y Relaciones Públicas", place: "Universitat Abat Oliba CEU", years: "2024 – 2028" }
  ],
  interests: {
    "Creatividad y comunicación": ["Publicidad", "Conceptos creativos", "Branding", "Marketing", "Estrategia de marca", "Storytelling", "Dirección creativa", "Eventos y experiencias"],
    "Análisis y estrategia": ["Análisis de datos", "Investigación de mercados", "Comportamiento del consumidor", "Inteligencia de negocio", "Consultoría estratégica", "Finanzas", "Inversión", "Toma de decisiones"]
  },
  skills: [
    "Conceptualización creativa", "Estrategia de marca", "Investigación y análisis estadístico",
    "Storytelling", "Diseño de experiencias y eventos", "Pensamiento crítico"
  ],
  tools: {
    "Datos y análisis": ["Python", "R / RStudio", "Microsoft Excel", "Google Sheets"],
    "Ofimática y reporting": ["PowerPoint", "Google Slides", "Word", "Google Docs"],
    "Diseño y comunicación": ["Canva", "Adobe Illustrator", "Adobe Premiere Pro"]
  },
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Catalán", level: "Nativo" },
    { name: "Inglés", level: "Cambridge B2 First · nivel avanzado" }
  ],
  extra: [
    { title: "Bank of America — Investment Banking Job Simulation", note: "Simulación formativa", project: "bofa" },
    { title: "Fidelity International — Investment Management Job Simulation", note: "Simulación formativa", project: "fidelity" }
  ],
  webDev: {
    title: "Desarrollo web, programación & AI-assisted development",
    text: "El desarrollo de este portfolio comenzó como un proyecto de programación propio. Durante el proceso trabajé en la conceptualización, arquitectura inicial y construcción de una primera versión de la web utilizando Visual Studio Code, explorando herramientas y tecnologías de desarrollo con el apoyo de inteligencia artificial.\n\nTras desarrollar la base del proyecto y experimentar con distintas funcionalidades, incorporé herramientas de IA para ampliar las posibilidades técnicas, optimizar el proceso de desarrollo e implementar la experiencia interactiva final.\n\nUn proceso que combinó programación, resolución de problemas, experimentación tecnológica y dirección creativa para transformar una idea en una experiencia digital."
  }
};

/* (interno) cada proyecto conoce su propio id */
Object.keys(SR.projects).forEach(function (k) { SR.projects[k].id = k; });
