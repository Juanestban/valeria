# Log de decisiones (conversación)

Registro de las sesiones de diseño para retomar el contexto. Lo más reciente va al final.

## Sesión 1 — 2026-11-26 · Grilling inicial

**Petición original:** plataforma local donde Valeria (Claude Fable 5.2 con la suscripción del usuario) edita videos: subir video + prompt, cortar silencios, transiciones y animaciones (Remotion + HyperFrames), captions, colores y emociones, escenarios y objetos generativos (p. ej. platos de comida), progreso por etapas, métricas de consumo de Claude, modo oscuro animado. Archivo de contexto legible por Claude para no re-transcribir. Next.js + React + TS, SQLite.

**Entorno detectado:** Mac M4 16 GB, Node 26, pnpm, bun, ffmpeg 8.0 (ya instalado en `/opt/homebrew/bin`), graphify CLI, sin Whisper.

### Ronda 1
| # | Decisión | ADR |
|---|---|---|
| Q1 | Agent SDK con la suscripción, solo local (localhost, un usuario) | 0001 |
| Q2 | Fable es la editora: escribe el EDL y las composiciones; render determinista. Buscar la mejor calidad/precio | 0002 |
| Q3 | whisper.cpp instalado **dentro del proyecto**; `transcript.json` + `context.md` | 0003 |
| Q4 | Remotion como núcleo, HyperFrames para motion graphics; instalar ambos también globalmente | 0004 |
| Q5 | Música: fuera del núcleo, prioridad mínima, opcional, se discute al final | 0010 |
| Q6 | Generativo: buscar alternativas **gratuitas** tipo Magnific | 0008 |
| Q7 | Desarrollo por fases | ROADMAP |
| Q8 | Solo formatos verticales: YouTube Shorts, Instagram Reels, TikTok | 0007 |
| Q9 | UI en español con infraestructura i18n para inglés | 0009 |
| Q10 | Guardar la charla en memoria + este archivo | — |
| — | Todo documentado en `docs/` (ADRs, ROADMAP) | — |

### Ronda 2 (todo "sí")
| # | Decisión | ADR |
|---|---|---|
| Q11 | Fable = todo lo creativo; cero LLM en lo mecánico; `context.md` cacheado; ediciones por diff; Haiku 5.5 para lo trivial | 0002 |
| Q12 | Preview con Remotion Player → chat de iteración → render final | 0002 |
| Q13 | Generativo local: mflux (Flux Schnell/Kontext), rembg/BiRefNet, Upscayl; Gemini gratis como respaldo | 0008 |
| Q14 | Presets por plataforma: 1080×1920 30 fps, zona segura y aviso de duración; recorte de 16:9 | 0007 |
| Q15 | Worker Node aparte + cola SQLite + SSE; **todo local** | 0005 |
| Q16 | Monorepo pnpm | 0006 |
| Q17 | Whisper vía `@remotion/install-whisper-cpp` en `tools/whisper`; skills de Remotion/HyperFrames | 0003, 0004 |
| Q18 | Captions por defecto: palabra resaltada con pop | — |

### Ronda 3 (todo "sí")
| # | Decisión | ADR |
|---|---|---|
| Q19 | Skills Taste (`Leonxlnx/taste-skill`) + designer-skills (`julianoczkowski/designer-skills`) en el proyecto | 0011 |
| Q20 | Estética "estudio oscuro pro": grafito, un acento vibrante, mono para timestamps; oscuro por defecto; transición circular con la View Transitions API | 0011 |
| Q21 | 7 vistas: Proyectos, Nuevo proyecto, Editor, Progreso, Exportar, Métricas, Ajustes | 0011 |
| Q22 | Métricas: tokens in/out/caché por modelo, por proyecto y etapa, por día, ahorro por caché, duración de etapas, USD equivalente en API (referencia) | 0005 |
| Q23 | Colores y emociones: texto libre + chips de emoción + selector de paleta (opcionales) | 0002 |
| Q24 | Persona de Valeria: avatar, español, primera persona, narra, propone antes de cambios grandes | — |
| Q25 | Git solo local, Conventional Commits; commit → graphify update por tarea | — |
| Q26 | Orden: fundaciones → artifact de diseño (aprobación) → scaffold y fase 1 | ROADMAP |

**Siguiente paso:** artifact de diseño con las 7 vistas para aprobación.
