# LittleBox

Web estática y privada para anunciarle a **Lucas** que va a ser tío. Llega por QR, como una tarjeta de regalo de experiencias.
Lucas "elige su regalo": sobrino o sobrina. **El sexo del bebé todavía no se sabe**, así que las dos opciones terminan en la misma revelación ("¡Vas a ser tío!").

## Restricciones fijas
- Solo HTML, CSS y JS estáticos. Sin paso de build y sin dependencias en runtime (ni CDNs). Se publica tal cual en GitHub Pages desde la raíz de `main`.
- Textos en español rioplatense (voseo).
- La marca visible es "LittleBox", propia (no usar "TíoBox": spoilea la sorpresa). **Nada de Bigbox**: ni nombre, ni logo, ni colores copiados, ni textos copiados.
- Privacidad: `<meta name="robots" content="noindex, nofollow">`, sin formularios, sin analytics, sin cookies, sin nombres completos, fechas ni fotos.
- Mobile-first: se abre desde el celular al escanear un QR.
- El repo es público, así que no tiene que haber ningún dato sensible.

## Agent skills

### Issue tracker

Los issues y specs están como markdown local en `.scratch/`. Ver `docs/agents/issue-tracker.md`.

### Domain docs

Single-context. Ver `docs/agents/domain.md`.
