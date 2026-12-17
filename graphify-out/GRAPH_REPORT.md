# Graph Report - valeria  (2026-12-17)

## Corpus Check
- 144 files · ~50,342 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 864 nodes · 1997 edges · 45 communities (43 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.87)
- Token cost: 75,363 input · 0 output

## Community Hubs (Navigation)
- DB, agent & storage
- EDL, editor & render
- Core auth & Stripe
- Highlights & graphics worker
- Licensing & project docs
- Web package deps
- Project loading & pages
- Video package deps
- Worker package deps
- Web tsconfig
- Nav, landing & i18n UI
- Projects list
- Root package
- Progress & live events
- Settings & theme
- Editor model ADRs
- Metrics & usage
- Export & formatting
- Toolchain & SQLite ADR
- Account settings
- Project rules & design
- Worker queue & monorepo ADRs
- Transitions & HyperFrames ADRs
- Base tsconfig
- Getting started guide
- Core package exports
- Remotion & generative ADRs
- New video form
- Face reframing
- i18n ADRs
- Agent SDK & presets ADRs
- Root layout
- Render & chat ADR
- Video tsconfig
- Locale config
- Fable fallback ADR
- Safe zone ADR
- Redesign ADR
- Muapi B-roll ADR
- Licenses ADR
- Worker tsconfig
- Idea stage ADR
- Core tsconfig
- Music deferred

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 42 edges
2. `projectDir()` - 34 edges
3. `requireProject()` - 31 edges
4. `next` - 31 edges
5. `next-intl` - 27 edges
6. `getProject()` - 26 edges
7. `setStage()` - 23 edges
8. `runEditor()` - 21 edges
9. `log()` - 21 edges
10. `getSettings()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Decisión` --references--> `makeBroll()`  [INFERRED]
  docs/adr/0024-open-generative-ai-muapi-broll.md → apps/worker/src/agent.ts
- `Decisión` --references--> `runEditor()`  [INFERRED]
  docs/adr/0019-fable-default-with-fallback.md → apps/worker/src/agent.ts
- `Decisión` --references--> `prepare()`  [INFERRED]
  docs/adr/0023-highlight-shorts.md → apps/worker/src/prepare.ts
- `Decisión` --references--> `askOnce()`  [INFERRED]
  docs/adr/0023-highlight-shorts.md → apps/worker/src/suggest.ts
- `Consecuencias` --references--> `readResult()`  [INFERRED]
  docs/adr/0024-open-generative-ai-muapi-broll.md → apps/worker/src/muapi.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Flujo de encuadre por cara 16:9 → 9:16** — tools_faces_faces, docs_adr_0016_face_reframe_apple_vision_faces_json, docs_adr_0016_face_reframe_apple_vision_reframefor, docs_adr_0016_face_reframe_apple_vision_reframeat, docs_adr_0016_face_reframe_apple_vision_reframe_edl_field [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md [EXTRACTED 1.00]
- **Cambio de modelo editor Fable -> Opus** — docs_adr_0002_fable_editor_edl_adr, docs_adr_0017_opus_default_editor_fable_credits_blocker, docs_adr_0017_opus_default_editor_adr, readme_editor_model_env [INFERRED 0.85]
- **EDL schema extensions validated by parseEdl** — docs_adr_0014_transitions_as_entry_effects_parseedl, docs_adr_0014_transitions_as_entry_effects_reframe_field, docs_adr_0015_hyperframes_overlays_graphics_field, docs_adr_0014_transitions_as_entry_effects_entry_effect_transitions, docs_adr_0014_transitions_as_entry_effects_grade_looks [INFERRED 0.85]
- **Pipeline i18n e idioma en vivo** — claude_rule_i18n, docs_adr_0009_i18n_adr, docs_adr_0018_locale_cookie_adr, docs_adr_0018_locale_cookie_langswitch [INFERRED 0.85]
- **License, accounts and Stripe billing flow** — docs_adr_0025_license_accounts_stripe_sqlite_accounts, docs_adr_0025_license_accounts_stripe_proxy_ts, docs_adr_0025_license_accounts_stripe_stripe_webhook, docs_adr_0025_license_accounts_stripe_license_key, docs_adr_0025_license_accounts_stripe_access_page [EXTRACTED 1.00]
- **Roadmap phases 0-6** — docs_roadmap_phase_0_foundations, docs_roadmap_phase_1_mvp, docs_roadmap_phase_2_motion_color, docs_roadmap_phase_3_local_generative, docs_roadmap_phase_4_music, docs_roadmap_phase_5_redesign_highlights, docs_roadmap_phase_6_licenses_billing [EXTRACTED 1.00]
- **Editor model selection (Fable default, Opus fallback, settings override)** — docs_decisions_fable_credits_finding, docs_decisions_fable_default_opus_fallback, docs_getting_started_settings, docs_getting_started_env_overrides [INFERRED 0.85]

## Communities (45 total, 2 thin omitted)

### Community 0 - "DB, agent & storage"
Cohesion: 0.07
Nodes (76): CAPTIONS, POST(), GET(), POST(), readIdea(), GET(), TYPES, EXT (+68 more)

### Community 1 - "EDL, editor & render"
Cohesion: 0.07
Nodes (56): Editor(), Files, pct(), SUGGEST, Timeline(), clamp(), Edge, pct() (+48 more)

### Community 2 - "Core auth & Stripe"
Cohesion: 0.08
Nodes (54): fails, POST(), POST(), POST(), POST(), POST(), POST(), POST() (+46 more)

### Community 3 - "Highlights & graphics worker"
Cohesion: 0.07
Nodes (41): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+33 more)

### Community 4 - "Licensing & project docs"
Cohesion: 0.05
Nodes (51): /access page and Account and License block in Settings, ADR 0025 - Licenses, SQLite accounts and Stripe billing, Stripe Customer Portal for card change and cancellation, Enterprise plan $100 one-time for 365 days, .env.local secrets with versioned .env.example template, License key VAL-XXXX-XXXX-XXXX-XXXX and POST /api/license/verify, Login lockout (5 failures per email, 15 min, in-memory counter), Monthly plan $20 with valeria-first-month coupon (first month $1) (+43 more)

### Community 5 - "Web package deps"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 6 - "Project loading & pages"
Cohesion: 0.14
Nodes (28): POST(), GET(), POST(), saveSafe(), GET(), POST(), JOB, POST() (+20 more)

### Community 7 - "Video package deps"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 8 - "Worker package deps"
Cohesion: 0.08
Nodes (24): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+16 more)

### Community 9 - "Web tsconfig"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 10 - "Nav, landing & i18n UI"
Cohesion: 0.21
Nodes (12): AppLayout(), FAQ, FEATURES, HEAT, LangSwitch(), Active(), LINKS, NavLinks() (+4 more)

### Community 11 - "Projects list"
Cohesion: 0.19
Nodes (12): Page(), Projects(), Card, FILTERS, PILL, ProjectGrid(), IconPlus(), IconSearch() (+4 more)

### Community 12 - "Root package"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 13 - "Progress & live events"
Cohesion: 0.21
Nodes (14): CAPTIONS, STEPS, IdeaCard(), LEVEL, Progress(), secs(), shortModel(), fmtClock() (+6 more)

### Community 14 - "Settings & theme"
Cohesion: 0.23
Nodes (13): Opt, Row(), SettingsForm(), listeners, read(), setTheme(), subscribe(), Theme (+5 more)

### Community 15 - "Editor model ADRs"
Cohesion: 0.17
Nodes (15): Politica de modelos (creativo vs Haiku vs sin LLM), ADR 0002 — Fable 5.2 como editora; EDL JSON y render determinista, Ahorro calidad/precio, Colores y emociones -> gradacion, captions, ritmo, Flujo plan -> preview Remotion Player -> chat (diff EDL) -> render, ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms) (+7 more)

### Community 16 - "Metrics & usage"
Cohesion: 0.23
Nodes (12): GET(), Metrics(), Page(), Range, RANGES, secs(), total(), usd() (+4 more)

### Community 17 - "Export & formatting"
Cohesion: 0.30
Nodes (9): Page(), Sources(), Upload(), SourceUpload(), CopyButton(), Load(), norm(), Page() (+1 more)

### Community 18 - "Toolchain & SQLite ADR"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 19 - "Account settings"
Cohesion: 0.24
Nodes (6): nextConfig, Account(), AccountActions(), Load(), Page(), next-intl

### Community 20 - "Project rules & design"
Cohesion: 0.17
Nodes (12): Valeria CLAUDE.md, Regla: commit Conventional + graphify update por tarea, Regla: diseno aprobado en artifact antes de construir vistas, Regla: documentar todo en docs/ (ADR, ROADMAP, decisions), Regla: transcribir una sola vez (context.md + transcript.json), Valeria (agente de edicion de video vertical), ADR 0011 design process, Circular theme reveal (View Transitions API) (+4 more)

### Community 21 - "Worker queue & monorepo ADRs"
Cohesion: 0.17
Nodes (13): Stack monorepo pnpm (apps/web, apps/worker, packages/video, packages/core), Regla: medir cada llamada a Claude en SQLite, EDL en JSON, ADR 0005 worker sqlite queue, SQLite job queue, Stage progress via SSE, Node worker (apps/worker), ADR 0006 pnpm monorepo (+5 more)

### Community 22 - "Transitions & HyperFrames ADRs"
Cohesion: 0.22
Nodes (10): ADR 0014 - Transiciones como efectos de entrada, Mapeo emocion/paleta -> transicion, captions y grade en el system prompt, parseEdl, Campo EDL reframe {x} -> objectPosition, toOutputMs(keep, ...), ADR 0015 - HyperFrames como capas WebM con alpha sobre Remotion, canUseTool guard (solo edl.json y gfx/<name>/index.html), gfx/<name>/index.html (composicion HyperFrames 1080x1920 transparente) (+2 more)

### Community 23 - "Base tsconfig"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 24 - "Getting started guide"
Cohesion: 0.18
Nodes (11): 1. Requisitos (una sola vez), 2. Instalar, 3. Arrancar, 4. Configurar (Ajustes), 4b. Cuenta y licencia, 5. Subir un video, 6. Editar con Claude, 7. ¿Hace falta configurar algo extra para usar Claude? (+3 more)

### Community 25 - "Core package exports"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 26 - "Remotion & generative ADRs"
Cohesion: 0.27
Nodes (9): ADR 0004 remotion hyperframes, HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts (+1 more)

### Community 27 - "New video form"
Cohesion: 0.33
Nodes (7): CAPTIONS, EMOTIONS, NewForm(), PALETTES, pct(), Form(), Page()

### Community 28 - "Face reframing"
Cohesion: 0.22
Nodes (7): faces.json (centro mediano y track {atMs, x}), EDL reframe.x / reframe.track, reframeAt, reframeFor(fx, w, h), VNDetectFaceRectanglesRequest (Apple Vision), Foundation, Vision

### Community 29 - "i18n ADRs"
Cohesion: 0.32
Nodes (8): Regla: ningun texto de UI hardcodeado (i18n), ADR 0009 — i18n: espanol por defecto, ingles preparado, Deteccion de idioma + traduccion de captions con Haiku, next-intl mensajes (es default, en preparado), ADR 0018 — Idioma de la interfaz por cookie, Selector ES/EN (barra lateral y Ajustes) con router.refresh(), Cookie locale (es|en) leida en src/i18n/request.ts, Layout dentro de <Suspense> por cacheComponents

### Community 30 - "Agent SDK & presets ADRs"
Cohesion: 0.32
Nodes (7): ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), Claude usage metrics (tokens, cache, USD equivalent), ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, ADR 0016 — Encuadre 9:16 con Vision de macOS

### Community 31 - "Root layout"
Cohesion: 0.29
Nodes (3): mono, pixel, sans

### Community 32 - "Render & chat ADR"
Cohesion: 0.33
Nodes (5): ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting, Prueba de humo sin LLM (worker smoke)

### Community 33 - "Video tsconfig"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 34 - "Locale config"
Cohesion: 0.40
Nodes (4): Locale, LOCALE_COOKIE, LOCALES, ADR-0018

### Community 35 - "Fable fallback ADR"
Cohesion: 0.40
Nodes (4): 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5, Consecuencias, Contexto, Decisión

### Community 36 - "Safe zone ADR"
Cohesion: 0.40
Nodes (4): 0021 — Zona segura centrada y editable por video, Consecuencias, Contexto, Decisión

### Community 37 - "Redesign ADR"
Cohesion: 0.40
Nodes (4): 0022 — Rediseño estilo midu.live, barra superior, landing y 404, Consecuencias, Contexto, Decisión

### Community 38 - "Muapi B-roll ADR"
Cohesion: 0.40
Nodes (4): 0024 — Open Generative AI vía Muapi: tomas de apoyo cinematográficas, Consecuencias, Contexto, Decisión

### Community 39 - "Licenses ADR"
Cohesion: 0.40
Nodes (4): 0025 — Licencias, cuentas con SQLite y cobro con Stripe, Consecuencias, Contexto, Decisión

### Community 40 - "Worker tsconfig"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 41 - "Idea stage ADR"
Cohesion: 0.50
Nodes (3): 0020 — Etapa Idea: prompt sugerido antes del plan, Consecuencias, Contexto

### Community 42 - "Core tsconfig"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

## Ambiguous Edges - Review These
- `Politica de modelos (creativo vs Haiku vs sin LLM)` → `ADR 0017 — Opus 5.5 como editora por defecto`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0002`, `ADR-0003`, `ADR-0012`, `ADR-0019`, `@types/node` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Nav, landing & i18n UI` to `EDL, editor & render`, `Core auth & Stripe`, `Locale config`, `Web package deps`, `Project loading & pages`, `Projects list`, `Progress & live events`, `Metrics & usage`, `Export & formatting`, `Account settings`, `New video form`, `Root layout`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `ADR-0002`, `ADR-0003`, `ADR-0012` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DB, agent & storage` be split into smaller, more focused modules?**
  _Cohesion score 0.06732673267326733 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `Account settings` to `EDL, editor & render`, `Core auth & Stripe`, `Locale config`, `Web package deps`, `Nav, landing & i18n UI`, `Projects list`, `Progress & live events`, `Settings & theme`, `Metrics & usage`, `Export & formatting`, `New video form`, `Root layout`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `EDL, editor & render` be split into smaller, more focused modules?**
  _Cohesion score 0.06627175120325805 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `DB, agent & storage` to `Worker package deps`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Politica de modelos (creativo vs Haiku vs sin LLM)` and `ADR 0017 — Opus 5.5 como editora por defecto`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._