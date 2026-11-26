# Cambiar la dirección a marioparedesoficial.vercel.app

## Lo que haces tú en Vercel (2 minutos)
1. Entra a tu proyecto en Vercel → **Settings → General → Project Name**.
2. Cámbialo a `marioparedesoficial` y guarda.
3. Ve a **Settings → Domains**: debe aparecer `marioparedesoficial.vercel.app`. Si no aparece, presiona **Add** y escríbelo.
4. Cuando quieras dejar de usar el dominio antiguo, en esa misma pantalla elimina `caminoalinconsciente.cl` y `www.caminoalinconsciente.cl` (o déjalos redirigiendo a la nueva dirección mientras tanto, para no perder visitas).

## Lo que cambio yo en el sitio
- La dirección principal del sitio pasa a `https://marioparedesoficial.vercel.app` en: página de inicio, Gracias, Aviso Legal, Privacidad, Términos, el mapa del sitio para Google y el archivo para buscadores.
- Quito el archivo antiguo que apuntaba a caminoalinconsciente.cl.
- Termino el arreglo pendiente para que Vercel vuelva a publicar sin error (por eso aún no se veía el video ni el logo nuevo).

## Importante: tus correos
Tus correos `contacto@` y `mparedes@caminoalinconsciente.cl`, y el aviso del formulario, dependen de ese dominio. Si dejas de pagarlo, **dejarán de funcionar**. Mientras lo mantengas, no los toco: el formulario sigue guardando y avisándote igual. Si después quieres pasar los avisos a un Gmail personal, me lo dices y lo cambio.

## Detalles técnicos
- `SITE_URL` en `src/lib/site-config.ts`, canonical/og:url en las 5 rutas, `public/sitemap.xml`, `public/robots.txt`; borrar `CNAME`.
- Verificar build con el arreglo de alias `entities` en `vite.config.ts`, commit → GitHub → Vercel.
- Sin cambios en correos, `aviso-resend.ts`, textos, ni diseño.
