# Graph Report - valeria  (2026-12-17)

## Corpus Check
- 127 files · ~44,320 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 751 nodes · 1711 edges · 38 communities (36 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.88)
- Token cost: 65,641 input · 0 output

## Community Hubs (Navigation)
- Highlights & project APIs
- Project events & highlight view
- Editor timeline
- Web package & lint
- Face detection & worker tools
- Video package deps
- App layout & metrics
- Worker package deps
- Settings & theme
- Chat & EDL API
- Web tsconfig
- Root package
- Architecture ADRs (SDK, presets)
- Getting started guide
- Project rules (CLAUDE.md)
- Next.js agent rules & SQLite
- Base tsconfig
- Core package exports
- EDL & editor model ADR
- Remotion & HyperFrames ADRs
- Unslop review & fonts
- Muapi B-roll ADR
- Worker queue & monorepo
- Transitions & grading
- i18n & locale
- Highlight Shorts ADR
- Video tsconfig
- Design process
- Render & chat proposals
- Idea stage ADR
- Safe zone ADR
- HyperFrames alpha layers
- Worker tsconfig
- Fable fallback ADR
- Redesign ADR
- Core tsconfig
- Music deferred

## God Nodes (most connected - your core abstractions)
1. `projectDir()` - 35 edges
2. `requireProject()` - 31 edges
3. `getDb()` - 30 edges
4. `getProject()` - 26 edges
5. `next` - 25 edges
6. `next-intl` - 24 edges
7. `setStage()` - 23 edges
8. `log()` - 21 edges
9. `getSettings()` - 21 edges
10. `runEditor()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `Decisión` --references--> `makeBroll()`  [INFERRED]
  docs/adr/0024-open-generative-ai-muapi-broll.md → apps/worker/src/agent.ts
- `Decisión` --references--> `runEditor()`  [INFERRED]
  docs/adr/0019-fable-default-with-fallback.md → apps/worker/src/agent.ts
- `Decisión` --references--> `listProjects()`  [INFERRED]
  docs/adr/0023-highlight-shorts.md → packages/core/src/db.ts
- `Consecuencias` --references--> `readResult()`  [INFERRED]
  docs/adr/0024-open-generative-ai-muapi-broll.md → apps/worker/src/muapi.ts
- `Decisión` --references--> `prepare()`  [INFERRED]
  docs/adr/0020-idea-stage.md → apps/worker/src/prepare.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Flujo de encuadre por cara 16:9 → 9:16** — tools_faces_faces, docs_adr_0016_face_reframe_apple_vision_faces_json, docs_adr_0016_face_reframe_apple_vision_reframefor, docs_adr_0016_face_reframe_apple_vision_reframeat, docs_adr_0016_face_reframe_apple_vision_reframe_edl_field [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md [EXTRACTED 1.00]
- **EDL schema extensions validated by parseEdl** — docs_adr_0014_transitions_as_entry_effects_parseedl, docs_adr_0014_transitions_as_entry_effects_reframe_field, docs_adr_0015_hyperframes_overlays_graphics_field, docs_adr_0014_transitions_as_entry_effects_entry_effect_transitions, docs_adr_0014_transitions_as_entry_effects_grade_looks [INFERRED 0.85]
- **Pipeline i18n e idioma en vivo** — docs_adr_0009_i18n_adr, docs_adr_0018_locale_cookie_adr, docs_adr_0018_locale_cookie_langswitch [INFERRED 0.85]
- **Editor model selection history** — docs_adr_0017_opus_default_editor_opus_default, docs_adr_0019_fable_default_with_fallback_fable_opus_fallback, docs_getting_started_agent_sdk_subscription, claude_valeria_agent [INFERRED 0.85]
- **Unslop review to midu redesign** — _unslop_anything_visits_2026_12_17_1421_home, docs_adr_0022_midu_style_redesign_top_nav_midu_redesign, docs_adr_0022_midu_style_redesign_top_nav_route_groups, apps_web_src_app_fonts_ofl_geist_font [EXTRACTED 1.00]
- **Highlight Shorts pipeline** — docs_adr_0023_highlight_shorts_highlight_shorts, docs_adr_0023_highlight_shorts_audio_energy, docs_adr_0023_highlight_shorts_snapclips, docs_adr_0020_idea_stage_idea_stage [EXTRACTED 1.00]

## Communities (38 total, 2 thin omitted)

### Community 0 - "Highlights & project APIs"
Cohesion: 0.06
Nodes (89): CAPTIONS, POST(), GET(), POST(), readIdea(), GET(), TYPES, DELETE() (+81 more)

### Community 1 - "Project events & highlight view"
Cohesion: 0.06
Nodes (62): nextConfig, GET(), CAPTIONS, HighlightView(), STEPS, Load(), Page(), Page() (+54 more)

### Community 2 - "Editor timeline"
Cohesion: 0.06
Nodes (54): Editor(), Files, pct(), SUGGEST, Timeline(), clamp(), Edge, pct() (+46 more)

### Community 3 - "Web package & lint"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 4 - "Face detection & worker tools"
Cohesion: 0.09
Nodes (25): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+17 more)

### Community 5 - "Video package deps"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 6 - "App layout & metrics"
Cohesion: 0.12
Nodes (24): GET(), AppLayout(), Metrics(), Page(), Range, RANGES, secs(), total() (+16 more)

### Community 7 - "Worker package deps"
Cohesion: 0.08
Nodes (25): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+17 more)

### Community 8 - "Settings & theme"
Cohesion: 0.13
Nodes (17): Opt, Row(), SettingsForm(), listeners, read(), setTheme(), subscribe(), Theme (+9 more)

### Community 9 - "Chat & EDL API"
Cohesion: 0.16
Nodes (17): POST(), GET(), POST(), saveSafe(), POST(), JOB, POST(), CopyButton() (+9 more)

### Community 10 - "Web tsconfig"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 11 - "Root package"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 12 - "Architecture ADRs (SDK, presets)"
Cohesion: 0.13
Nodes (14): ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), Claude usage metrics (tokens, cache, USD equivalent), ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, ADR 0016 — Encuadre 9:16 con Vision de macOS, faces.json (centro mediano y track {atMs, x}) (+6 more)

### Community 13 - "Getting started guide"
Cohesion: 0.12
Nodes (15): 1. Requisitos (una sola vez), 2. Instalar, 3. Arrancar, 4. Configurar (Ajustes), 5. Subir un video, 6. Editar con Claude, 7. ¿Hace falta configurar algo extra para usar Claude?, 8. Si algo falla (+7 more)

### Community 14 - "Project rules (CLAUDE.md)"
Cohesion: 0.18
Nodes (9): Valeria CLAUDE.md, Valeria video editing agent, ADR 0017 Opus default editor, Decision log, Initial grilling session (ADRs 0001-0011), Pending phase 6 decisions (hosting, Stripe, Enterprise), Valeria Roadmap, Phase 4 music (+1 more)

### Community 15 - "Next.js agent rules & SQLite"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 16 - "Base tsconfig"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 17 - "Core package exports"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 18 - "EDL & editor model ADR"
Cohesion: 0.22
Nodes (10): ADR 0002 — Fable 5.2 como editora; EDL JSON y render determinista, Ahorro calidad/precio, EDL en JSON, Colores y emociones -> gradacion, captions, ritmo, Flujo plan -> preview Remotion Player -> chat (diff EDL) -> render, ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms) (+2 more)

### Community 19 - "Remotion & HyperFrames ADRs"
Cohesion: 0.27
Nodes (9): ADR 0004 remotion hyperframes, HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts (+1 more)

### Community 20 - "Unslop review & fonts"
Cohesion: 0.31
Nodes (9): Unslop review of home (15/24), Generic dark-dashboard look, Sidebar stacks above content on mobile, Search input without visible focus, SIL Open Font License (Geist), Geist / Geist Pixel font (Vercel, OFL 1.1), ADR 0022 midu-style redesign, midu.live-style redesign with top nav (+1 more)

### Community 21 - "Muapi B-roll ADR"
Cohesion: 0.25
Nodes (9): ADR 0024 Muapi B-roll, 0024 — Open Generative AI vía Muapi: tomas de apoyo cinematográficas, Cinematic look option, Consecuencias, Contexto, Decisión, Muapi AI B-roll (makeBroll, BROLL_MAX=3), Phase 3 local generative (+1 more)

### Community 22 - "Worker queue & monorepo"
Cohesion: 0.29
Nodes (8): ADR 0005 worker sqlite queue, SQLite job queue, Stage progress via SSE, Node worker (apps/worker), ADR 0006 pnpm monorepo, apps/web (Next.js UI + API), apps/worker (jobs: whisper, agent, render), pnpm monorepo layout

### Community 23 - "Transitions & grading"
Cohesion: 0.32
Nodes (6): ADR 0014 - Transiciones como efectos de entrada, Mapeo emocion/paleta -> transicion, captions y grade en el system prompt, parseEdl, Campo EDL reframe {x} -> objectPosition, toOutputMs(keep, ...), Campo EDL graphics [{atMs, name}]

### Community 24 - "i18n & locale"
Cohesion: 0.38
Nodes (7): ADR 0009 — i18n: espanol por defecto, ingles preparado, Deteccion de idioma + traduccion de captions con Haiku, next-intl mensajes (es default, en preparado), ADR 0018 — Idioma de la interfaz por cookie, Selector ES/EN (barra lateral y Ajustes) con router.refresh(), Cookie locale (es|en) leida en src/i18n/request.ts, Layout dentro de <Suspense> por cacheComponents

### Community 25 - "Highlight Shorts ADR"
Cohesion: 0.38
Nodes (6): 0023 — Highlight Shorts: momentos de un video largo como shorts, Audio energy hint (ffmpeg astats), Consecuencias, Contexto, Highlight Shorts (source projects, clips), snapClips moment validation

### Community 26 - "Video tsconfig"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 27 - "Design process"
Cohesion: 0.40
Nodes (5): ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings)

### Community 28 - "Render & chat proposals"
Cohesion: 0.40
Nodes (4): ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting

### Community 29 - "Idea stage ADR"
Cohesion: 0.33
Nodes (5): 0020 — Etapa Idea: prompt sugerido antes del plan, Consecuencias, Contexto, Idea stage (suggest job, waiting state), Six-stage progress pipeline

### Community 30 - "Safe zone ADR"
Cohesion: 0.33
Nodes (5): 0021 — Zona segura centrada y editable por video, Consecuencias, Contexto, Decisión, Centered editable safe zone (top/bottom/side)

### Community 31 - "HyperFrames alpha layers"
Cohesion: 0.60
Nodes (4): ADR 0015 - HyperFrames como capas WebM con alpha sobre Remotion, canUseTool guard (solo edl.json y gfx/<name>/index.html), gfx/<name>/index.html (composicion HyperFrames 1080x1920 transparente), HYPERFRAMES_NO_TELEMETRY=1 (todo local)

### Community 32 - "Worker tsconfig"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 33 - "Fable fallback ADR"
Cohesion: 0.50
Nodes (4): 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5, Consecuencias, Contexto, Decisión

### Community 34 - "Redesign ADR"
Cohesion: 0.50
Nodes (4): 0022 — Rediseño estilo midu.live, barra superior, landing y 404, Consecuencias, Contexto, Decisión

### Community 35 - "Core tsconfig"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

## Knowledge Gaps
- **75 isolated node(s):** `ADR-0018`, `ADR-0012`, `@types/node`, `typescript`, `ADR-0007` (+70 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 294 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runEditor()` connect `Highlights & project APIs` to `Project events & highlight view`, `Editor timeline`, `Fable fallback ADR`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `ADR-0012`, `@types/node` to the rest of the system?**
  _75 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Highlights & project APIs` be split into smaller, more focused modules?**
  _Cohesion score 0.060118788932348254 - nodes in this community are weakly interconnected._
- **Why does `Decisión` connect `Fable fallback ADR` to `Highlights & project APIs`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Project events & highlight view` be split into smaller, more focused modules?**
  _Cohesion score 0.056179775280898875 - nodes in this community are weakly interconnected._
- **Why does `0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5` connect `Fable fallback ADR` to `Project rules (CLAUDE.md)`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Editor timeline` be split into smaller, more focused modules?**
  _Cohesion score 0.06442058496853018 - nodes in this community are weakly interconnected._