# Cambiar la foto de "Transforma tu Salud"

Reemplazar la foto actual (personas estirando en un gimnasio) de la tarjeta "Transforma tu Salud" en la página de planes por la nueva foto subida (mano señalando radiografías y resonancias).

- Solo cambia esa foto; los otros dos planes, textos, botones y enlaces quedan igual.
- La foto se optimiza para que cargue rápido en computador y celular, con el mismo encuadre y tamaño que las otras tarjetas.
- Se revisa en la vista previa en escritorio y móvil.
- No se publica hasta que digas "publica".

## Detalles técnicos
- Convertir la imagen subida a WebP optimizado (mismo ancho que las otras), subirla con lovable-assets a un nuevo puntero `src/assets/plan-salud-radiografia.webp.asset.json`.
- Actualizar la importación en `src/lib/site-config.ts` (o donde se importe `plan-salud`) al nuevo puntero y ajustar el texto alternativo.
- Eliminar el puntero antiguo con `lovable-assets delete` si ya no se usa.
