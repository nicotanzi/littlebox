# 02: Identidad visual TíoBox y layout responsive

Status: ready-for-agent

**What to build:** La página se ve como una gift card de experiencias de una marca propia, "TíoBox", y se usa cómoda en el celular. La Tarjeta parece una tarjeta de regalo con el wordmark, la Elección parece un catálogo con dos tarjetas idénticas, y la Revelación muestra la ficha de la experiencia. En escritorio se ve como una tarjeta centrada. Ver spec: "Visual identity", "Accessibility".

**Blocked by:** 01

- [ ] Paleta cálida y neutra en género (crema/arena, salvia o terracota, mostaza); nada de celeste vs. rosa; nada copiado de ninguna marca real.
- [ ] Wordmark SVG inline "TíoBox" (cajita con moño + texto) con nombre accesible.
- [ ] Tarjeta con apariencia de gift card (Para/De, letra chica); Elección con dos tarjetas de estructura y estilo idénticos; Revelación con la ficha de la experiencia.
- [ ] Tipografía `system-ui`; sin web fonts externas; `color-scheme: light`, un solo tema claro.
- [ ] Mobile-first: ancho completo con márgenes de 16 px; en pantallas anchas columna centrada de ~480 px; catálogo apilado en mobile y lado a lado desde ~640 px; sin scroll horizontal a 375 px.
- [ ] Foco visible, targets táctiles ≥ 44 px, contraste AA en todo el texto, emojis decorativos con `aria-hidden`.
- [ ] Script estático en verde; ítems 1–3, 6, 7, 11 y 12 del checklist manual pasan.
