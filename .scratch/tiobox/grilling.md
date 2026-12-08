# TíoBox — Grilling

Entrevista de diseño (skill `grilling`). Cada ronda pregunta toda la frontera actual del árbol de decisiones. Contestá cada pregunta con "sí" para aceptar la recomendación (➡️) o con tu alternativa.

Hechos ya verificados (no hace falta contestarlos):
- El repo está vacío salvo `CLAUDE.md`, las skills y `docs/agents/`. No hay glosario ni ADRs.
- GitHub Pages de un repo de proyecto sirve en un subpath (`/tiobox/`), así que todas las rutas internas tienen que ser relativas.
- Sin CDNs: tipografías = fuentes del sistema (o archivos de fuente propios dentro del repo).

---

## Ronda 1

❓ **Q1** - **Flujo de pantallas**: ¿El recorrido es de tres pasos?
1. **Tarjeta** (portada): parece una gift card de experiencias "TíoBox", con un "Tenés un regalo" y un botón "Abrir mi regalo".
2. **Elección**: dos opciones tipo catálogo, "Experiencia Sobrino" y "Experiencia Sobrina", con un botón para elegir cada una.
3. **Revelación**: "¡Vas a ser tío!", con animación de festejo.

Alternativas: (a) saltear la portada y arrancar directo en la elección; (b) agregar un paso intermedio de "canjear código" donde Lucas toca un código pre-cargado (más parodia, más fricción).

➡️ Sí, tres pasos: Tarjeta → Elección → Revelación. Sin paso de canje de código.

---

❓ **Q2** - **Estructura técnica de la página**: ¿Una sola `index.html` con las tres pantallas como secciones, mostrando una a la vez con JS (sin recargar), en vez de tres HTML separados?

Con una sola página la transición es instantánea y animable, y la revelación no queda en una URL que alguien pueda abrir directo. Contra: si JS falla, hay que tener un fallback.

➡️ Sí: una sola `index.html` + un `styles.css` + un `app.js`. Sin JS, se ve un mensaje simple de fallback que igual dice "¡Vas a ser tío!" (no se puede romper la sorpresa por un error técnico).

---

❓ **Q3** - **Concepto y tono de la parodia**: ¿El chiste central es tratar "ser tío" como una experiencia de catálogo, con la jerga típica de las gift cards pero escrita por nosotros? Por ejemplo: "Válido para 1 persona", "Duración: para toda la vida", "Incluye: noches sin dormir (ajenas), cumpleaños infantiles, mimos ilimitados", "No canjeable por dinero", "Sin fecha de vencimiento".

Alternativa: tono más emotivo/sobrio, con la parodia solo en la portada.

➡️ Sí: humor de catálogo de punta a punta, cálido, en rioplatense, y en la revelación el tono se vuelve un poco más emotivo (una línea cariñosa al final). Todos los textos se escriben desde cero.

---

❓ **Q4** - **Qué pasa con la elección si el sexo no se sabe**: Las dos opciones llevan a la misma revelación. ¿La revelación reconoce lo que eligió Lucas con un giro gracioso y honesto? Por ejemplo: "Elegiste Sobrino. Spoiler: todavía no sabemos si viene sobrino o sobrina… pero lo que sí es seguro es que **¡vas a ser tío!**".

Alternativas: (a) ignorar la elección y mostrar exactamente lo mismo; (b) la elección no se puede hacer: al tocar una, aparece "¿Y por qué no las dos?" y se elige solo.

➡️ Sí: la revelación menciona lo que eligió (una línea que cambia según la opción) y después muestra el mismo mensaje central "¡Vas a ser tío!" para los dos casos.

---

❓ **Q5** - **Quién firma el regalo**: CLAUDE.md prohíbe nombres completos. ¿La tarjeta dice "De: tus futuros papás" (o similar genérico), sin nombres?

Alternativas: (a) nombres de pila de los futuros padres (solo nombres de pila, sin apellido); (b) "De: tu hermano/a y [nombre de pila]"; (c) no poner remitente.

➡️ Sí: remitente genérico "De: los futuros papás" — no expone ningún dato y funciona sea quien sea el hermano/a de Lucas. "Para: Lucas" sí va (es solo un nombre de pila y ya está en CLAUDE.md).

---

❓ **Q6** - **Identidad visual de TíoBox**: ¿Paleta propia cálida y neutra en género (nada de celeste vs. rosa como código de sobrino/sobrina), por ejemplo crema/arena de fondo, un verde salvia o un terracota como color principal y un amarillo mostaza de acento; tipografía del sistema (stack `system-ui`), y un logo "TíoBox" hecho como wordmark en SVG inline (una cajita de regalo con moño + el texto)?

Alternativa: paleta lúdica y saturada (estilo cotillón).

➡️ Sí: paleta cálida neutra en género, fuentes del sistema, wordmark SVG propio. Que se vea claramente distinto de cualquier marca de gift cards existente.

---

❓ **Q7** - **Nivel de animación**: ¿Animaciones moderadas en CSS + un confetti propio en `<canvas>` en JS puro (sin librerías) en la revelación? Concretamente: entrada suave de cada pantalla, la tarjeta de la portada con un leve "flotar"/brillo, y en la revelación una cajita que se abre + confetti. Todo se desactiva o se reduce a un fundido con `prefers-reduced-motion`.

Alternativa: mínimo (solo fundidos) o máximo (efecto 3D de la tarjeta, confetti con física, etc.).

➡️ Sí: moderado, CSS + confetti en canvas vanilla, respetando `prefers-reduced-motion`.

---

❓ **Q8** - **Base de accesibilidad**: ¿Objetivo WCAG 2.1 AA en lo que aplica? Es decir: botones reales (`<button>`), foco visible, orden de foco lógico al cambiar de pantalla (el foco va al título de la nueva pantalla), anuncio de la revelación con `aria-live`, contraste AA, tamaño táctil ≥ 44px, `lang="es-AR"`, el SVG del logo con texto alternativo y el confetti marcado como decorativo (`aria-hidden`).

➡️ Sí: WCAG 2.1 AA como objetivo, con esa lista como checklist concreta.

---

❓ **Q9** - **Que nada spoilee antes de tiempo**: ¿El `<title>`, la descripción y cualquier preview del link (por ejemplo si alguien lo pega en WhatsApp) dicen solo algo neutro como "TíoBox — Tenés un regalo", sin mencionar "tío", bebé ni embarazo? Y no agregamos imagen de preview (Open Graph) para no tener que publicar una imagen.

➡️ Sí: metadatos neutros sin spoiler, sin imagen de Open Graph. La palabra "tío" sí aparece en la marca "TíoBox" (asumimos que eso es parte del chiste y no arruina la sorpresa — si te parece que sí la arruina, decilo acá).

---

❓ **Q10** - **Datos extra en la revelación**: CLAUDE.md prohíbe fechas. ¿La revelación NO incluye fecha de nacimiento, mes estimado, ni estación del año, ni semanas de embarazo?

Alternativa: algo vago tipo "Llega en 2027" o "Llega en otoño".

➡️ Sí: ningún dato temporal. Como mucho un chiste atemporal tipo "Fecha de entrega: cuando el bebé quiera".

---

❓ **Q11** - **Extras sensoriales**: ¿Sin sonido, y con una vibración corta (`navigator.vibrate`) en el celular al revelar, solo donde el navegador lo soporte y no haya `prefers-reduced-motion`?

Alternativa: sin vibración; o con sonido opcional (botón de activar).

➡️ Sí: sin sonido, vibración corta opcional donde exista.

---

❓ **Q12** - **Qué se puede hacer después de la revelación**: ¿Solo un botón discreto "Volver a abrir" que reinicia desde la portada, y nada más (sin compartir, sin links externos)?

Alternativa: agregar un botón "Compartir" (Web Share API) o un "Respondé por WhatsApp" a los papás (implicaría un link a WhatsApp, sin número en el repo).

➡️ Sí: solo "Volver a abrir". Nada de compartir ni links externos (el repo es público y la reacción de Lucas se vive en persona).

### Respuestas Ronda 1
Sí a todo (Q1–Q12). Aclaraciones: Q4 la línea según la elección, breve y graciosa. Q5 el remitente es el hermano de Lucas; queda "De: los futuros papás". Q9 "TíoBox" no arruina la sorpresa. Q10 va el chiste "Fecha de entrega: cuando el bebé quiera".

---

## Ronda 2

❓ **Q13** - **Textos de la Tarjeta (portada)**: ¿Esta copy?

> **TíoBox** (wordmark)
> *Tarjeta de regalo · Experiencia única*
> **Para:** Lucas — **De:** los futuros papás
> # Lucas, tenés un regalo 🎁
> Alguien pensó que te merecías una experiencia inolvidable. Y no, no es un fin de semana en un spa.
> [ **Abrir mi regalo** ]
> *Letra chica: válido para 1 (un) Lucas. Intransferible. No canjeable por dinero ni por un perro.*

➡️ Sí, con esa copy (ajustes menores de redacción a criterio del constructor no; la copy queda fija en la spec).

---

❓ **Q14** - **Textos de la Elección (catálogo)**: ¿Esta copy? Las dos tarjetas comparten la misma estructura para que ninguna parezca "la correcta".

> # Elegí tu experiencia
> Tenemos dos opciones en el catálogo. Elegí con el corazón.
>
> **Experiencia Sobrino** — Incluye: partidos en la plaza, preguntas imposibles a las 7 a. m., un fan número uno de por vida. · Duración: para siempre.
> [ Elegir Sobrino ]
>
> **Experiencia Sobrina** — Incluye: partidos en la plaza, preguntas imposibles a las 7 a. m., una fan número uno de por vida. · Duración: para siempre.
> [ Elegir Sobrina ]

(Los "Incluye" son casi idénticos a propósito, sin estereotipos de género, y eso además anticipa el chiste de la revelación.)

➡️ Sí, con esa copy.

---

❓ **Q15** - **Línea según la elección + revelación**: ¿Esta copy?

> Elegiste **Sobrino**. Excelente gusto. Mínimo problema: todavía no sabemos si es sobrino o sobrina. 🤷
> *(o)* Elegiste **Sobrina**. Excelente gusto. Mínimo problema: todavía no sabemos si es sobrino o sobrina. 🤷
>
> Pero hay algo que sí es seguro:
> # ¡Vas a ser tío! 🎉
> **Experiencia:** Ser Tío · **Válido para:** Lucas · **Duración:** toda la vida · **Fecha de entrega:** cuando el bebé quiera
> *Línea cariñosa final:* No hay nadie a quien nos guste más regalarle esto. Te queremos, tío.
> [ Volver a abrir ]

Q15 propone una frase de giro idéntica salvo la palabra elegida. Alternativa: dos remates distintos (más graciosos pero más copy que mantener).

➡️ Sí, con esa copy.

---

❓ **Q16** - **Secuencia de la revelación**: Al elegir, ¿pasa esto, en orden? (1) aparece una cajita de regalo (SVG) que tiembla ~1 s y se abre; (2) se muestra la línea del giro; (3) entra el "¡Vas a ser tío!" grande + confetti + vibración; (4) aparecen la ficha de la experiencia, la línea cariñosa y "Volver a abrir". Duración total ~3 s. Con `prefers-reduced-motion`: todo aparece de una con un fundido, sin temblor ni confetti.

Alternativa: revelación inmediata sin cajita intermedia.

➡️ Sí, esa secuencia de ~3 s.

---

❓ **Q17** - **Navegación y recarga**: ¿El botón "atrás" del navegador y recargar la página vuelven siempre a la Tarjeta (no se guarda estado: ni `localStorage` ni hash en la URL)? Así el link nunca abre directo en la revelación.

Alternativa: usar `history.pushState` para que "atrás" vuelva a la pantalla anterior dentro de la página.

➡️ Sí: sin estado guardado; recargar = empezar de cero. "Atrás" sale de la página (comportamiento por defecto).

---

❓ **Q18** - **Layout en escritorio y orientación**: Es mobile-first. ¿En pantallas anchas la experiencia queda en una columna centrada de ancho máximo ~480 px (como una tarjeta sobre un fondo), y en el celular ocupa todo el ancho con márgenes de 16 px? Las dos tarjetas del catálogo van apiladas en mobile y lado a lado desde ~640 px.

➡️ Sí.

---

❓ **Q19** - **Modo oscuro**: ¿La página tiene un único tema claro (la paleta crema/salvia/mostaza) y no cambia con el modo oscuro del sistema? Simplifica y una gift card es un objeto "físico" claro.

Alternativa: adaptar a `prefers-color-scheme: dark`.

➡️ Sí: solo tema claro, declarando `color-scheme: light` para que el navegador no invierta colores.

---

❓ **Q20** - **Favicon**: ¿Favicon como SVG inline en el `<head>` (data URI de la cajita de regalo), sin archivos de imagen extra?

➡️ Sí.

---

❓ **Q21** - **Emojis**: Las copys de arriba usan algunos emojis (🎁 🤷 🎉). ¿Se mantienen (renderizan con las fuentes del sistema del celular, cero costo), marcados con `aria-hidden` cuando son decorativos?

Alternativa: sin emojis, solo ilustraciones SVG propias.

➡️ Sí, emojis decorativos con `aria-hidden`.

### Respuestas Ronda 2
Sí a todo (Q13–Q21). La copy queda fija tal como se propuso. Frontera vacía: **shared understanding confirmado** por el meta-agente en nombre del dueño. Se pasa a to-spec.

---

## to-spec — Chequeo de seams

Propuesta de dónde se verifica la feature, desde el seam más alto posible y con el menor número de seams. No se agrega ningún framework de test ni dependencia.

❓ **S1** - **Seam principal: la página servida, verificada a mano con un checklist**: ¿El seam principal es la página completa tal como la ve Lucas, abierta desde un servidor local estático (por ejemplo `python -m http.server`) en el navegador con viewport de celular? La spec incluye un **checklist de verificación manual** que recorre el comportamiento externo: Tarjeta → Elección → Revelación con cada opción, línea del giro correcta según la elección, recarga vuelve a la Tarjeta, teclado solo (Tab/Enter) completa el flujo y el foco va al título de cada pantalla, `prefers-reduced-motion` activado = sin temblor/confetti, JS desactivado = fallback con "¡Vas a ser tío!", layout a 375 px y a 1280 px.

➡️ Sí: checklist manual en la página servida como seam principal (y único para el comportamiento interactivo).

---

❓ **S2** - **Seam secundario: un script de chequeos estáticos sin dependencias**: ¿Agregamos un único script Node sin dependencias (solo módulos built-in; Node ya está instalado en esta máquina) que lee los archivos publicados y falla si se rompe alguna restricción fija de `CLAUDE.md`? Chequea: existe `<meta name="robots" content="noindex, nofollow">`; `lang="es-AR"`; no hay ninguna URL externa (`http://`/`https://`) en `src`/`href`/`url()`/`import`; no hay `<form>`, ni `localStorage`/`sessionStorage`/`document.cookie`; no aparece "bigbox" (sin importar mayúsculas); el `<title>` no contiene "tío"/"bebé"/"embarazo" salvo la marca "TíoBox"; y las frases clave de la copy fija están presentes. Se corre con un comando de una línea documentado en la spec y no forma parte del sitio publicado (GitHub Pages lo sirve igual, pero no se enlaza desde la página).

Alternativa: solo el checklist manual, sin script.

➡️ Sí: un script de chequeos estáticos sin dependencias como segundo seam, para que las restricciones no se rompan en silencio.

### Respuestas seams
Sí a S1 y S2. El script va en una carpeta `scripts/` y no se enlaza desde la página. Spec escrita en `.scratch/tiobox/spec.md`.

---

## to-tickets — Quiz de desglose

Desglose propuesto en tickets tracer-bullet (cada uno se puede demostrar solo). Lo va a implementar un único constructor, en orden.

1. **Flujo completo navegable con copy fija y chequeos estáticos**
   - **Blocked by:** ninguno (arranca ya).
   - **Qué entrega:** la página abre en la Tarjeta, "Abrir mi regalo" lleva a la Elección, cada "Elegir…" lleva a la Revelación con la línea del giro correcta, "Volver a abrir" vuelve a la Tarjeta; recarga = Tarjeta; foco al título de cada pantalla; `aria-live` en la revelación; toda la copy fija; `<head>` completo (noindex, `es-AR`, título neutro, favicon SVG inline); fallback `<noscript>`. Estilo mínimo legible. Incluye el script de chequeos estáticos en `scripts/` pasando en verde.

2. **Identidad visual TíoBox y layout responsive**
   - **Blocked by:** 1.
   - **Qué entrega:** paleta cálida neutra, wordmark SVG con nombre accesible, apariencia de gift card en la Tarjeta y de catálogo en la Elección (tarjetas idénticas), ficha de la experiencia, layout mobile-first (16 px, columna centrada ~480 px en escritorio, catálogo lado a lado desde ~640 px), foco visible, targets ≥ 44 px, contraste AA, emojis `aria-hidden`, `color-scheme: light`. Ítems 1–3, 6, 7, 11, 12 del checklist manual pasan.

3. **Revelación animada y movimiento con `prefers-reduced-motion`**
   - **Blocked by:** 2.
   - **Qué entrega:** la secuencia de ~3 s (cajita SVG que tiembla y se abre → línea del giro → "¡Vas a ser tío!" + confetti en canvas propio + vibración → ficha, línea cariñosa y botón), entrada suave de pantallas y flotado de la Tarjeta; todo desactivado/reducido a fundido con `prefers-reduced-motion`; "Volver a abrir" corta el confetti y resetea la secuencia sin duplicados. Checklist manual completo (1–12) y script estático en verde.

❓ **T1** - **Granularidad**: ¿Tres tickets está bien (ni muy grueso ni muy fino) para una página estática de un solo archivo HTML/CSS/JS?

➡️ Sí, tres tickets.

---

❓ **T2** - **Bordes de bloqueo**: ¿Está bien la cadena lineal 1 → 2 → 3? El 3 depende del 2 porque el confetti y la cajita usan la paleta y los componentes visuales, y porque tocan los mismos archivos (con un solo constructor no se pierde paralelismo).

➡️ Sí, cadena lineal.

---

❓ **T3** - **Merge/split**: ¿Dejamos el script de chequeos estáticos dentro del ticket 1 (en vez de un ticket aparte), para que las restricciones estén protegidas desde el primer commit?

➡️ Sí, dentro del ticket 1. Ningún otro merge ni split.

### Respuestas quiz de desglose
Sí a T1, T2 y T3. Tickets escritos en `.scratch/tiobox/issues/` (01, 02, 03).
