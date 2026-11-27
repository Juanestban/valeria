# 0002 — Fable 5.2 como editora; EDL en JSON y render determinista

> Modelo por defecto reemplazado por Opus 5.5 en ADR 0017; el resto sigue vigente.

- Estado: aceptado · 2026-11-26

## Decisión
- `claude-fable-5-2` toma todas las decisiones creativas y **escribe** el plan de edición (EDL en JSON: cortes, captions, transiciones, overlays, gradación) y las composiciones de Remotion/HyperFrames. Ningún modelo toca píxeles: ffmpeg y Remotion ejecutan.
- Flujo: plan → preview en el navegador con Remotion Player (sin render) → iteración por chat (cambios por diff del EDL) → render final.
- Colores y emociones: texto libre + chips + paleta → Fable los traduce a LUT/gradación, colores de captions, ritmo y estilo de animación.

## Ahorro (calidad/precio)
1. Lo mecánico va sin LLM: `ffmpeg silencedetect`, Whisper, duraciones.
2. `context.md` como prefijo estable cacheado.
3. Una pasada creativa completa; las iteraciones solo modifican las partes afectadas del EDL.
4. Tareas triviales (traducir captions, resumir segmentos) con `claude-haiku-5-5`.
