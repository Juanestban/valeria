# Roadmap de Valeria

Estado: `[ ]` pendiente · `[~]` en curso · `[x]` hecho

## Fase 0 — Fundaciones
- [x] Grilling de diseño y decisiones (`docs/decisions.md`, ADRs 0001–0011)
- [x] `git init`, `CLAUDE.md`, `docs/`, skills de diseño en el proyecto
- [x] Primer grafo de graphify
- [x] Artifact de diseño con las 7 vistas + demo de tema → **aprobado 2026-11-26** ([canvas](https://claude.ai/artifact/2QyD16VuThtH1rLSsoFmLT), fuentes en `docs/design/`)

## Fase 1 — MVP (corte de silencios + captions)
- [x] Scaffold monorepo pnpm (`apps/web`, `apps/worker`, `packages/video`, `packages/core`)
- [x] Instalar Remotion y HyperFrames (global + fijado) y whisper.cpp en `tools/whisper`
- [x] SQLite: proyectos, jobs/etapas, uso de Claude
- [x] Subida de video + prompt + preset de plataforma
- [x] Transcripción única → `transcript.json` + `context.md`
- [x] Detección de silencios (ffmpeg) → cortes en el EDL
- [x] Agente Valeria (Agent SDK) que escribe/modifica el EDL — Opus 5.5 por defecto (ADR 0017); Fable 5.2 elegible con créditos
- [x] Captions palabra resaltada con pop (+ presets)
- [x] Preview con Remotion Player + chat de iteración
- [x] Render final MP4 con zona segura por plataforma
- [x] Vista de progreso por etapas (SSE)
- [x] Vista de métricas de consumo de Claude
- [x] Modo oscuro (default) + transición circular de tema
- [x] i18n `es` (+ `en` preparado)
- [x] Borrar proyectos desde la tarjeta (menú ⋯ + confirmación; las métricas se conservan)
- [x] Cambio de idioma ES/EN en vivo (cookie, ADR 0018)

## Fase 2 — Movimiento y color
- [x] Motion graphics con HyperFrames insertados por Remotion (WebM con alpha escrito por el agente, ADR 0015)
- [x] Transiciones (efectos de entrada punch/flash/whip/fade, ADR 0014)
- [x] Emociones y paleta → gradación (looks film/teal-orange/vintage/bw + viñeta), colores de captions, ritmo, todo en el prompt del agente. LUT .cube descartada por ahora: el Player no la puede mostrar.
- [x] Reencuadre 16:9 → 9:16 con detección de cara (Vision de macOS, ADR 0016); encuadre por corte
- [x] Etapa Idea: prompt sugerido antes del plan, con visto bueno del usuario (ADR 0020)
- [x] Zona segura centrada y editable por video (ADR 0021)
- [x] Fable 5.2 por defecto con respaldo a Opus 5.5 (ADR 0019)

## Fase 3 — Generativo local (gratis)
Plan para cambiar el fondo: rembg/BiRefNet recorta a la persona por cuadro → mflux genera el escenario desde el prompt → Remotion compone persona sobre fondo. Requiere descargar modelos (varios GB): esperar el visto bueno del usuario.
- [ ] mflux (Flux Schnell / Kontext) para escenarios y objetos
- [ ] rembg / BiRefNet para recortes
- [ ] Upscayl / Real-ESRGAN para upscale
- [ ] Respaldo opcional: Gemini (capa gratuita)

## Fase 4 — Música
- [ ] Elegir la fuente (pendiente del usuario). Ningún modelo de Claude genera audio. En HyperFrames, la música sale del catálogo de HeyGen (`/media-use` bgm, requiere sesión de HeyGen) o de un modelo local.
  - A) Catálogo de HeyGen con HyperFrames: Claude busca por feel y tempo.
  - B) MusicGen local (unos 2-3 GB): Claude escribe la descripción y el modelo genera la pista.
  - C) Carpeta propia del usuario.
- [ ] Pista en el EDL (`music: { file, startMs, volume }`) como `<Audio>` de Remotion. Cortes en beat con `npx hyperframes beats` y normalización con `npx hyperframes normalize-audio`.

## Fase 5 — Rediseño y Highlight Shorts (2026-12-17)
- [x] Review con `unslop-anything` (15/24) → `.unslop-anything/visits/`
- [x] Rediseño estilo midu.live aprobado ([canvas](https://claude.ai/artifact/LJjnvg5iiv2tsCejmpuGgo)): tokens, Geist Pixel, barra superior, retículas finas (ADR 0022)
- [x] Landing pública en `/`, Proyectos en `/projects`, página 404
- [x] Highlight Shorts: subir un video largo → momentos con puntaje → shorts recortados con captions y encuadre 9:16 (ADR 0023)
- [x] Look cinematográfico + tomas de apoyo con IA vía Muapi / Open Generative AI (ADR 0024)
- [ ] Probar una toma real de Muapi (falta `MUAPI_API_KEY`)
- [ ] Borrar videos largos desde su lista

## Fase 6 — Licencias, cuentas y cobro (2026-12-17, ADR 0025)
- [x] Modelo de negocio: licencia por instalación; cada cliente usa su propia cuenta de Claude
- [x] Registro y login con SQLite: scrypt, sesiones con hash, cookie httpOnly, bloqueo por intentos, CSRF por Origin
- [x] Proxy: la app y la API exigen sesión y plan; el primer usuario es el dueño y no paga
- [x] Stripe: mensual $20 con primer mes a $1 (cupón una vez) y Enterprise $100 de pago único por 12 meses; webhook firmado e idempotente; portal de facturación
- [x] Clave de licencia y `POST /api/license/verify`
- [x] `/access` (diseño aprobado) y bloque «Cuenta y licencia» en Ajustes; `.env.example`
- [ ] Probar con claves de prueba de Stripe (`stripe listen`)
- [ ] Recuperar contraseña (necesita servicio de correo)
- [ ] Activación remota: la instalación del cliente valida su licencia contra el servidor alojado
