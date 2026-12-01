# Página "Planes" con tus 3 enlaces de Hotmart

## Lo que verás
- Nueva página en `/planes` (marioparedesoficial.vercel.app/planes), con el mismo estilo oscuro (grafito, vino y oro) y tu logo arriba.
- Tres tarjetas, cada una con su nombre y su botón de compra (sin precios; se ven en Hotmart):
  1. **Transforma tu Salud** → https://pay.hotmart.com/R108748563O?bid=1796140169811
  2. **Desbloquea tu Abundancia** → https://pay.hotmart.com/A108748931C
  3. **Descubre lo que te está Deteniendo** → https://pay.hotmart.com/E107122530K?off=g2my1w8y
- Cada botón abre Hotmart en una pestaña nueva, directo, con el enlace exacto.
- Un enlace para volver al inicio.
- El botón **PLANES** de arriba en tu página principal abre `/planes` en una pestaña nueva.

## Lo que no cambia
Textos, imágenes, video, orden de secciones y los demás botones ("VER PLANES", cierre) siguen igual que hoy.

## Publicación
Como pediste esperar, trabajo en un **borrador aparte**: nada llega a GitHub ni a Vercel hasta que me digas "publica". Ahí lo paso al sitio principal.

## Verificación
Pruebo en la vista previa: el botón PLANES abre /planes, se puede volver al inicio, y cada uno de los tres botones apunta a su enlace exacto en pestaña nueva.

## Detalles técnicos
- Nueva ruta `src/routes/planes.tsx` (head con title, description, canonical `${SITE_URL}/planes`).
- Enlaces en `src/lib/site-config.ts` como `PLANES` (nombre + url), sin tocar `CHECKOUT_URL`.
- `site-header.tsx`: el botón PLANES usa `href="/planes"` (CtaButton ya pone target _blank).
- Agregar `/planes` a `public/sitemap.xml`.
- Trabajo dentro de un draft; se acepta solo cuando el usuario autoriza.
