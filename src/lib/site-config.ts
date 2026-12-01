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
  { nombre: "Transforma tu Salud", url: "https://pay.hotmart.com/R108748563O?bid=1796140169811" },
  { nombre: "Desbloquea tu Abundancia", url: "https://pay.hotmart.com/A108748931C" },
  { nombre: "Descubre lo que te está Deteniendo", url: "https://pay.hotmart.com/E107122530K?off=g2my1w8y" },
] as const;
