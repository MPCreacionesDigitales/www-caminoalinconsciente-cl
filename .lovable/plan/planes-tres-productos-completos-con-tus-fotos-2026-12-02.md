# Planes: tres productos completos con tus fotos

## Lo que verás en /planes
Mismo estilo de hoy (fondo oscuro, dorado, tu logo, mismas letras). Cada plan pasa a ser una sección amplia, una debajo de la otra, alternando foto a la izquierda y a la derecha en computador; en celular, foto arriba y texto abajo.

Cada plan muestra, con tus textos exactos del prompt:
1. Tu foto para ese plan
2. Nombre y subtítulo
3. Descripción
4. «¿Qué vamos a trabajar?» (5 puntos)
5. «¿Qué incluye?» (5 puntos con marca dorada)
6. Botón dorado grande: «QUIERO TRANSFORMAR MI SALUD», «QUIERO DESBLOQUEAR MI ABUNDANCIA», «QUIERO DESCUBRIR QUÉ ME ESTÁ DETENIENDO»
7. Frase final destacada

Los botones mantienen los mismos tres enlaces de Hotmart y abren en pestaña nueva. Sin precios.

Al final de la página, antes del pie, el aviso: la biodescodificación es una herramienta de acompañamiento y autoconocimiento, no un método validado para diagnosticar o tratar enfermedades, no sustituye la atención médica o psicológica, y no se prometen resultados económicos.

## Fotos
Tus 3 fotos, una por plan: la de la persona descubriendo para «Descubre lo que te está Deteniendo», la de salud para «Transforma tu Salud» y la de abundancia para «Desbloquea tu Abundancia». Optimizadas para que carguen rápido sin perder calidad. Sin imágenes IA.

## Lo que no cambia
El resto del sitio, el botón PLANES y las demás funciones quedan igual.

## Publicación
Sigue en espera de tu aviso: nada sale a GitHub ni a tu sitio hasta que escribas "publica".

## Verificación
Revisar en computador y celular: textos completos, fotos visibles, cada botón con su enlace exacto en pestaña nueva y el aviso al final.

## Detalles técnicos
- `src/lib/site-config.ts`: ampliar `PLANES` con subtitulo, descripcion (párrafos), trabajar[], incluye[], frase, boton e imagen; URLs sin cambios.
- `src/routes/planes.tsx`: secciones apiladas `grid md:grid-cols-2` alternadas; `CtaButton` variante gold; bloque de aviso legal.
- Fotos (descubrir.jpg, salud.jpg, abundancia.jpg) subidas con lovable-assets a `src/assets/plan-salud|abundancia|descubre.*.asset.json`, resueltas con el host público como la foto de Mario (Vercel).
