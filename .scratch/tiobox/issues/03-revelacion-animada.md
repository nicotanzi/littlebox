# 03: Revelación animada y movimiento con prefers-reduced-motion

Status: ready-for-agent

**What to build:** Cuando Lucas elige, la Revelación se vive como un momento: una cajita de regalo tiembla y se abre, aparece la línea del giro, entra en grande "¡Vas a ser tío!" con confetti y una vibración corta, y después la ficha, la línea cariñosa y "Volver a abrir" (~3 s en total). Las pantallas entran suave y la Tarjeta flota levemente. Quien tenga `prefers-reduced-motion` ve todo con un simple fundido. Ver spec: "Reveal sequence".

**Blocked by:** 02

- [ ] Secuencia en orden: cajita SVG tiembla ~1 s y se abre → línea del giro → titular + confetti + vibración → ficha, línea cariñosa y botón; ~3 s en total.
- [ ] Confetti en `<canvas>` con JS propio (sin librerías), colores de la paleta, `aria-hidden`, se detiene solo a los pocos segundos.
- [ ] Vibración corta con `navigator.vibrate` solo donde exista y sin reduced motion; sin sonido.
- [ ] Entrada suave de cada pantalla y flotado/brillo leve de la Tarjeta.
- [ ] Con `prefers-reduced-motion: reduce`: sin temblor, sin confetti, sin vibración; todo aparece con un fundido.
- [ ] "Volver a abrir" corta el confetti y resetea la secuencia; repetir el flujo no duplica confetti ni deja estado residual.
- [ ] El foco y el anuncio `aria-live` siguen funcionando con la animación.
- [ ] Checklist manual completo (1–12) y script estático en verde.
