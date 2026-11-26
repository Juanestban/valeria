# 0004 — Remotion como motor; HyperFrames para motion graphics

- Estado: aceptado · 2026-11-26

## Decisión
- **Remotion** compone y renderiza el video final (cortes, captions, transiciones, gradación, overlays) y da el Player para la preview.
- **HyperFrames** (HeyGen, HTML → MP4, Apache 2.0) genera clips de motion graphics (títulos, lower-thirds, intros) que Remotion inserta.
- Ambos instalados globalmente (pedido del usuario) **y** fijados en `package.json`. También se instalan sus skills y plugins oficiales para Claude Code.
- Nota: Remotion es gratis para individuos; revisar su licencia si se comercializa.
