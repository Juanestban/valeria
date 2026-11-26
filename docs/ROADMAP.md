# Roadmap de Valeria

Estado: `[ ]` pendiente · `[~]` en curso · `[x]` hecho

## Fase 0 — Fundaciones
- [x] Grilling de diseño y decisiones (`docs/decisions.md`, ADRs 0001–0011)
- [x] `git init`, `CLAUDE.md`, `docs/`, skills de diseño en el proyecto
- [x] Primer grafo de graphify
- [~] Artifact de diseño con las 7 vistas + demo de tema → **esperando aprobación** ([canvas](https://claude.ai/artifact/2QyD16VuThtH1rLSsoFmLT), fuentes en `docs/design/`)

## Fase 1 — MVP (corte de silencios + captions)
- [ ] Scaffold monorepo pnpm (`apps/web`, `apps/worker`, `packages/video`, `packages/core`)
- [ ] Instalar Remotion y HyperFrames (global + fijado) y whisper.cpp en `tools/whisper`
- [ ] SQLite: proyectos, jobs/etapas, uso de Claude
- [ ] Subida de video + prompt + preset de plataforma
- [ ] Transcripción única → `transcript.json` + `context.md`
- [ ] Detección de silencios (ffmpeg) → cortes en el EDL
- [ ] Agente Valeria (Agent SDK, Fable 5.2) que escribe/modifica el EDL
- [ ] Captions palabra resaltada con pop (+ presets)
- [ ] Preview con Remotion Player + chat de iteración
- [ ] Render final MP4 con zona segura por plataforma
- [ ] Vista de progreso por etapas (SSE)
- [ ] Vista de métricas de consumo de Claude
- [ ] Modo oscuro (default) + transición circular de tema
- [ ] i18n `es` (+ `en` preparado)

## Fase 2 — Movimiento y color
- [ ] Motion graphics con HyperFrames insertados por Remotion
- [ ] Transiciones
- [ ] Emociones y paleta → gradación (LUT), colores de captions, ritmo
- [ ] Reencuadre 16:9 → 9:16 con seguimiento de cara

## Fase 3 — Generativo local (gratis)
- [ ] mflux (Flux Schnell / Kontext) para escenarios y objetos
- [ ] rembg / BiRefNet para recortes
- [ ] Upscayl / Real-ESRGAN para upscale
- [ ] Respaldo opcional: Gemini (capa gratuita)

## Fase 4 — Opcional
- [ ] Música generada (por discutir; no obligatoria)
