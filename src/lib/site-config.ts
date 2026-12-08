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
    url: "https://pay.hotmart.com/R108748563O?off=5isy0i16",
    subtitulo: "Un proceso personalizado de autoconocimiento en 3 sesiones.",
    descripcion: [
      "Recibir un diagnóstico médico a menudo genera mucho estrés, un montón de preguntas, despierta distintas emociones y preocupaciones. Pero ¿alguna vez te has detenido a explorar cómo has vivido emocionalmente tu historia y qué experiencias pueden estar influyendo en tu bienestar?",
      "A través de un proceso personalizado de tres sesiones individuales, te ayudaré a explorar tu historia, experiencias y creencias relacionadas con tu salud, utilizando herramientas de biodescodificación y las 5 Leyes Biológicas como marco de exploración a tus síntomas.",
    ],
    trabajar: [
      "Indagar en tu historia previa a la aparición de los sintomas",
      "Descubriras el conflicto que explica la aparición de tus sintomas y su sentido biológico.  No vienen para hacerte daño, están para que soluciones algo.",
      "Identificación de creencias y patrones que están prolongando tus síntomas.",
      "\n",
      "Nuevas perspectivas sobre tu experiencias, libres de estrés",
    ],
    incluye: [
      "3 sesiones individuales online",
      "Acompañamiento personalizado durante 2 meses, con whatsapp directo conmigo para resolver tus dudas durante el proceso.",
      "\n",
      "\n",
      "Protocolos prácticos para desbloquear tus creencias, hábitos y un roadmap para liberarte del estrés y mejores tu salud.\n",
    ],
    frase: "TU DIAGNÓSTICO NO DEFINE TODA TU HISTORIA. COMIENZA A COMPRENDERLA DESDE UNA NUEVA PERSPECTIVA.",
    boton: "QUIERO TRANSFORMAR MI SALUD",
  },
  {
    clave: "abundancia",
    nombre: "Desbloquea tu Abundancia",
    url: "https://pay.hotmart.com/A108748931C?off=hwozpepj",
    subtitulo: "3 Sesiones para transformar tu relación con el dinero y desarrollar tu potencial.",
    descripcion: [
      "¿Trabajas, te esfuerzas y haces todo lo posible por progresar, pero sientes que económicamente no avanzas como quisieras?",
      "Nuestra relación con el dinero está condicionada por tus experiencias, creencias, aprendizajes, lealtades familiares y patrones de comportamiento que aprendiste e incorporaste a lo largo de tu vida.",
      "Mediante herramientas de biodescodificación y autoconocimiento, te ayudaré a identificar, indagar y trabajar sobre esos patrones para que puedas cuestionar tus creencias limitantes y construir una relación más consciente con el dinero.",
    ],
    trabajar: [
      "Identificación de bloqueos y conflictos relacionados con el dinero.",
      "Creencias sobre el éxito, el merecimiento y la prosperidad.",
      "Aprendizajes y patrones familiares.",
      "Miedo al fracaso, al éxito o a perder dinero.",
      "Nuevas perspectivas y comportamientos para avanzar hacia tus objetivos.",
    ],
    incluye: [
      "3 sesiones individuales 1 a 1 online.",
      "Acompañamiento personalizado durante 2 meses, con whatsapp directo conmigo para resolver tus dudas durante el proceso.",
      "Protocolos para reimprontar tus creencias limitantes y crear nuevas que potencien tu vida hacia la abundancia",
      "Roadmap personalizado según tus objetivos para que comiences a implementar tu camino a la abundancia",
      "\n",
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
