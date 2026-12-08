# 03: Revelación animada y movimiento con prefers-reduced-motion

Status: resolved

**What to build:** Cuando Lucas elige, la Revelación se vive como un momento: una cajita de regalo tiembla y se abre, aparece la línea del giro, entra en grande "¡Vas a ser tío!" con confetti y una vibración corta, y después la ficha, la línea cariñosa y "Volver a abrir" (~3 s en total). Las pantallas entran suave y la Tarjeta flota levemente. Quien tenga `prefers-reduced-motion` ve todo con un simple fundido. Ver spec: "Reveal sequence".

**Blocked by:** 02

- [x] Secuencia en orden: cajita SVG tiembla ~1 s y se abre → línea del giro → titular + confetti + vibración → ficha, línea cariñosa y botón; ~3 s en total.
- [x] Confetti en `<canvas>` con JS propio (sin librerías), colores de la paleta, `aria-hidden`, se detiene solo a los pocos segundos.
- [x] Vibración corta con `navigator.vibrate` solo donde exista y sin reduced motion; sin sonido.
- [x] Entrada suave de cada pantalla y flotado/brillo leve de la Tarjeta.
- [x] Con `prefers-reduced-motion: reduce`: sin temblor, sin confetti, sin vibración; todo aparece con un fundido.
- [x] "Volver a abrir" corta el confetti y resetea la secuencia; repetir el flujo no duplica confetti ni deja estado residual.
- [x] El foco y el anuncio `aria-live` siguen funcionando con la animación.
- [x] Checklist manual completo (1–12) y script estático en verde.

## Comments

- Verificación: `node scripts/check.mjs` en verde. En el navegador integrado (servido con `python -m http.server`, panel visible) se muestreó la secuencia: 0–1 s cajita temblando, 1 s tapa abierta, 1,3 s línea del giro (y se escribe la elección en la región `aria-live`), 1,9 s titular + confetti + `navigator.vibrate([80, 40, 120])`, 2,6 s ficha, línea cariñosa y botón (que recién ahí se vuelve tabulable). El confetti se apagó solo antes de los 7 s. "Volver a abrir" en pleno confetti lo corta, limpia las fases y los timers pendientes no reactivan nada; repetir el flujo no duplica confetti. Recorrido completo solo con teclado, foco visible y en el título de cada pantalla; sin scroll horizontal a 375 px; layout a 1280 px; consola sin errores propios y solo pedidos al mismo origen; fallback sin JS revisado en un iframe `sandbox` sin scripts.
- `prefers-reduced-motion`: la rama de JS (sin temblor, sin confetti, sin vibración, todo junto) se verificó simulando `matchMedia`. El bloque CSS `@media (prefers-reduced-motion: reduce)` (anula animaciones y deja solo fundidos) se verificó por inspección del CSS, no con emulación real de la preferencia: el navegador integrado no ofrece esa emulación.
- La vibración se verificó interceptando `navigator.vibrate`; no se probó en un teléfono real. El anuncio `aria-live` se verificó por estructura y árbol de accesibilidad, no con un lector de pantalla real.
- Si la pestaña queda en segundo plano (sin cuadros de animación), un temporizador de respaldo corta el confetti igual.
