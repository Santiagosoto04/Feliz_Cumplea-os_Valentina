// ╔══════════════════════════════════════════════════════════════╗
// ║  EL CUENTO — todo lo que se edita está en este archivo        ║
// ║  ✏️ = borrador o dato que debes confirmar                     ║
// ╚══════════════════════════════════════════════════════════════╝

window.STORY = {
  // ---------- Datos personales ----------
  iniciales: ["S", "V"],                    // ✏️ [INICIALES] para la constelación
  fechaConocimos: "2025-08-29",            // el día del primer mensaje (AAAA-MM-DD)
  fechaImportanteTexto: "El día que te escribí por primera vez", // lo que dice la hoja del calendario
  primerMensaje: "El primer mensaje",
  primeraVez: "Y luego, el cine: la primera vez que nos vimos en persona.", // en la línea de tiempo (sin fecha)
  notaSecreta: "Esta foto la he mirado más veces de las que me atrevería a admitir.", // ✏️ [ESCRIBE AQUÍ] (sale al tocar 3 veces una foto)

  musica: {
    archivo: "../recursos/patience.mp3",
    inicio: 1.9,                                // segundos de silencio al principio que se saltan
    respaldo: "../recursos/cancion.mp3",        // suena esta mientras no exista la de arriba
    titulo: "Patience",
    artista: "Guns N' Roses",
  },

  // ---------- Textos sueltos ----------
  carga: "Preparando algo para ti…",
  bienvenida: {
    texto: "Si llegaste hasta aquí desde la carta… gracias. Esta es nuestra historia.",
    boton: "Abrir el cuento",
  },

  // Frases de la carta (sin cambiarles palabras)
  frases: {
    conocerte: "Con toda la seguridad del mundo te puedo decir que no me arrepiento de haberte conocido y de aprender muchas cosas de ti.",
    importante: "Lo importante que siempre has sido para mí.",
    sanado: "Espero que todo lo que hayas pasado anteriormente ya haya sanado.",
    carino: "Es con todo el cariño de una persona que te aprecia demasiado y que siempre te está apoyando desde lejos.",
    doctora: "Estoy orgulloso de ti y de la gran persona, mujer y futura doctora en que te has convertido.",
    estare: "Estaré para ti toda la vida, para hablar y para cuando me necesites.",
  },

  // ---------- Capítulos (orden del libro) ----------
  // ruta → #/ruta · transicion: libro | blanco | sobre | petalos | gatito
  // fraseDespues: la frase que sale al pasar al siguiente capítulo
  capitulos: [
    { ruta: "inicio",             titulo: "Bienvenida",                    transicion: "blanco" },
    { ruta: "como-nos-conocimos", titulo: "Cómo nos conocimos",            transicion: "blanco",  fraseDespues: "conocerte" },
    { ruta: "linea-de-tiempo",    titulo: "Nuestro tiempo",                transicion: "libro" },
    { ruta: "recuerdos",          titulo: "Recuerdos",                     transicion: "petalos", fraseDespues: "importante" },
    { ruta: "pelicula",           titulo: "Nuestra película",              transicion: "gatito",  fraseDespues: "sanado" },
    { ruta: "scrapbook",          titulo: "Una Navidad de rojo",           transicion: "libro" },
    { ruta: "revelado",           titulo: "Fotos instantáneas",            transicion: "blanco" },
    { ruta: "lugares",            titulo: "Lugares que fueron nuestros",   transicion: "gatito" },
    { ruta: "nuestra-cancion",    titulo: "Nuestra canción",               transicion: "petalos", fraseDespues: "carino" },
    { ruta: "cosas",              titulo: "Cosas que me encantan de ti",   transicion: "libro" },
    { ruta: "frasco",             titulo: "Un frasco de razones",          transicion: "petalos" },
    { ruta: "la-futura-doctora",  titulo: "La futura doctora",             transicion: "blanco",  fraseDespues: "doctora" },
    { ruta: "la-carta",           titulo: "La carta",                      transicion: "sobre",   fraseDespues: "estare" },
    { ruta: "una-cosa-mas",       titulo: "Una cosa más…",                 transicion: "petalos" },
    { ruta: "final",              titulo: "Final",                         transicion: "blanco" },
  ],

  // ---------- Fotos ----------
  // src: nombre del archivo en /recursos (sin .jpg) · capitulo: ruta · tipo: cómo se presenta
  // fecha: AAAA-MM-DD (opcional) · pie: texto (✏️ los de fechas nuevas son borrador)
  fotos: [
    // Cómo nos conocimos — Ken Burns a pantalla completa
    { src: "Valentina_10", capitulo: "como-nos-conocimos", tipo: "kenburns", pie: "Un día normal que se volvió inolvidable 💫" },
    { src: "IMG-20251031-WA0076", capitulo: "como-nos-conocimos", tipo: "kenburns", fecha: "2025-10-31", pie: "Noche de Halloween, tú y yo" },
    { src: "Valentina_18", capitulo: "como-nos-conocimos", tipo: "kenburns", pie: "Momentos que hablan sin palabras 💫" },

    // Línea de tiempo — una por fecha ✏️
    { src: "IMG-20251010-WA0075", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-10-10", pie: "El principio de todo." },
    { src: "IMG-20251012-WA0048", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-10-12", pie: "Halloween se adelantó." },
    { src: "IMG-20251031-WA0057", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-10-31", pie: "Cuatro veces linda en una sola foto." },
    { src: "IMG-20251102-WA0022", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-11-02", pie: "Una de esas fotos que guardo." },
    { src: "IMG-20251124-WA0055", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-11-24", pie: "De blanco, como tu futura bata." },
    { src: "IMG-20251128-WA0082", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-11-28", pie: "Un viernes cualquiera; contigo no lo era." },
    { src: "IMG-20251209-WA0042", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-09", pie: "La sonrisa de diciembre." },
    { src: "IMG-20251217-WA0055", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-17", pie: "Esa mirada." },
    { src: "IMG-20251218-WA0031", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-18", pie: "Otra para la colección." },
    { src: "IMG-20251224-WA0068", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-24", pie: "Nochebuena de rojo." },
    { src: "IMG-20251226-WA0021", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-26", pie: "Y al otro día, a seguir brillando." },
    { src: "IMG-20251228-WA0031", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2025-12-28", pie: "Cerrando el año bonito." },
    { src: "IMG-20260103-WA0027", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-01-03", pie: "El año empezó contigo." },
    { src: "IMG-20260126-WA0054", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-01-26", pie: "Tú y tu peludito." },
    { src: "IMG-20260202-WA0035", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-02", pie: "Febrero empezó así." },
    { src: "IMG-20260209-WA0070", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-09", pie: "Un día de sol." },
    { src: "IMG-20260211-WA0061", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-11", pie: "Rizos y sonrisa." },
    { src: "IMG-20260212-WA0058", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-12", pie: "Noche de luces juntos." },
    { src: "IMG-20260214-WA0057", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-14", pie: "San Valentín, Valentina." },
    { src: "IMG-20260220-WA0061", capitulo: "linea-de-tiempo", tipo: "linea", fecha: "2026-02-20", pie: "La última de esta historia… por ahora." },

    // Recuerdos — pared de polaroids con notas a mano
    { src: "Valentina_1", capitulo: "recuerdos", tipo: "polaroid", pie: "La mujer más hermosa del mundo 💖" },
    { src: "Valentina_4", capitulo: "recuerdos", tipo: "polaroid", pie: "Una fotico simple, pero que me alegró el día 💫" },
    { src: "Valentina_6", capitulo: "recuerdos", tipo: "polaroid", pie: "Una sonrisa que nunca voy a olvidar 😊" },
    { src: "Valentina_8", capitulo: "recuerdos", tipo: "polaroid", pie: "Así te veo cuando pienso en felicidad ✨" },
    { src: "Valentina_9", capitulo: "recuerdos", tipo: "polaroid", pie: "Tu forma de ser es lo más lindo de esta foto 💓" },
    { src: "Valentina_12", capitulo: "recuerdos", tipo: "polaroid", pie: "Simplemente tú ❤️" },
    { src: "Valentina_13", capitulo: "recuerdos", tipo: "polaroid", pie: "Así cualquiera se enamora 💖" },
    { src: "Valentina_14", capitulo: "recuerdos", tipo: "polaroid", pie: "Ese brillo que solo tú tienes ✨" },
    { src: "Valentina_15", capitulo: "recuerdos", tipo: "polaroid", pie: "Esa sonrisa que me enamora 💝" },
    { src: "Valentina_17", capitulo: "recuerdos", tipo: "polaroid", pie: "Así se ve alguien que me encanta 💓" },
    { src: "Valentina_19", capitulo: "recuerdos", tipo: "polaroid", pie: "La primera vez que pude ver un ángel ✨" },
    { src: "Valentina_23", capitulo: "recuerdos", tipo: "polaroid", pie: "Cada foto tiene su magia 💫" },
    { src: "Valentina_24", capitulo: "recuerdos", tipo: "polaroid", pie: "Demasiado linda para pasar desapercibida 💕" },
    { src: "Valentina_25", capitulo: "recuerdos", tipo: "polaroid", pie: "Atenea y la mujer que se roba mi mirada 💖" },
    { src: "Valentina_29", capitulo: "recuerdos", tipo: "polaroid", pie: "La mujer que siempre está en mi pensamiento 💕" },
    { src: "Valentina_30", capitulo: "recuerdos", tipo: "polaroid", pie: "Mirarte siempre se siente bien 💫" },
    { src: "Valentina_36", capitulo: "recuerdos", tipo: "polaroid", pie: "Qué suerte la mía de conocerte 💖✨" },
    { src: "Valentina_5", capitulo: "recuerdos", tipo: "polaroid", pie: "Cuando entendí que eras especial 💕" },

    // Nuestra película — tira de película
    { src: "IMG-20251010-WA0086", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-10-10" },
    { src: "IMG-20251031-WA0075", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-10-31" },
    { src: "IMG-20251102-WA0011", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-11-02" },
    { src: "IMG-20251102-WA0012", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-11-02" },
    { src: "IMG-20251128-WA0079", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-11-28" },
    { src: "IMG-20251128-WA0084", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-11-28" },
    { src: "IMG-20251217-WA0053", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-17" },
    { src: "IMG-20251217-WA0054", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-17" },
    { src: "IMG-20251217-WA0056", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-17" },
    { src: "IMG-20251217-WA0057", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-17" },
    { src: "IMG-20251217-WA0058", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-17" },
    { src: "IMG-20251218-WA0030", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-18" },
    { src: "IMG-20251226-WA0020", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-26" },
    { src: "IMG-20251226-WA0022", capitulo: "pelicula", tipo: "pelicula", fecha: "2025-12-26" },
    { src: "IMG-20260103-WA0026", capitulo: "pelicula", tipo: "pelicula", fecha: "2026-01-03" },
    { src: "IMG-20260103-WA0025", capitulo: "pelicula", tipo: "pelicula", fecha: "2026-01-03" },
    { src: "IMG-20260103-WA0028", capitulo: "pelicula", tipo: "pelicula", fecha: "2026-01-03" },
    { src: "IMG-20260209-WA0071", capitulo: "pelicula", tipo: "pelicula", fecha: "2026-02-09" },
    { src: "IMG-20260214-WA0058", capitulo: "pelicula", tipo: "pelicula", fecha: "2026-02-14" },

    // Una Navidad de rojo — scrapbook
    { src: "IMG-20251224-WA0065", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "Valentina_34", capitulo: "scrapbook", tipo: "scrapbook", pie: "Hay algo en ti que me encanta 💓" },
    { src: "IMG-20251224-WA0066", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "Valentina_2", capitulo: "scrapbook", tipo: "scrapbook", pie: "Y muchos recuerdos más por crear juntos 💖✨" },
    { src: "IMG-20251224-WA0067", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "Valentina_33", capitulo: "scrapbook", tipo: "scrapbook", pie: "Mi reina hermosa 💕" },
    { src: "IMG-20251224-WA0069", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "Valentina_16", capitulo: "scrapbook", tipo: "scrapbook", pie: "Siempre tú, siempre especial 💕" },
    { src: "IMG-20251224-WA0071", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "Valentina_35", capitulo: "scrapbook", tipo: "scrapbook", pie: "Tienes una forma sencilla de entrar en el corazón de los demás 💝" },
    { src: "IMG-20251224-WA0072", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },
    { src: "IMG-20251224-WA0073", capitulo: "scrapbook", tipo: "scrapbook", fecha: "2025-12-24" },

    // Fotos instantáneas — se revelan de blanco a color, o se raspan
    { src: "Valentina_26", capitulo: "revelado", tipo: "revelar", pie: "Me encanta verte así 💖" },
    { src: "IMG-20260126-WA0053", capitulo: "revelado", tipo: "revelar", fecha: "2026-01-26", pie: "Dos sonrisas" },
    { src: "Valentina_27", capitulo: "revelado", tipo: "revelar", pie: "Imposible no sonreír viendo esto ✨" },
    { src: "IMG-20260126-WA0055", capitulo: "revelado", tipo: "revelar", fecha: "2026-01-26", pie: "Mi foto favorita de enero" },
    { src: "IMG-20260126-WA0056", capitulo: "revelado", tipo: "revelar", fecha: "2026-01-26", pie: "Abrazos que se notan" },
    { src: "Valentina_37", capitulo: "revelado", tipo: "raspar", pie: "Ese día comenzó nuestra historia ✨" },

    // Lugares que fueron nuestros — pines del mapa (x, y en % del mapa) ✏️ nombres de lugares
    { src: "Valentina_3",  capitulo: "lugares", tipo: "pin", lugar: "La piscina", x: 24, y: 64, pie: "Los ojos más hermosos del mundo 💖" },
    { src: "Valentina_22", capitulo: "lugares", tipo: "pin", lugar: "La piscina", pie: "Cada vez me gustas más 😊" },
    { src: "Valentina_31", capitulo: "lugares", tipo: "pin", lugar: "La piscina", pie: "Un viaje que me gustaría vivir contigo ✨" },
    { src: "Valentina_20", capitulo: "lugares", tipo: "pin", lugar: "La piscina", pie: "Aquí entendí por qué me encantas 💖" },
    { src: "Valentina_11", capitulo: "lugares", tipo: "pin", lugar: "Bajo el techo de palma", x: 70, y: 28, pie: "Tu esencia en una sola imagen 💕" },
    { src: "Valentina_21", capitulo: "lugares", tipo: "pin", lugar: "Aquel hotel", x: 62, y: 70, pie: "Tu sonrisa ilumina cualquier día 🌞" },
    { src: "Valentina_28", capitulo: "lugares", tipo: "pin", lugar: "La ciudad de noche", x: 38, y: 34, pie: "Esa mirada que se robó mi atención 💖" },
    { src: "IMG-20260212-WA0054", capitulo: "lugares", tipo: "pin", lugar: "Noche de luces", x: 80, y: 52, fecha: "2026-02-12", pie: "Luces de colores y tú" },
    { src: "IMG-20260212-WA0056", capitulo: "lugares", tipo: "pin", lugar: "Noche de luces", fecha: "2026-02-12", pie: "Una de mis favoritas contigo" },

    // Nuestra canción — la etiqueta del vinilo
    { src: "IMG-20260212-WA0057", capitulo: "nuestra-cancion", tipo: "vinilo", fecha: "2026-02-12" },

    // Final
    { src: "IMG-20260212-WA0055", capitulo: "final", tipo: "final", fecha: "2026-02-12" },

    // Una cosa más… (se repiten tres del álbum, como en la página de cumpleaños)
    { src: "Valentina_7",  capitulo: "una-cosa-mas", tipo: "polaroid", pie: "Tú y yo" },
    { src: "Valentina_10", capitulo: "una-cosa-mas", tipo: "polaroid", pie: "Mi favorita" },
    { src: "Valentina_18", capitulo: "una-cosa-mas", tipo: "polaroid", pie: "Ojalá más" },
  ],

  // ---------- Textos de capítulos ----------
  textos: {
    "como-nos-conocimos": {
      titulo: "Cómo nos conocimos",
      intro: "Dos caminos que no tenían por qué cruzarse… y se cruzaron.", // ✏️
      contador: ["Desde que te conocí han pasado", "días"],
      cine: {
        titulo: "La primera vez que nos vimos",
        texto: "No tengo una foto de ese día, pero no hace falta: fue en el cine.",
        pantalla: "Nuestra primera función",
        boleto: ["Fila: la nuestra", "Asiento: a tu lado"],
      },
    },
    "linea-de-tiempo": { titulo: "Nuestro tiempo", intro: "Baja despacito: cada foto tiene su fecha." },
    recuerdos: { titulo: "Recuerdos", intro: "Una pared entera para ti." },
    pelicula: { titulo: "Nuestra película", intro: "Si nuestra historia fuera una película, se vería así." }, // ✏️
    scrapbook: { titulo: "Una Navidad de rojo", intro: "Recortes de diciembre." },
    revelado: { titulo: "Fotos instantáneas", intro: "Toca cada foto y espera a que se revele. La última, ráspala con el dedo." },
    lugares: { titulo: "Lugares que fueron nuestros", intro: "Toca cada corazón." },
    "nuestra-cancion": { titulo: "Nuestra canción", intro: "Dale play." },
    cosas: { titulo: "Cosas que me encantan de ti", intro: "Toca cada tarjeta." },
    "la-futura-doctora": {
      titulo: "La futura doctora",
      texto: "Cada parcial, cada trasnochada y cada día de estudio te están llevando a donde siempre quisiste estar.", // ✏️
      placa: "Dra. Valentina",
    },
    final: {
      titulo: "Gracias por leer hasta aquí",               // ✏️
      texto: "Que todos tus amaneceres sean tan bonitos como tú.", // ✏️
      enlaceCumple: "Ver tu página de cumpleaños 🎂",
    },
  },

  // Cosas que me encantan de ti — las 8 de la página de cumpleaños + nuevas (✏️)
  cosas: [
    { emoji: "👀", texto: "Tus ojos, que tanto me encantan" },
    { emoji: "😊", texto: "Tu sonrisa, que ilumina cualquier día" },
    { emoji: "🌸", texto: "Lo auténtica que eres, siempre tú misma" },
    { emoji: "🍯", texto: "Esa dulzura tuya con la que tratas a todos" },
    { emoji: "😂", texto: "Cómo nos reíamos molestándonos el uno al otro" },
    { emoji: "✨", texto: "Cómo conviertes un día normal en algo especial" },
    { emoji: "💝", texto: "Tu forma sencilla de entrar en el corazón de los demás" },
    { emoji: "🌎", texto: "Que contigo el mundo se volvió más colorido" },
    { emoji: "🩺", texto: "Lo dedicada que eres con la medicina" },       // ✏️ nueva
    { emoji: "💇‍♀️", texto: "Lo bien que te queda el pelo corto" },        // ✏️ nueva
    { emoji: "🐶", texto: "Cómo quieres a tu peludito" },                  // ✏️ nueva
    { emoji: "💪", texto: "Tu fuerza para seguir, incluso en días difíciles" }, // ✏️ nueva
  ],

  // ---------- Un frasco de razones (sacúdelo o tócalo y sale una) ✏️ borradores ----------
  frasco: {
    titulo: "Un frasco de razones",
    intro: "Sacude el celular o toca el frasco. Cada papelito es una razón por la que me alegra haberte conocido.",
    razones: [
      "Porque cuando te ríes de verdad, se te cierran los ojos.",
      "Porque estudias medicina con unas ganas que contagian.",
      "Porque el pelo corto te queda increíble (sí, lo vuelvo a decir).",
      "Porque quieres a tu peludito como si fuera una persona más.",
      "Porque una noche de cine se volvió uno de mis recuerdos favoritos.",
      "Porque eres auténtica: nunca intentas ser alguien más.",
      "Porque tratas bonito a todo el mundo, aunque estés cansada.",
      "Porque contigo hasta las conversaciones tontas valían la pena.",
      "Porque te admiro más de lo que alguna vez te dije.",
      "Porque te ves preciosa de rojo.",
      "Porque te ves preciosa sin intentarlo.",
      "Porque sigues adelante incluso en los días difíciles.",
      "Porque vas a ser una doctora que cuida a la gente con el corazón.",
      "Porque me enseñaste cosas que todavía llevo conmigo.",
      "Porque cada foto tuya tiene algo que me hace sonreír.",
      "Porque eres de esas personas que hacen el mundo más amable.",
      "Porque tus ojos dicen más que mil mensajes.",
      "Porque me hiciste ver los días normales de otra forma.",
      "Porque eres fuerte y dulce al mismo tiempo.",
      "Porque escribirte aquel 29 de agosto fue de lo mejor que hice.",
      "Porque te mereces todo lo bonito que te pase.",
      "Porque, aunque esté lejos, siempre voy a estar orgulloso de ti.",
      "Porque eres tú, y con eso basta.",
    ],
    vacio: "Ya leíste todas… pero el frasco se vuelve a llenar solo. Así de muchas son.",
  },

  // ---------- Carta para abrir el día de tu grado ✏️ borrador ----------
  capsula: {
    titulo: "Una carta para después",
    sobre: "Ábrela el día que te gradúes de médica",
    // ✏️ Si sabes la fecha del grado (AAAA-MM-DD) ponla aquí y saldrá una cuenta regresiva.
    // Si la dejas en null, ella decide cuándo abrirla.
    fecha: null,
    pregunta: "¿Ya eres la Dra. Valentina?",
    noTodavia: "Todavía no",
    si: "¡Sí, ya me gradué!",
    esperar: "Entonces guárdala un poquito más. Aquí va a estar esperándote 💚",
    texto: [
      "Dra. Valentina:",
      "Si estás leyendo esto, lo lograste. Todos esos parciales, las trasnochadas, los turnos y los días en que sentiste que no podías más… valieron la pena.",
      "Quiero que sepas que, esté donde esté ese día, voy a estar celebrando por ti. Siempre supe que llegarías.",
      "Cuida a tus pacientes como cuidas a los que quieres, y no te olvides de cuidarte a ti también.",
      "Felicidades, doctora. Estoy muy orgulloso de ti.",
    ],
    firma: "Santiago",
  },

  // ---------- Tu voz (cassette en "Una cosa más…") ----------
  // Dos notas de voz: lado A y lado B. Al terminar el A, el cassette se voltea y sigue el B.
  voz: {
    texto: "Esto no lo podía escribir. Lo tenía que decir.",
    etiqueta: "Para Valentina",
    lados: [
      // original: tu nota de voz tal cual · archivo: copia para celulares que no leen .opus
      { nombre: "Lado A", original: "../recursos/mi-voz-2.opus", archivo: "../recursos/mi-voz-2.m4a" },
      { nombre: "Lado B", original: "../recursos/mi-voz-1.opus", archivo: "../recursos/mi-voz-1.m4a" },
    ],
  },

  // ---------- Frases-estrella del capítulo de la canción (mías, no la letra) ----------
  cancionEstrellas: [
    "Hay canciones que suenan a personas.",
    "Esta suena a ti.",
    "Hay cosas que valen la pena esperar.",
    "Cada estrella de aquí es un recuerdo.",
    "Desde lejos, siempre contigo.",
  ],

  // ---------- Mini juego del final ----------
  juego: {
    boton: "Un juego para ti 💎",
    titulo: "Atrapa las esmeraldas",
    instruccion: "Mueve el gatito con el dedo. Atrapa 10 esmeraldas y esquiva las nubes de lluvia.",
    meta: 10,
    premioFoto: "IMG-20260212-WA0055",
    premio: "Atrapaste 10 esmeraldas… pero la más bonita sigues siendo tú.",
  },

  // ---------- Modo noche ----------
  // Se activa solo entre las 7 p. m. y las 6 a. m.; también se puede cambiar desde el índice.
  noche: { desde: 19, hasta: 6 },

  // La carta (texto completo, sin cambios)
  carta: {
    sobre: "Para ti",
    saludo: "Hola, ¿cómo estás?",
    parrafos: [
      "Sé que hace mucho tiempo no hablamos y no estoy seguro cómo te sientas con respecto a esta carta y detalle. Espero que te encuentres muy bien y contenta con todo lo que has logrado durante todos estos años y la persona en que te has convertido. No quiero ponerte en ningún compromiso con este detalle, simplemente es de una persona que está orgullosa de ti y de todo lo que has logrado.",
      "La verdad no tengo ni idea cómo reaccionarás a este detalle; espero que te guste. Es con todo el cariño de una persona que te aprecia demasiado y que siempre te está apoyando desde lejos. Y espero que todo lo que hayas pasado anteriormente ya haya sanado, y que un poco de esa compañía que te pude dar te haya ayudado a desconectarte un poco y sentirte mejor. Y con toda la seguridad del mundo te puedo decir que no me arrepiento de haberte conocido y de aprender muchas cosas de ti.",
      "Sé que te he visto en el gym y no te he saludado. La verdad no sabía cómo hacerlo; no quería alejarme de ti ni nada por el estilo, pero tampoco quería darte una carga más en tu vida, con tus emociones y todo lo demás.",
      "Te quería decir con todo el corazón, y con todo el cariño y aprecio que te tengo, que estoy orgulloso de ti y de la gran persona, mujer y futura doctora en que te has convertido. Espero que siempre te vaya muy bien en todo lo que hagas en la vida, y tú sabes lo que siempre te he dicho: estaré para ti toda la vida, para hablar y para cuando me necesites.",
      "Y por cierto, te queda muy bien el pelo corto. Como te digo, no espero nada a cambio, simplemente quería recordarte lo importante que siempre has sido para mí y lo orgulloso que me siento por todos tus logros y la gran mujer en que te has convertido.",
    ],
    despedida: "Con cariño,",
    firma: "Santiago",
  },

  // "Una cosa más…" (mismo texto que en la página de cumpleaños)
  confesion: {
    parrafos: [
      "La verdad, no sé cómo empezar esto. Sé que hace mucho tiempo no hablamos de lo que pasó. Te soy completamente sincero: no quería dejar de hablarte, y no he tenido el valor de escribirte de nuevo sin saber lo que sientes de verdad.",
      "<span class=\"resaltado\">Te amo, eres el amor de mi vida.</span> Sé que ha pasado tiempo, pero no sé cómo dejar de pensarte; lo he intentado y me ha sido imposible.",
      "No sé si me olvidaste o si estás saliendo con alguien, pero no quería dejar pasar la oportunidad de decirte esto. Lo hago de esta forma, sin saber si sigues viendo esta página, porque no quiero interrumpir tu vida ni desordenar lo que estás cuidando en este momento.",
      "Solo quiero que sepas que te amo. No he encontrado a nadie más, y la verdad es que simplemente te quiero a ti. Si deseas escribirme, hazlo. Y si estás con alguien o no quieres nada conmigo, está bien.",
    ],
    teQuiero: "Te quiero.",
    boton: "Escríbeme 💬",
    enlace: "https://wa.me/573217337231?text=Hola%20%F0%9F%92%8C%20Acabo%20de%20ver%20la%20p%C3%A1gina%20que%20me%20hiciste%E2%80%A6",
    firma: "Con todo mi corazón,<br>Santiago 💖",
  },
};
