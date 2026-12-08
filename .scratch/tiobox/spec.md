# Spec: TíoBox — "¡Vas a ser tío!"

Status: ready-for-agent

Fuente: entrevista en `grilling.md` (rondas 1–2, Q1–Q21, y seams S1–S2), con shared understanding confirmado. Restricciones fijas en `CLAUDE.md`.

## Problem Statement

El hermano de Lucas y su pareja van a tener un bebé y quieren contárselo a Lucas de una forma graciosa y memorable, no con un mensaje de texto. Quieren algo que Lucas abra desde su celular escaneando un QR, que parezca un regalo de experiencias y que termine en la noticia. Todavía no saben si es nene o nena, así que cualquier cosa que Lucas "elija" tiene que terminar en la misma noticia sin mentirle. Además, el repo y la página son públicos: no puede haber datos personales, nada que se indexe en buscadores y nada que spoilee la sorpresa antes de abrirla.

## Solution

TíoBox: una página web estática, mobile-first, que imita (con marca, textos y estética propios) una tarjeta de regalo de experiencias. Lucas escanea el QR y ve una **Tarjeta** de regalo a su nombre "de los futuros papás". Al tocar "Abrir mi regalo" pasa a la **Elección**, un mini catálogo con dos experiencias casi idénticas: "Experiencia Sobrino" y "Experiencia Sobrina". Elija la que elija, llega a la **Revelación**: una cajita se abre, una línea graciosa reconoce lo que eligió y admite que todavía no se sabe el sexo, y aparece en grande "¡Vas a ser tío!" con confetti, una ficha de la experiencia ("Ser Tío", duración: toda la vida) y una línea cariñosa final. Un botón "Volver a abrir" reinicia todo.

## User Stories

1. As Lucas, I want to open the experience by scanning a QR with my phone, so that I don't need to install or type anything.
2. As Lucas, I want the first screen to look like a gift card addressed to me, so that I feel I'm receiving a present.
3. As Lucas, I want to see who the gift is from ("los futuros papás") without it spelling out the news, so that the surprise is kept until the end.
4. As Lucas, I want a clear "Abrir mi regalo" button, so that I know exactly what to do next.
5. As Lucas, I want to read playful fine print on the card, so that the parody makes me laugh before the reveal.
6. As Lucas, I want to choose between "Experiencia Sobrino" and "Experiencia Sobrina", so that I feel I'm picking my gift.
7. As Lucas, I want both catalog options to look equally attractive and nearly identical, so that neither looks like "the right answer" and the joke lands later.
8. As Lucas, I want the reveal to acknowledge what I chose with a short funny line, so that my choice feels heard.
9. As Lucas, I want the reveal to honestly say that it's not yet known if it's a boy or a girl, so that nobody misleads me.
10. As Lucas, I want to read "¡Vas a ser tío!" big and celebrated, so that the news is unmistakable.
11. As Lucas, I want a small opening animation (a gift box that shakes and opens) before the news, so that there's suspense.
12. As Lucas, I want confetti and a short vibration when the news appears, so that the moment feels like a celebration.
13. As Lucas, I want an "experience card" with fun details (Válido para: Lucas, Duración: toda la vida, Fecha de entrega: cuando el bebé quiera), so that the gift-card parody closes the loop.
14. As Lucas, I want an affectionate closing line from my brother and his partner, so that the moment is also emotional.
15. As Lucas, I want a "Volver a abrir" button, so that I can replay it or show it to someone next to me.
16. As Lucas, I want reloading the page to start from the gift card again, so that it never opens straight on the reveal.
17. As Lucas, I want the page to load fast and work on any modern phone browser, so that nothing technical gets in the way.
18. As Lucas, I want comfortable tap targets and readable text on a small screen, so that I can use it with one hand.
19. As Lucas, if I open the link on a computer, I want it to look like a centered card, so that it still looks good.
20. As Lucas using a screen reader, I want each screen's title to receive focus and the reveal to be announced, so that I can follow the flow without seeing it.
21. As Lucas using only a keyboard, I want to complete the whole flow with Tab and Enter and see where focus is, so that I'm never stuck.
22. As Lucas with reduced-motion enabled, I want the reveal without shaking or confetti, so that it doesn't make me uncomfortable.
23. As Lucas, if JavaScript fails or is disabled, I want to still see "¡Vas a ser tío!", so that a technical error doesn't ruin the surprise.
24. As the sender, I want the link preview and browser tab to say something neutral ("TíoBox — Tenés un regalo"), so that the news isn't spoiled if the link is pasted somewhere.
25. As the sender, I want the page to be excluded from search engines, so that it stays private.
26. As the sender, I want no full names, dates, photos, forms, analytics or cookies, so that no personal data leaks from a public repo.
27. As the sender, I want the brand to be our own "TíoBox" with original texts and look, so that it doesn't copy any real gift-card company.
28. As the sender, I want all texts in Rioplatense Spanish (voseo), so that it sounds like us.
29. As the sender, I want the site to be plain HTML/CSS/JS with no build and no CDNs, so that it publishes as-is on GitHub Pages and never breaks because of a third party.
30. As the maintainer, I want a one-line static check script that fails if any fixed restriction is broken, so that a later change can't silently violate privacy or branding rules.
31. As the maintainer, I want a manual verification checklist, so that I can confirm the interactive flow before publishing.

## Implementation Decisions

### Structure
- A single page with three **pantallas** (Tarjeta, Elección, Revelación) as sections of the same document; only one is visible at a time, switched by JS without reloading. One stylesheet and one script, both referenced with relative URLs (GitHub Pages serves under a project subpath).
- No saved state: no `localStorage`/`sessionStorage`, no cookies, no URL hash, no `history.pushState`. Reload = Tarjeta. Browser "back" leaves the page.
- No-JS fallback: a `<noscript>` block (and the screens hidden only once JS runs) that shows a simple version stating "¡Vas a ser tío!" with the closing line.
- Only one external-facing link-free page: no forms, no outbound links, no share buttons.

### Head / metadata
- `lang="es-AR"`, `<meta name="robots" content="noindex, nofollow">`, viewport meta, `color-scheme: light`.
- `<title>`: "LittleBox — Tenés un regalo". Meta description neutral (no "tío" outside the brand, no "bebé"/"embarazo"). No Open Graph image.
- Favicon: inline SVG data URI of the gift box. No image files.

### Visual identity
- Own brand "TíoBox": inline SVG wordmark (gift box with bow + text) with accessible name. Nothing copied from any real gift-card brand (name, logo, colors, texts).
- Warm, gender-neutral light palette: cream/sand background, sage green or terracotta primary, mustard accent. No blue-vs-pink coding for sobrino/sobrina. Single light theme, no dark mode.
- System font stack (`system-ui`). No web fonts from CDNs.
- Layout: mobile-first, full width with 16 px side margins on phones; on wide screens a centered column, max ~480 px, like a card on a background. Catalog cards stacked on mobile, side by side from ~640 px (the column may widen for that screen).
- Emojis 🎁 🤷 🎉 are decorative and `aria-hidden`.

### Fixed copy (verbatim)

**Tarjeta**
- Wordmark: LittleBox
- Tagline: "Tarjeta de regalo · Experiencia única"
- "Para: Lucas" — "De: Nico y Dali"
- Title: "Lucas, tenés un regalo 🎁"
- Body: "Alguien pensó que te merecías una experiencia inolvidable. Y no, no es un fin de semana en un spa."
- Button: "Abrir mi regalo"
- Fine print: "Letra chica: válido para 1 (un) Lucas. Intransferible. No canjeable por dinero ni por un perro."

**Elección**
- Title: "Elegí tu experiencia"
- Body: "Tenemos dos opciones en el catálogo. Elegí con cuidado (no reembolsable)."
- Card 1: "Experiencia Sobrino" — "Incluye: partidos de futbol, asados, preguntas que no se le puede hacer a los padres y malcriarlo (no mucho, por favor)." · "Duración: para siempre." — Button "Elegir Sobrino"
- Card 2: "Experiencia Sobrina" — "Incluye: dejarse peinar y/o maquillar, malcriarla (no mucho, por favor), si quiere jugar al fubol que no sea patadura como Luli (nah chiste)." · "Duración: para siempre." — Button "Elegir Sobrina"
- Both cards share identical structure and styling (the "Incluye" texts differ by the owner's choice).

**Revelación**
- Twist line: "Elegiste **{Sobrino|Sobrina}**. Excelente gusto. Pequeño problema: todavía no sabemos si es sobrino o sobrina. 🤷" — only the chosen word changes.
- "Pero hay algo que sí es seguro:"
- Headline: "¡Vas a ser tío! 🎉"
- Experience card: "Experiencia: Ser Tío" · "Válido para: Lucas" · "Duración: toda la vida" · "Fecha de entrega: cuando el bebé quiera"
- Closing line: "No hay nadie a quien nos guste más regalarle esto. Te queremos, tío."
- Button: "Volver a abrir"

### Behavior / state machine
```
Tarjeta --[Abrir mi regalo]--> Elección
Elección --[Elegir Sobrino | Elegir Sobrina]--> Revelación(elección)
Revelación --[Volver a abrir]--> Tarjeta (confetti stopped, reveal reset)
(any) --[reload]--> Tarjeta
```
- On every screen change, focus moves to the new screen's title (focusable with `tabindex="-1"`).

### Reveal sequence (~3 s total)
1. A gift box (SVG) appears, shakes ~1 s and opens.
2. Twist line appears.
3. "¡Vas a ser tío!" enters big + canvas confetti (own vanilla JS, `aria-hidden`, palette colors, stops on its own after a few seconds) + short `navigator.vibrate` where supported.
4. Experience card, closing line and "Volver a abrir" appear.
- The reveal content is announced via an `aria-live="polite"` region (headline + twist line), not every animation step.
- With `prefers-reduced-motion: reduce`: no shake, no confetti, no vibration; everything appears at once with a simple fade.
- Other motion (moderate): soft entrance per screen; the Tarjeta floats/glints gently. All disabled/reduced under reduced motion.

### Accessibility (target WCAG 2.1 AA)
- Real `<button>`s, visible focus style, tap targets ≥ 44 px, AA contrast for all text on the palette, logo SVG with accessible name, decorative SVG/emojis/canvas hidden from AT, logical focus order, no sound.

### Tooling
- A `scripts/` folder holds one static check script run with Node using only built-in modules. It is never linked from the page. It is not a dependency of the site.

## Testing Decisions

- Good tests here check **external behavior and fixed restrictions**, not implementation details (no assertions on class names, internal function names or animation timings).
- No test framework and no dependencies are added.

**Seam 1 — the served page (manual checklist, primary seam).** Serve the repo root with any local static server (e.g. `python -m http.server`) and open it in a browser with a phone viewport. Checklist:
1. Tarjeta shows all fixed copy; "Abrir mi regalo" leads to Elección.
2. Elección shows both cards with identical structure; each button leads to Revelación.
3. With "Elegir Sobrino" the twist line says "Elegiste Sobrino"; with "Elegir Sobrina" it says "Elegiste Sobrina"; the rest of the reveal is identical.
4. Reveal sequence plays in order (box shakes/opens → twist → headline + confetti → card, closing line, button) in ~3 s; confetti stops by itself.
5. "Volver a abrir" returns to Tarjeta; doing the flow again works (no duplicated confetti, no leftover state).
6. Reload from any screen returns to Tarjeta; the URL never changes.
7. Keyboard only (Tab/Enter/Space) completes the flow; focus is visible and moves to each screen's title.
8. Screen reader (or accessibility tree) announces the reveal headline.
9. With `prefers-reduced-motion: reduce` emulated: no shake, no confetti, content appears with a fade.
10. With JavaScript disabled: the fallback shows "¡Vas a ser tío!".
11. Layout at 375 px wide: no horizontal scroll, 16 px margins, cards stacked. At 1280 px: centered card column, catalog side by side.
12. Browser console shows no errors; network panel shows only same-origin requests.

**Seam 2 — static check script (secondary seam).** A dependency-free Node script in `scripts/`, run with a one-line command, exits non-zero with a clear message if any of these fails:
- robots meta `noindex, nofollow` present; `lang="es-AR"` present.
- No external URL (`http://`/`https://`) in `src`, `href`, CSS `url()` or JS imports of the published files.
- No `<form>`, no `localStorage`/`sessionStorage`/`document.cookie`.
- No "bigbox" anywhere in published files (case-insensitive).
- `<title>` and description contain no "tío"/"tio"/"bebé"/"embarazo", and "TíoBox" never appears in the page (the visible brand is "LittleBox").
- Key fixed copy phrases are present (e.g. "Abrir mi regalo", "Elegir Sobrino", "Elegir Sobrina", "¡Vas a ser tío!", "Volver a abrir", "cuando el bebé quiera").

**Prior art:** none — the repo has no code yet.

## Out of Scope

- Publishing to GitHub Pages, repo/Pages settings and generating the QR (handled by the meta-agent).
- Revealing or encoding the baby's sex; any dates, weeks, season or due month.
- Photos, full names, sound/music, share buttons, WhatsApp links, analytics, cookies, forms.
- Dark mode, internationalization, Open Graph image, PWA/offline.
- Test frameworks, bundlers, package managers, CDNs, web fonts.

## Further Notes

- Domain vocabulary: **Tarjeta** (gift-card cover screen), **Elección** (catalog screen), **Revelación** (reveal screen), **línea del giro** (choice-dependent twist line), **ficha de la experiencia** (the "Ser Tío" details card).
- The fixed copy is final; implementers must not rewrite it.
- Sender is Lucas's brother (and partner), signed generically as "los futuros papás".

## Changelog

- 2026-12-08: copy changes requested by the owner after the first build. Visible brand is now **LittleBox** ("TíoBox" would spoil the surprise; TíoBox stays as the project name). Sender is "Nico y Dali" (first names only). New "Incluye" texts per option, "Elegí con cuidado (no reembolsable)" and "Pequeño problema".
