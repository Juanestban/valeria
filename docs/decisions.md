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

### Paso 1 (hecho) — fundaciones
`git init`, `CLAUDE.md`, ADRs 0001–0011, ROADMAP, skills de diseño en el proyecto y el primer grafo de graphify.

### Paso 2 — artifact de diseño (aprobado 2026-11-26)
- Canvas: https://claude.ai/artifact/2QyD16VuThtH1rLSsoFmLT (privado). Fuentes copiadas en `docs/design/*.dc.html`.
- 8 artboards navegables: Proyectos, Nuevo video, Editor, Progreso, Exportar, Métricas, Ajustes y la demo del cambio de tema con revelado circular.
- Tokens: fondo `#0D0E10`, paneles `#15171B`/`#1C1F24`, texto `#ECEDEF`, texto secundario `#A0A6AE`, acento lima `#D4FF3F` (con texto oscuro encima), estados verde `#5EE6A0`, ámbar `#F5B84A`, azul `#6CB6FF`, rojo `#FF7A7A`. Tema claro: `#F5F5F1`/`#FFFFFF`/`#15161A`. Tipografía Geist + Geist Mono.
- La skill Taste está pensada para sitios de marketing: se aplicaron sus principios (UI real, un solo sistema, micro-interacciones sobrias, sin emojis) junto con designer-skills.

- Ajuste pedido al aprobar: los `<select>` usan `appearance: none` y un chevron propio a 14 px del borde derecho (el nativo quedaba pegado al borde). Aplicar igual en la app real.

### Paso 3 — fase 1 (sesión de trabajo continuo, 2026-11-26 hasta las 18:00)
- Monorepo y toolchain (ADR 0012): `node:sqlite`, whisper.cpp 1.7.6 + `large-v3-turbo` en `tools/whisper`, Remotion 4.0.547 y HyperFrames 0.9.100.
- Worker:
  - `prepare` (ffprobe, whisper una sola vez, silencios con ffmpeg, `context.md`) → `plan` (agente) → `revise` (chat) → `render`.
  - Prueba de humo sin LLM verificada: `pnpm --filter @valeria/worker smoke <video>` produce un `output.mp4` de 1080×1920 con captions pop.
- Agente editor:
  - Corre con el Agent SDK, `cwd` en la carpeta del proyecto, herramientas Read/Write/Edit/Glob/Grep y `canUseTool`, que solo permite escribir `edl.json`.
  - El EDL se valida con `parseEdl`; si viene roto, se restaura el anterior.
  - El uso se registra por modelo en la tabla `usage`.
- Render con `chrome-for-testing`: en esta Mac, el headless shell no dispara rAF (ADR 0013).
- Web:
  - 7 vistas según el diseño aprobado.
  - SSE para el progreso.
  - Editor con Remotion Player, chat con propuesta aplicar/descartar (`edl.prev.json` + `diffEdl`), pestañas y línea de tiempo.
  - Ajustes persistidos en SQLite (ADR 0013).
- **Hallazgo — falta decisión del usuario:** la suscripción respondió `Fable 5.2 requires usage credits`. Opciones:
  - (a) activar créditos de uso en claude.ai/settings/usage para seguir con Fable 5.2 (decisión original);
  - (b) usar `claude-opus-5-5` como editora (Ajustes → Editora creativa).

  El valor por defecto sigue siendo Fable 5.2 hasta que el usuario decida.
- Editor, Nuevo y Ajustes verificados con capturas de Chrome `--headless=new` (ADR 0013). Se ven como en el diseño aprobado.

- Fase 2 empezada:
  - Transiciones como efectos de entrada (ADR 0014). Verificado de punta a punta: pedido por chat → propuesta → aplicar → render con flash en el corte.
  - El agente recibe una guía de emoción y paleta a estilo.
  - `en.json` traducido completo. Cambiar de idioma en vivo queda pendiente: con cacheComponents, leer la cookie haría dinámico todo el layout.

- HyperFrames integrado (ADR 0015):
  - El agente escribe `gfx/<name>/index.html`; el worker lo renderiza a WebM con alpha usando `HYPERFRAMES_NO_TELEMETRY=1`.
  - Remotion lo superpone.
  - Verificado por chat: tarjeta "Harina de maíz" en el render final.
- Encuadre `reframe.x` para videos 16:9, calculado automáticamente con la cara detectada por Vision de macOS (ADR 0016). No hay dependencias nuevas; si prefieres otro detector, se cambia.

- Looks de color (film, teal-orange, vintage, bw) y viñeta, iguales en el preview y en el render.
- El guard del agente ahora también limita Glob y Grep, con tests.
- Descripción para publicar: el modelo simple (Haiku 5.5) genera `description.txt` después del render, con gancho, resumen y hashtags. Se registra en Métricas como etapa "describe".

- Arreglos de la tarde:
  - El bundle de render enlaza la carpeta del proyecto en vez de copiarla y se borra al terminar. Antes quedaban copias de GB en `~/tmp`.
  - El mensaje de créditos sale completo.
  - Métricas muestra los modelos reales.
  - Ya no hay textos fijos de "Fable 5.2" en la UI.
  - `deleteProject` en core (la prueba de humo limpia su proyecto).
  - `pnpm typecheck` cubre la web y `next build` pasa.
- Subida de video en streaming a disco: cuerpo crudo y metadatos en el header `x-valeria-meta`. Se probaron 500 MB sin que creciera la memoria.
- Medido y descartado: cachear el bundle de Remotion, porque empaquetar ya tarda ~1,2 s con la caché de webpack.

**Decisiones pendientes del usuario (al retomar):**
1. Modelo editor: activar créditos para Fable 5.2 o elegir `claude-opus-5-5` en Ajustes. Todo se verificó con Opus usando `VALERIA_EDITOR_MODEL`.
2. Borrar proyectos desde la UI: el core ya tiene `deleteProject`. Falta aprobar el diseño del botón y la confirmación.
3. Cambio de idioma en vivo: o se acepta que el layout sea dinámico (cookie dentro de Suspense) o se usa una ruta `/en`.
4. Fase 3 (mflux, rembg, Real-ESRGAN): son varios GB de modelos; confirmar antes de descargar.
5. (Resuelto en la misma sesión: el seguimiento de cara ahora es por corte.)

## 2026-11-26 (noche) — decisiones del usuario y trabajo hasta las 12 a. m.

Respuestas del usuario a los pendientes:
1. **Editora:** Opus 5.5 por defecto (ADR 0017). Fable 5.2 queda elegible en Ajustes.
2. **Borrar proyectos:** menú ⋯ en la tarjeta con diálogo de confirmación. Diseño aprobado en el artifact «Borrar proyecto» (https://claude.ai/artifact/Q4JY4g3fS8TU1E2GUucZH5).
3. **Idioma en vivo:** cookie; las URLs no cambian.
4. **Fase 3:** todavía no; no descargar modelos.

Hecho:
- Opus como default; se verificó una subida completa sin override (plan con `claude-opus-5-5`).
- Borrado: `DELETE /api/projects/[id]` responde 409 si hay un job en cola o corriendo (`isBusy`); menú ⋯ (visible al pasar el mouse, con foco o en pantallas táctiles), `<dialog>` nativo con el foco en Cancelar y un aviso «Borré …». La tarjeta usa un enlace extendido para no anidar el botón dentro del `<a>`.
- Idioma: cookie `locale` leída en `getRequestConfig`; selector ES/EN en la barra lateral y en Ajustes; el layout queda dentro de `<Suspense>` (ADR 0018). `next build` pasa.

## 2026-11-27

Pedidos del usuario:
- Zona segura centrada, editable y con menos área perdida.
- Corregir el error de keys duplicadas.
- Paso nuevo: prompt sugerido para hacer reels que enganchen.
- Consumo del sidebar en vivo.
- Preparar fondos (fase 3) y música.
- Editar con Fable 5.2.

Decisiones:
- Keys duplicadas: al reconectar el SSE, el servidor reenvía todos los logs; el hook descarta los que ya tiene.
- Sidebar: `UsageBox` (cliente) consulta `/api/usage?since=<medianoche local>` cada 4 s mientras la pestaña está visible.
- Diseño aprobado (https://claude.ai/artifact/PxP8YQu2JqtZvwGrdM769C):
  - Zona segura centrada (lados simétricos), editable arrastrando o en %, guardada por video. Captions y títulos se colocan dentro de ella.
  - Etapa «Idea» entre Contexto y Plan: Valeria propone un prompt mejorado y espera el visto bueno del usuario.
- Editora: Fable 5.2 por defecto con respaldo automático a Opus 5.5 (ADR 0019). El plan del usuario aún pide créditos para Fable (verificado hoy).
- Música: ningún modelo de Claude genera audio. En los videos con HyperFrames, la música sale de un catálogo (HeyGen, `/media-use` bgm) o de un modelo local. Claude elige el feel y el tempo y sincroniza los cortes con `hyperframes beats`. Falta elegir la fuente.

## 2026-12-17

Pedidos del usuario:
- Instalar `unslop-anything` y hacer un review del frontend. Rediseño al estilo de https://midu.live, con aprobación en un artifact.
- Highlight Shorts: sacar de un video largo los mejores momentos como shorts, con captions y edición.
- Stripe y cuentas (login y registro con SQLite, contraseñas cifradas). Precios: primer mes $1, luego $20/mes; Enterprise $100 por 12 meses.
- Mejorar la edición con Open Generative AI.

Decisiones:
- Skill instalada globalmente: `erkamyaman/unslop-anything`. Se revisó antes de usarla: solo scripts locales, sin red.
- Rediseño **aprobado** (canvas https://claude.ai/artifact/LJjnvg5iiv2tsCejmpuGgo) con acento azul y barra superior. Landing y 404 se diseñaron en el mismo canvas antes de construirse (ADR 0022).
- Highlight Shorts como proyecto `source` que reutiliza todo el pipeline (ADR 0023). Probado de punta a punta.
- Open Generative AI = interfaz sobre la API de pago de Muapi. Integrado como tomas de apoyo opcionales con la clave en `.env.local` (ADR 0024).
- Se cerraron los Next.js locales que estaban corriendo (Orion en :3000) y Valeria corre en :3000.

Pendiente del usuario (fase 6):
1. ¿Valeria se instala por cliente con su propia cuenta de Claude, o se aloja con una API key? (condiciones de Anthropic)
2. Claves de prueba de Stripe.
3. ¿Enterprise $100 es un pago único por 12 meses o se renueva solo?
4. `MUAPI_API_KEY`, para probar una toma real.

Respuestas del usuario (2026-12-17, tarde):
1. **Enterprise:** $100 en un solo pago por 12 meses, sin renovación automática.
2. **Stripe:** las variables van en `.env.example` para rellenarlas después y probar.
3. **Claude:** se cobra por licencia, como lo permite Anthropic. Cada cliente corre Valeria con su propia cuenta de Claude (el usuario lo comparó con «Avatar Hype»; no encontré información pública de ese producto).
4. **Open Generative AI:** el usuario creía que era gratis. El software es gratis (MIT), pero el video lo genera la nube de pago de Muapi; en un Mac solo genera imágenes en local.

Hecho: ADR 0025. Cuentas, proxy, Stripe sin SDK, licencias, `/access` y Ajustes. Probado en vivo menos Stripe real.
