/**
 * Configuración editable del sitio.
 */
export const CHECKOUT_URL = "https://pay.hotmart.com/E107122530K?off=bn5bjjlg";

export const SITE_URL = "https://marioparedesoficial.vercel.app";

export const WHATSAPP_NUMBER = "56990229732";

export const WHATSAPP_URL =
  "https://wa.me/56990229732?text=" +
  encodeURIComponent("Hola Mario, quiero agendar mi sesión de Biodescodificación.");

export const SITE = {
  name: "Sesión Online de Biodescodificación",
  price: "$40.000 CLP",
  // Pega aquí el enlace de tu video de YouTube (ej: "https://youtu.be/XXXXXXXXXXX")
  // y aparecerá automáticamente en la sección "¿Cómo es una sesión?".
  // Mientras esté vacío, esa sección no se muestra.
  youtubeEmbedUrl: "https://youtu.be/Zw4C3kYiAq0",
};

/** Enlace a la mini app "Diccionario de Enfermedades". */
export const MINI_APP_URL = "https://caminoalinconsciente.netlify.app/";

/** Extrae el ID de cualquier enlace de YouTube (watch, youtu.be, shorts, embed). */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** Planes de la página /planes, cada uno con su checkout exacto de Hotmart. */
export const PLANES = [
  {
    clave: "salud",
    nombre: "Transforma tu Salud",
    url: "https://pay.hotmart.com/R108748563O?bid=1796140169811",
    subtitulo: "Un proceso personalizado de autoconocimiento en 3 sesiones.",
    descripcion: [
      "Recibir un diagnóstico médico puede generar muchas preguntas, emociones y preocupaciones. Pero ¿alguna vez te has detenido a explorar cómo has vivido emocionalmente tu historia y qué experiencias pueden estar influyendo en tu bienestar?",
      "A través de un proceso personalizado de tres sesiones individuales, exploraremos tu historia, experiencias emocionales y creencias relacionadas con tu vivencia de salud, utilizando herramientas de biodescodificación y los conceptos de las 5 Leyes Biológicas como marco de exploración y reflexión.",
    ],
    trabajar: [
      "Exploración de tu historia personal y emocional.",
      "Acontecimientos y experiencias relevantes de tu vida.",
      "Creencias, miedos y patrones personales.",
      "Nuevas perspectivas sobre tu experiencia de salud.",
      "Un plan personal de reflexión y trabajo.",
    ],
    incluye: [
      "3 sesiones individuales online.",
      "Acompañamiento personalizado.",
      "Exploración de tu historia personal.",
      "Identificación de creencias y patrones.",
      "Guía de reflexión y trabajo personal.",
    ],
    frase: "TU DIAGNÓSTICO NO DEFINE TODA TU HISTORIA. COMIENZA A COMPRENDERLA DESDE UNA NUEVA PERSPECTIVA.",
    boton: "QUIERO TRANSFORMAR MI SALUD",
  },
  {
    clave: "abundancia",
    nombre: "Desbloquea tu Abundancia",
    url: "https://pay.hotmart.com/A108748931C",
    subtitulo: "Transforma tu relación con el dinero y desarrolla tu potencial.",
    descripcion: [
      "¿Trabajas, te esfuerzas y haces todo lo posible por progresar, pero sientes que económicamente no avanzas como quisieras?",
      "Nuestra relación con el dinero puede estar condicionada por experiencias, creencias, aprendizajes familiares y patrones de comportamiento que hemos incorporado a lo largo de nuestra vida.",
      "Mediante herramientas de biodescodificación y autoconocimiento, exploraremos esos patrones para que puedas cuestionar tus creencias limitantes y construir una relación más consciente con el dinero.",
    ],
    trabajar: [
      "Identificación de bloqueos y conflictos relacionados con el dinero.",
      "Creencias sobre el éxito, el merecimiento y la prosperidad.",
      "Aprendizajes y patrones familiares.",
      "Miedo al fracaso, al éxito o a perder dinero.",
      "Nuevas perspectivas y comportamientos para avanzar hacia tus objetivos.",
    ],
    incluye: [
      "Acompañamiento individual online.",
      "Exploración de tu historia económica y familiar.",
      "Identificación de creencias limitantes.",
      "Reconocimiento de patrones personales.",
      "Plan de acción y trabajo personal.",
    ],
    frase: "TU PASADO PUEDE EXPLICAR MUCHAS DE TUS CREENCIAS, PERO NO TIENE POR QUÉ DECIDIR TU FUTURO.",
    boton: "QUIERO DESBLOQUEAR MI ABUNDANCIA",
  },
  {
    clave: "descubrir",
    nombre: "Descubre lo que te está Deteniendo",
    url: "https://pay.hotmart.com/E107122530K?off=g2my1w8y",
    subtitulo: "Una sesión para comprender lo que sucede en tu vida y descubrir por dónde comenzar.",
    descripcion: [
      "¿Sientes que algo no está bien, pero no logras identificar exactamente qué es?",
      "Quizás repites situaciones, experimentas frustración, tienes dificultades en tus relaciones, en el dinero o simplemente sientes que podrías estar viviendo de una manera diferente.",
      "Esta sesión individual es un espacio de exploración personal en el que trabajaremos juntos para identificar las áreas de tu vida que hoy necesitan atención.",
    ],
    trabajar: [
      "Exploración de tu situación actual.",
      "Identificación de experiencias relacionadas con tu malestar.",
      "Creencias limitantes y patrones personales.",
      "Posibles aprendizajes familiares.",
      "Orientación para descubrir por dónde comenzar tu transformación.",
    ],
    incluye: [
      "1 sesión individual online.",
      "Exploración de tu situación personal.",
      "Identificación de posibles patrones y creencias.",
      "Nuevas perspectivas sobre tu situación actual.",
      "Orientación para definir tus próximos pasos.",
    ],
    frase: "NO NECESITAS SABER EXACTAMENTE QUÉ TE ESTÁ PASANDO PARA DAR EL PRIMER PASO.",
    boton: "QUIERO DESCUBRIR QUÉ ME ESTÁ DETENIENDO",
  },
] as const;
