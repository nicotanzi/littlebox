# 01: Flujo completo navegable con copy fija y chequeos estáticos

Status: resolved

**What to build:** Lucas abre la página y la recorre de punta a punta: la Tarjeta con su copy fija, "Abrir mi regalo" lo lleva a la Elección, cualquiera de los dos "Elegir…" lo lleva a la Revelación con la línea del giro que nombra lo que eligió y el "¡Vas a ser tío!", y "Volver a abrir" lo devuelve a la Tarjeta. Recargar siempre arranca en la Tarjeta. Sin JS ve un fallback con la noticia. Estilo mínimo pero legible (la identidad visual llega en el 02). Incluye el script de chequeos estáticos sin dependencias en `scripts/`, que protege las restricciones de `CLAUDE.md` desde el primer commit. Ver la spec (`.scratch/tiobox/spec.md`): "Structure", "Head / metadata", "Fixed copy", "Behavior / state machine", "Testing Decisions → Seam 2".

**Blocked by:** None (can start immediately)

- [x] Una sola página con las tres pantallas (Tarjeta, Elección, Revelación); solo una visible a la vez; navegación por JS sin recargar; CSS y JS en archivos propios con rutas relativas.
- [x] Toda la copy fija de la spec, textual, en rioplatense.
- [x] La línea del giro dice "Elegiste Sobrino" o "Elegiste Sobrina" según el botón; el resto de la Revelación es idéntico.
- [x] "Volver a abrir" vuelve a la Tarjeta y el flujo se puede repetir sin estado residual.
- [x] Sin estado guardado: ni storage, ni cookies, ni hash, ni pushState; recargar = Tarjeta.
- [x] Al cambiar de pantalla el foco va al título de la nueva pantalla; la Revelación se anuncia por una región `aria-live="polite"`.
- [x] `<head>`: `lang="es-AR"`, robots `noindex, nofollow`, viewport, título "TíoBox — Tenés un regalo", descripción neutra, favicon SVG inline (data URI), sin Open Graph image.
- [x] Fallback `<noscript>` que muestra "¡Vas a ser tío!" y la línea cariñosa.
- [x] Sin formularios, sin links externos, sin recursos externos.
- [x] Script en `scripts/` (Node, solo módulos built-in), no enlazado desde la página, con los chequeos de la spec (Seam 2); corre en verde con un comando de una línea documentado en el propio script.
- [x] Ítems 1, 2, 3, 5, 6, 7, 10 y 12 del checklist manual pasan.

## Comments

- Verificación: `node scripts/check.mjs` en verde (y probado en negativo sobre una copia rota: detecta robots, título, storage, Bigbox, URLs externas y rutas no relativas). Checklist 1, 2, 3, 5, 6, 7 y 12 recorridos en el navegador integrado servido con `python -m http.server` (clics por JS y recorrido solo con teclado: Tab/Enter/Espacio, foco visible en cada título). Ítem 10 (sin JS) verificado cargando la página en un iframe `sandbox` sin `allow-scripts`: se ve solo el fallback con "¡Vas a ser tío!" y la línea cariñosa; no se probó con JS desactivado desde la configuración del navegador.
- El anuncio `aria-live` se verificó por estructura (región con `aria-live="polite"` cuyo contenido cambia después de mostrar la Revelación); no se probó con un lector de pantalla real.
