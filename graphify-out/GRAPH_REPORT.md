# Graph Report - valeria  (2026-12-17)

## Corpus Check
- 144 files · ~50,342 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 864 nodes · 1994 edges · 45 communities (43 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.87)
- Token cost: 75,363 input · 0 output

## Community Hubs (Navigation)
- db.ts / getDb()
- edl.ts / Editor.tsx
- core/src/index.ts / auth.ts
- worker/src/highlights.ts / findHighlights()
- ADR 0025 - Licenses, SQLite accounts and Stripe billing / Ge
- web/package.json / dependencies
- project.ts / requireProject()
- video/package.json / dependencies
- next / next-intl
- worker/package.json / dependencies
- compilerOptions / web/tsconfig.json
- SettingsForm.tsx / ThemeToggle.tsx
- package.json / scripts
- Progress.tsx / HighlightView.tsx
- TopNav.tsx / (site)/page.tsx
- metrics/page.tsx / UsageTotals
- ref_react / export/page.tsx
- Valeria CLAUDE.md / ADR 0002 — Fable 5.2 como editora; EDL J
- ADR 0012 — SQLite nativo de Node y toolchain fijada / Versio
- projects/page.tsx / ProjectGrid.tsx
- faces.swift / ADR 0007 vertical platform presets
- ADR 0015 - HyperFrames como capas WebM con alpha sobre Remot
- compilerOptions / tsconfig.base.json
- Empezar a usar Valeria / 1. Requisitos (una sola vez)
- core/package.json / exports
- ADR 0005 worker sqlite queue / ADR 0001 local agent sdk subs
- NewForm.tsx / new/page.tsx
- Remotion (composition, render, Player) / ADR 0008 free local
- ADR 0009 — i18n: espanol por defecto, ingles preparado / ADR
- ADR 0003 transcribe once context file / ADR 0004 remotion hy
- ADR 0011 design process / Regla: diseno aprobado en artifact
- ADR 0013 - Navegador de render, ajustes en SQLite y propuest
- Valeria README / ADR 0017 — Opus 5.5 como editora por defect
- video/tsconfig.json / compilerOptions
- AccessView.tsx / AccessView()
- 0019 — Fable 5.2 por defecto con respaldo automático a Opus 
- 0021 — Zona segura centrada y editable por video / 0021-safe
- 0022 — Rediseño estilo midu.live, barra superior, landing y 
- 0024 — Open Generative AI vía Muapi: tomas de apoyo cinemato
- 0025 — Licencias, cuentas con SQLite y cobro con Stripe / 00
- worker/tsconfig.json / extends
- 0020 — Etapa Idea: prompt sugerido antes del plan / 0020-ide
- core/tsconfig.json / extends
- ADR 0010 music deferred / Generated music (deferred, optiona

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
- **Roadmap phases 0-6** — docs_roadmap_phase_0_foundations, docs_roadmap_phase_1_mvp, docs_roadmap_phase_2_motion_color, docs_roadmap_phase_3_local_generative, docs_roadmap_phase_4_music, docs_roadmap_phase_5_redesign_highlights, docs_roadmap_phase_6_licenses_billing [EXTRACTED 1.00]
- **License, accounts and Stripe billing flow** — docs_adr_0025_license_accounts_stripe_sqlite_accounts, docs_adr_0025_license_accounts_stripe_proxy_ts, docs_adr_0025_license_accounts_stripe_stripe_webhook, docs_adr_0025_license_accounts_stripe_license_key, docs_adr_0025_license_accounts_stripe_access_page [EXTRACTED 1.00]
- **Editor model selection (Fable default, Opus fallback, settings override)** — docs_decisions_fable_credits_finding, docs_decisions_fable_default_opus_fallback, docs_getting_started_settings, docs_getting_started_env_overrides [INFERRED 0.85]

## Communities (45 total, 2 thin omitted)

### Community 0 - "db.ts / getDb()"
Cohesion: 0.07
Nodes (74): CAPTIONS, POST(), GET(), POST(), readIdea(), EXT, POST(), POST() (+66 more)

### Community 1 - "edl.ts / Editor.tsx"
Cohesion: 0.07
Nodes (56): Editor(), Files, pct(), SUGGEST, Timeline(), clamp(), Edge, pct() (+48 more)

### Community 2 - "core/src/index.ts / auth.ts"
Cohesion: 0.08
Nodes (50): fails, POST(), POST(), POST(), POST(), POST(), POST(), POST() (+42 more)

### Community 3 - "worker/src/highlights.ts / findHighlights()"
Cohesion: 0.07
Nodes (41): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+33 more)

### Community 4 - "ADR 0025 - Licenses, SQLite accounts and Stripe billing / Ge"
Cohesion: 0.05
Nodes (51): /access page and Account and License block in Settings, ADR 0025 - Licenses, SQLite accounts and Stripe billing, Stripe Customer Portal for card change and cancellation, Enterprise plan $100 one-time for 365 days, .env.local secrets with versioned .env.example template, License key VAL-XXXX-XXXX-XXXX-XXXX and POST /api/license/verify, Login lockout (5 failures per email, 15 min, in-memory counter), Monthly plan $20 with valeria-first-month coupon (first month $1) (+43 more)

### Community 5 - "web/package.json / dependencies"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 6 - "project.ts / requireProject()"
Cohesion: 0.12
Nodes (30): POST(), GET(), POST(), saveSafe(), GET(), GET(), TYPES, POST() (+22 more)

### Community 7 - "video/package.json / dependencies"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 8 - "next / next-intl"
Cohesion: 0.11
Nodes (16): nextConfig, Account(), AccountActions(), Load(), Page(), Row(), SettingsForm(), mono (+8 more)

### Community 9 - "worker/package.json / dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+16 more)

### Community 10 - "compilerOptions / web/tsconfig.json"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 11 - "SettingsForm.tsx / ThemeToggle.tsx"
Cohesion: 0.18
Nodes (12): Opt, listeners, read(), setTheme(), subscribe(), Theme, ThemeToggle(), useTheme() (+4 more)

### Community 12 - "package.json / scripts"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 13 - "Progress.tsx / HighlightView.tsx"
Cohesion: 0.21
Nodes (14): CAPTIONS, STEPS, IdeaCard(), LEVEL, Progress(), secs(), shortModel(), fmtClock() (+6 more)

### Community 14 - "TopNav.tsx / (site)/page.tsx"
Cohesion: 0.21
Nodes (11): AppLayout(), FAQ, FEATURES, HEAT, LangSwitch(), Active(), LINKS, NavLinks() (+3 more)

### Community 15 - "metrics/page.tsx / UsageTotals"
Cohesion: 0.23
Nodes (12): GET(), Metrics(), Page(), Range, RANGES, secs(), total(), usd() (+4 more)

### Community 16 - "ref_react / export/page.tsx"
Cohesion: 0.30
Nodes (9): Page(), Sources(), Upload(), SourceUpload(), CopyButton(), Load(), norm(), Page() (+1 more)

### Community 17 - "Valeria CLAUDE.md / ADR 0002 — Fable 5.2 como editora; EDL J"
Cohesion: 0.15
Nodes (15): Valeria CLAUDE.md, Politica de modelos (creativo vs Haiku vs sin LLM), Stack monorepo pnpm (apps/web, apps/worker, packages/video, packages/core), Regla: commit Conventional + graphify update por tarea, Regla: documentar todo en docs/ (ADR, ROADMAP, decisions), Valeria (agente de edicion de video vertical), ADR 0002 — Fable 5.2 como editora; EDL JSON y render determinista, Ahorro calidad/precio (+7 more)

### Community 18 - "ADR 0012 — SQLite nativo de Node y toolchain fijada / Versio"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 19 - "projects/page.tsx / ProjectGrid.tsx"
Cohesion: 0.27
Nodes (11): Page(), Projects(), Card, FILTERS, PILL, ProjectGrid(), IconPlus(), IconSearch() (+3 more)

### Community 20 - "faces.swift / ADR 0007 vertical platform presets"
Cohesion: 0.17
Nodes (11): ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, ADR 0016 — Encuadre 9:16 con Vision de macOS, faces.json (centro mediano y track {atMs, x}), EDL reframe.x / reframe.track, reframeAt, reframeFor(fx, w, h) (+3 more)

### Community 21 - "ADR 0015 - HyperFrames como capas WebM con alpha sobre Remot"
Cohesion: 0.22
Nodes (10): ADR 0014 - Transiciones como efectos de entrada, Mapeo emocion/paleta -> transicion, captions y grade en el system prompt, parseEdl, Campo EDL reframe {x} -> objectPosition, toOutputMs(keep, ...), ADR 0015 - HyperFrames como capas WebM con alpha sobre Remotion, canUseTool guard (solo edl.json y gfx/<name>/index.html), gfx/<name>/index.html (composicion HyperFrames 1080x1920 transparente) (+2 more)

### Community 22 - "compilerOptions / tsconfig.base.json"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 23 - "Empezar a usar Valeria / 1. Requisitos (una sola vez)"
Cohesion: 0.18
Nodes (11): 1. Requisitos (una sola vez), 2. Instalar, 3. Arrancar, 4. Configurar (Ajustes), 4b. Cuenta y licencia, 5. Subir un video, 6. Editar con Claude, 7. ¿Hace falta configurar algo extra para usar Claude? (+3 more)

### Community 24 - "core/package.json / exports"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 25 - "ADR 0005 worker sqlite queue / ADR 0001 local agent sdk subs"
Cohesion: 0.24
Nodes (9): Regla: medir cada llamada a Claude en SQLite, ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0005 worker sqlite queue, Claude usage metrics (tokens, cache, USD equivalent), SQLite job queue, Stage progress via SSE, Node worker (apps/worker) (+1 more)

### Community 26 - "NewForm.tsx / new/page.tsx"
Cohesion: 0.33
Nodes (7): CAPTIONS, EMOTIONS, NewForm(), PALETTES, pct(), Form(), Page()

### Community 27 - "Remotion (composition, render, Player) / ADR 0008 free local"
Cohesion: 0.28
Nodes (8): HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts, Upscayl / Real-ESRGAN upscale

### Community 28 - "ADR 0009 — i18n: espanol por defecto, ingles preparado / ADR"
Cohesion: 0.32
Nodes (8): Regla: ningun texto de UI hardcodeado (i18n), ADR 0009 — i18n: espanol por defecto, ingles preparado, Deteccion de idioma + traduccion de captions con Haiku, next-intl mensajes (es default, en preparado), ADR 0018 — Idioma de la interfaz por cookie, Selector ES/EN (barra lateral y Ajustes) con router.refresh(), Cookie locale (es|en) leida en src/i18n/request.ts, Layout dentro de <Suspense> por cacheComponents

### Community 29 - "ADR 0003 transcribe once context file / ADR 0004 remotion hy"
Cohesion: 0.29
Nodes (8): Regla: transcribir una sola vez (context.md + transcript.json), ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms), whisper.cpp in tools/whisper (large-v3-turbo), ADR 0004 remotion hyperframes, pnpm setup:whisper (whisper.cpp 1.7.6 + large-v3-turbo), Layout storage/projects/<id>/

### Community 30 - "ADR 0011 design process / Regla: diseno aprobado en artifact"
Cohesion: 0.33
Nodes (6): Regla: diseno aprobado en artifact antes de construir vistas, ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings)

### Community 31 - "ADR 0013 - Navegador de render, ajustes en SQLite y propuest"
Cohesion: 0.33
Nodes (5): ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting, Prueba de humo sin LLM (worker smoke)

### Community 32 - "Valeria README / ADR 0017 — Opus 5.5 como editora por defect"
Cohesion: 0.38
Nodes (6): ADR 0017 — Opus 5.5 como editora por defecto, SETTING_DEFAULTS.editorModel = claude-opus-5-5, Bloqueo: Fable 5.2 requires usage credits, Valeria README, VALERIA_EDITOR_MODEL override, Jobs del worker: prepare, plan/revise, render

### Community 33 - "video/tsconfig.json / compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 34 - "AccessView.tsx / AccessView()"
Cohesion: 0.50
Nodes (4): AccessView(), Me, Plan, post()

### Community 35 - "0019 — Fable 5.2 por defecto con respaldo automático a Opus "
Cohesion: 0.40
Nodes (4): 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5, Consecuencias, Contexto, Decisión

### Community 36 - "0021 — Zona segura centrada y editable por video / 0021-safe"
Cohesion: 0.40
Nodes (4): 0021 — Zona segura centrada y editable por video, Consecuencias, Contexto, Decisión

### Community 37 - "0022 — Rediseño estilo midu.live, barra superior, landing y "
Cohesion: 0.40
Nodes (4): 0022 — Rediseño estilo midu.live, barra superior, landing y 404, Consecuencias, Contexto, Decisión

### Community 38 - "0024 — Open Generative AI vía Muapi: tomas de apoyo cinemato"
Cohesion: 0.40
Nodes (4): 0024 — Open Generative AI vía Muapi: tomas de apoyo cinematográficas, Consecuencias, Contexto, Decisión

### Community 39 - "0025 — Licencias, cuentas con SQLite y cobro con Stripe / 00"
Cohesion: 0.40
Nodes (4): 0025 — Licencias, cuentas con SQLite y cobro con Stripe, Consecuencias, Contexto, Decisión

### Community 40 - "worker/tsconfig.json / extends"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 41 - "0020 — Etapa Idea: prompt sugerido antes del plan / 0020-ide"
Cohesion: 0.50
Nodes (3): 0020 — Etapa Idea: prompt sugerido antes del plan, Consecuencias, Contexto

### Community 42 - "core/tsconfig.json / extends"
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

- **Why does `next` connect `next / next-intl` to `edl.ts / Editor.tsx`, `core/src/index.ts / auth.ts`, `AccessView.tsx / AccessView()`, `web/package.json / dependencies`, `project.ts / requireProject()`, `Progress.tsx / HighlightView.tsx`, `TopNav.tsx / (site)/page.tsx`, `metrics/page.tsx / UsageTotals`, `ref_react / export/page.tsx`, `projects/page.tsx / ProjectGrid.tsx`, `NewForm.tsx / new/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `ADR-0002`, `ADR-0003`, `ADR-0012` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts / getDb()` be split into smaller, more focused modules?**
  _Cohesion score 0.07130584192439862 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next / next-intl` to `edl.ts / Editor.tsx`, `AccessView.tsx / AccessView()`, `web/package.json / dependencies`, `SettingsForm.tsx / ThemeToggle.tsx`, `Progress.tsx / HighlightView.tsx`, `TopNav.tsx / (site)/page.tsx`, `metrics/page.tsx / UsageTotals`, `ref_react / export/page.tsx`, `projects/page.tsx / ProjectGrid.tsx`, `NewForm.tsx / new/page.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `edl.ts / Editor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06627175120325805 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `db.ts / getDb()` to `worker/package.json / dependencies`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Politica de modelos (creativo vs Haiku vs sin LLM)` and `ADR 0017 — Opus 5.5 como editora por defecto`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._