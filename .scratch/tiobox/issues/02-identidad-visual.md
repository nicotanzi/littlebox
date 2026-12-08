# 02: Identidad visual TíoBox y layout responsive

Status: resolved

**What to build:** La página se ve como una gift card de experiencias de una marca propia, "TíoBox", y se usa cómoda en el celular. La Tarjeta parece una tarjeta de regalo con el wordmark, la Elección parece un catálogo con dos tarjetas idénticas, y la Revelación muestra la ficha de la experiencia. En escritorio se ve como una tarjeta centrada. Ver spec: "Visual identity", "Accessibility".

**Blocked by:** 01

- [x] Paleta cálida y neutra en género (crema/arena, salvia o terracota, mostaza); nada de celeste vs. rosa; nada copiado de ninguna marca real.
- [x] Wordmark SVG inline "TíoBox" (cajita con moño + texto) con nombre accesible.
- [x] Tarjeta con apariencia de gift card (Para/De, letra chica); Elección con dos tarjetas de estructura y estilo idénticos; Revelación con la ficha de la experiencia.
- [x] Tipografía `system-ui`; sin web fonts externas; `color-scheme: light`, un solo tema claro.
- [x] Mobile-first: ancho completo con márgenes de 16 px; en pantallas anchas columna centrada de ~480 px; catálogo apilado en mobile y lado a lado desde ~640 px; sin scroll horizontal a 375 px.
- [x] Foco visible, targets táctiles ≥ 44 px, contraste AA en todo el texto, emojis decorativos con `aria-hidden`.
- [x] Script estático en verde; ítems 1–3, 6, 7, 11 y 12 del checklist manual pasan.

## Comments

- Verificación: `node scripts/check.mjs` en verde. En el navegador integrado (servido con `python -m http.server`): a 375 px, `scrollWidth` = 375 (sin scroll horizontal), márgenes de 16 px en las tres pantallas, tarjetas del catálogo apiladas y botones de 50 px de alto; a 1280 px, columna centrada (480 px en Tarjeta/Revelación, 760 px en la Elección) con el catálogo lado a lado. Consola sin errores y solo pedidos al mismo origen.
- Contraste calculado con la fórmula WCAG para cada par texto/fondo usado (mínimo 5,07:1; botón blanco sobre terracota 5,68:1). Emojis con `aria-hidden="true"`, wordmark SVG con `role="img"` y `aria-label="TíoBox"`.
- La tipografía es la del sistema: el aspecto exacto del wordmark varía según el dispositivo; no se probó en un iPhone/Android físico.
