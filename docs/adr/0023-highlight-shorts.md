# 0023 — Highlight Shorts: momentos de un video largo como shorts

Fecha: 2026-12-17 · Estado: aceptada

## Contexto
El usuario quiere subir un live o un video largo y que Valeria encuentre los mejores momentos, los pase a formato short, les ponga captions y los deje listos para editar y publicar.

## Decisión
- **El video largo es un proyecto con `kind = 'source'`** (columna nueva, migración con `ALTER TABLE` si falta). Reutiliza la subida en streaming, Whisper, `context.md`, las etapas, el SSE y el reintento. `listProjects()` solo devuelve `short`, así que no aparece en Proyectos.
- **Pipeline del source**: `prepare` (transcribe una vez, sin reencuadre) → job `highlights`:
  1. Energía del audio por segundo con ffmpeg (`astats`), guardada en `energy.json` como 96 barras.
  2. Una llamada a Claude (`askOnce`, la editora con respaldo a Opus) con la transcripción sin silencios ni muletillas y los segundos con más energía como pista. Devuelve un JSON de hasta 12 momentos `{startMs, endMs, score, hook, why, caption}`.
  3. `snapClips` (puro, con tests) valida el JSON, ajusta los cortes a bordes de palabra, descarta duraciones fuera de 10–90 s y solapes, y ordena por puntaje. El resultado va a la tabla `clips`.
- **Preparar**: `POST /api/highlights/[id]/cut` → job `cut`. Por cada momento:
  - ffmpeg recorta el tramo re-codificado (corte exacto, no en keyframe).
  - El short recibe su `transcript.json` con `sliceWords` (no se vuelve a correr Whisper, ADR 0003).
  - Se crea con `kind='short'`, `parent_id` y `options.autoPlan`, y entra al pipeline normal. `autoPlan` salta la etapa Idea (el momento ya está elegido) y va directo al plan, con encuadre 9:16 por cara y el preset de captions elegido.
- En un source, la etapa `idea` muestra la búsqueda de momentos y `plan` el recorte. El reintento lo respeta.

## Consecuencias
- Probado de punta a punta con un video de 1:13: 2 momentos, 1 short recortado (30,9 s) que heredó la transcripción y llegó al plan con encuadre y gráfico.
- No se usan reacciones del chat del live (no hay fuente de datos); la pista es la energía de la voz.
- Borrar un source borra sus `clips` en cascada. Los shorts ya creados se conservan.
- La lista de videos largos todavía no tiene menú de borrar.
