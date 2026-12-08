# 01: Flujo completo navegable con copy fija y chequeos estáticos

Status: ready-for-agent

**What to build:** Lucas abre la página y la recorre de punta a punta: la Tarjeta con su copy fija, "Abrir mi regalo" lo lleva a la Elección, cualquiera de los dos "Elegir…" lo lleva a la Revelación con la línea del giro que nombra lo que eligió y el "¡Vas a ser tío!", y "Volver a abrir" lo devuelve a la Tarjeta. Recargar siempre arranca en la Tarjeta. Sin JS ve un fallback con la noticia. Estilo mínimo pero legible (la identidad visual llega en el 02). Incluye el script de chequeos estáticos sin dependencias en `scripts/`, que protege las restricciones de `CLAUDE.md` desde el primer commit. Ver la spec (`.scratch/tiobox/spec.md`): "Structure", "Head / metadata", "Fixed copy", "Behavior / state machine", "Testing Decisions → Seam 2".

**Blocked by:** None (can start immediately)

- [ ] Una sola página con las tres pantallas (Tarjeta, Elección, Revelación); solo una visible a la vez; navegación por JS sin recargar; CSS y JS en archivos propios con rutas relativas.
- [ ] Toda la copy fija de la spec, textual, en rioplatense.
- [ ] La línea del giro dice "Elegiste Sobrino" o "Elegiste Sobrina" según el botón; el resto de la Revelación es idéntico.
- [ ] "Volver a abrir" vuelve a la Tarjeta y el flujo se puede repetir sin estado residual.
- [ ] Sin estado guardado: ni storage, ni cookies, ni hash, ni pushState; recargar = Tarjeta.
- [ ] Al cambiar de pantalla el foco va al título de la nueva pantalla; la Revelación se anuncia por una región `aria-live="polite"`.
- [ ] `<head>`: `lang="es-AR"`, robots `noindex, nofollow`, viewport, título "TíoBox — Tenés un regalo", descripción neutra, favicon SVG inline (data URI), sin Open Graph image.
- [ ] Fallback `<noscript>` que muestra "¡Vas a ser tío!" y la línea cariñosa.
- [ ] Sin formularios, sin links externos, sin recursos externos.
- [ ] Script en `scripts/` (Node, solo módulos built-in), no enlazado desde la página, con los chequeos de la spec (Seam 2); corre en verde con un comando de una línea documentado en el propio script.
- [ ] Ítems 1, 2, 3, 5, 6, 7, 10 y 12 del checklist manual pasan.
