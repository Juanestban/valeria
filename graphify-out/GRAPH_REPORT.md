# Graph Report - valeria  (2026-12-17)

## Corpus Check
- 108 files · ~34,453 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 666 nodes · 1471 edges · 38 communities (37 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2aa697be`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- next-intl
- db.ts
- edl.ts
- db.ts
- core/src/index.ts
- worker/package.json
- video/package.json
- core/src/index.ts
- worker/package.json
- edit/page.tsx
- app/page.tsx
- Progress.tsx
- compilerOptions
- Sesion 1 — Grilling inicial (Rondas 1-3)
- worker/tsconfig.json
- core/tsconfig.json
- video/tsconfig.json
- ADR 0007 vertical platform presets
- 0012 — SQLite nativo de Node y toolchain fijada
- Log de decisiones (conversacion)
- ADR 0018 — Idioma de la interfaz por cookie
- ADR 0010 music deferred
- Empezar a usar Valeria
- ADR 0001 local agent sdk subscription
- worker/tsconfig.json
- core/tsconfig.json
- core/tsconfig.json
- app/page.tsx
- ref_react
- ThemeToggle.tsx
- usageTotals
- NewForm.tsx
- metrics/page.tsx
- request.ts
- 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5
- 0021 — Zona segura centrada y editable por video
- 0020 — Etapa Idea: prompt sugerido antes del plan

## God Nodes (most connected - your core abstractions)
1. `projectDir()` - 29 edges
2. `requireProject()` - 27 edges
3. `getDb()` - 26 edges
4. `getProject()` - 22 edges
5. `next-intl` - 19 edges
6. `runEditor()` - 19 edges
7. `next` - 18 edges
8. `compilerOptions` - 17 edges
9. `prepare()` - 16 edges
10. `setStage()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Decisión` --references--> `runEditor()`  [INFERRED]
  docs/adr/0019-fable-default-with-fallback.md → apps/worker/src/agent.ts
- `Decisión` --references--> `withPrompt()`  [INFERRED]
  docs/adr/0020-idea-stage.md → packages/core/src/context.ts
- `Decisión` --references--> `prepare()`  [INFERRED]
  docs/adr/0020-idea-stage.md → apps/worker/src/prepare.ts
- `Decisión` --references--> `suggest()`  [INFERRED]
  docs/adr/0020-idea-stage.md → apps/worker/src/suggest.ts
- `Ahorro calidad/precio` --semantically_similar_to--> `Politica de modelos (creativo vs Haiku vs sin LLM)`  [INFERRED] [semantically similar]
  docs/adr/0002-fable-editor-edl.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Flujo de encuadre por cara 16:9 → 9:16** — tools_faces_faces, docs_adr_0016_face_reframe_apple_vision_faces_json, docs_adr_0016_face_reframe_apple_vision_reframefor, docs_adr_0016_face_reframe_apple_vision_reframeat, docs_adr_0016_face_reframe_apple_vision_reframe_edl_field [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md [EXTRACTED 1.00]
- **Cambio de modelo editor Fable -> Opus** — docs_adr_0002_fable_editor_edl_adr, docs_adr_0017_opus_default_editor_fable_credits_blocker, docs_decisions_pending_decisions, docs_adr_0017_opus_default_editor_adr, readme_editor_model_env [INFERRED 0.85]
- **Bucle de edicion por EDL** — docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_preview_iterate_flow, docs_decisions_edl_diff_proposal, docs_decisions_agent_guard [INFERRED 0.85]
- **EDL schema extensions validated by parseEdl** — docs_adr_0014_transitions_as_entry_effects_parseedl, docs_adr_0014_transitions_as_entry_effects_reframe_field, docs_adr_0015_hyperframes_overlays_graphics_field, docs_adr_0014_transitions_as_entry_effects_entry_effect_transitions, docs_adr_0014_transitions_as_entry_effects_grade_looks [INFERRED 0.85]
- **Pipeline i18n e idioma en vivo** — claude_rule_i18n, docs_adr_0009_i18n_adr, docs_adr_0018_locale_cookie_adr, docs_adr_0018_locale_cookie_langswitch [INFERRED 0.85]

## Communities (38 total, 1 thin omitted)

### Community 0 - "next-intl"
Cohesion: 0.21
Nodes (10): nextConfig, mono, RootLayout(), sans, Active(), LINKS, NavLinks(), Sidebar() (+2 more)

### Community 1 - "db.ts"
Cohesion: 0.08
Nodes (59): GET(), POST(), readIdea(), GET(), TYPES, DELETE(), EXT, POST() (+51 more)

### Community 2 - "edl.ts"
Cohesion: 0.06
Nodes (59): Editor(), Files, pct(), SUGGEST, Timeline(), CopyButton(), Load(), norm() (+51 more)

### Community 3 - "db.ts"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 4 - "core/src/index.ts"
Cohesion: 0.16
Nodes (23): POST(), GET(), POST(), saveSafe(), GET(), POST(), JOB, POST() (+15 more)

### Community 5 - "worker/package.json"
Cohesion: 0.07
Nodes (29): ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting, ADR 0014 - Transiciones como efectos de entrada (+21 more)

### Community 6 - "video/package.json"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 7 - "core/src/index.ts"
Cohesion: 0.11
Nodes (20): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+12 more)

### Community 8 - "worker/package.json"
Cohesion: 0.08
Nodes (24): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+16 more)

### Community 9 - "edit/page.tsx"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 11 - "Progress.tsx"
Cohesion: 0.29
Nodes (10): IdeaCard(), LEVEL, Progress(), secs(), shortModel(), midnight(), UsageBox(), fmtClock() (+2 more)

### Community 12 - "compilerOptions"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 13 - "Sesion 1 — Grilling inicial (Rondas 1-3)"
Cohesion: 0.28
Nodes (8): ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms), whisper.cpp in tools/whisper (large-v3-turbo), ADR 0004 remotion hyperframes, ADR 0010 music deferred, Sesion 1 — Grilling inicial (Rondas 1-3), pnpm setup:whisper (whisper.cpp 1.7.6 + large-v3-turbo)

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.22
Nodes (10): Regla: medir cada llamada a Claude en SQLite, ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0005 worker sqlite queue, Claude usage metrics (tokens, cache, USD equivalent), SQLite job queue, Stage progress via SSE, Node worker (apps/worker) (+2 more)

### Community 15 - "core/tsconfig.json"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 16 - "video/tsconfig.json"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 17 - "ADR 0007 vertical platform presets"
Cohesion: 0.28
Nodes (8): HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts, Upscayl / Real-ESRGAN upscale

### Community 18 - "0012 — SQLite nativo de Node y toolchain fijada"
Cohesion: 0.28
Nodes (8): Regla: diseno aprobado en artifact antes de construir vistas, ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings), Artifact de diseno aprobado (7 vistas + demo tema), Fase 0 — Fundaciones

### Community 19 - "Log de decisiones (conversacion)"
Cohesion: 0.16
Nodes (19): Politica de modelos (creativo vs Haiku vs sin LLM), ADR 0002 — Fable 5.2 como editora; EDL JSON y render determinista, Ahorro calidad/precio, Colores y emociones -> gradacion, captions, ritmo, Flujo plan -> preview Remotion Player -> chat (diff EDL) -> render, ADR 0017 — Opus 5.5 como editora por defecto, SETTING_DEFAULTS.editorModel = claude-opus-5-5, Bloqueo: Fable 5.2 requires usage credits (+11 more)

### Community 20 - "ADR 0018 — Idioma de la interfaz por cookie"
Cohesion: 0.32
Nodes (8): Regla: ningun texto de UI hardcodeado (i18n), ADR 0009 — i18n: espanol por defecto, ingles preparado, Deteccion de idioma + traduccion de captions con Haiku, next-intl mensajes (es default, en preparado), ADR 0018 — Idioma de la interfaz por cookie, Selector ES/EN (barra lateral y Ajustes) con router.refresh(), Cookie locale (es|en) leida en src/i18n/request.ts, Layout dentro de <Suspense> por cacheComponents

### Community 21 - "ADR 0010 music deferred"
Cohesion: 0.22
Nodes (9): Valeria CLAUDE.md, Regla: commit Conventional + graphify update por tarea, Regla: documentar todo en docs/ (ADR, ROADMAP, decisions), Regla: transcribir una sola vez (context.md + transcript.json), Valeria (agente de edicion de video vertical), Roadmap de Valeria, Fase 3 — Generativo local (gratis), Fase 4 — Opcional (musica) (+1 more)

### Community 22 - "Empezar a usar Valeria"
Cohesion: 0.14
Nodes (13): 1. Requisitos (una sola vez), 2. Instalar, 3. Arrancar, 4. Configurar (Ajustes), 5. Subir un video, 6. Editar con Claude, 7. ¿Hace falta configurar algo extra para usar Claude?, 8. Si algo falla (+5 more)

### Community 23 - "ADR 0001 local agent sdk subscription"
Cohesion: 0.29
Nodes (7): Stack monorepo pnpm (apps/web, apps/worker, packages/video, packages/core), EDL en JSON, ADR 0006 pnpm monorepo, apps/web (Next.js UI + API), packages/core (EDL types, DB schema, prompts), pnpm monorepo layout, Guard del agente canUseTool (solo escribe edl.json; limita Glob/Grep)

### Community 24 - "worker/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 25 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 26 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 27 - "app/page.tsx"
Cohesion: 0.19
Nodes (15): Page(), Projects(), Card, FILTERS, PILL, ProjectGrid(), IconChart(), IconGrid() (+7 more)

### Community 28 - "ref_react"
Cohesion: 0.35
Nodes (7): Load(), Page(), Opt, Row(), SettingsForm(), LangSwitch(), Chevron()

### Community 29 - "ThemeToggle.tsx"
Cohesion: 0.29
Nodes (9): listeners, read(), setTheme(), subscribe(), Theme, ThemeToggle(), useTheme(), IconMoon() (+1 more)

### Community 30 - "usageTotals"
Cohesion: 0.33
Nodes (7): GET(), TodayUsage(), LogRow, Snapshot, ProjectRow, StageRow, usageTotals

### Community 31 - "NewForm.tsx"
Cohesion: 0.33
Nodes (7): CAPTIONS, EMOTIONS, NewForm(), PALETTES, pct(), Form(), Page()

### Community 32 - "metrics/page.tsx"
Cohesion: 0.39
Nodes (7): Metrics(), Page(), Range, RANGES, secs(), total(), usd()

### Community 33 - "request.ts"
Cohesion: 0.40
Nodes (4): Locale, LOCALE_COOKIE, LOCALES, ADR-0018

### Community 34 - "0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5"
Cohesion: 0.40
Nodes (4): 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5, Consecuencias, Contexto, Decisión

### Community 35 - "0021 — Zona segura centrada y editable por video"
Cohesion: 0.40
Nodes (4): 0021 — Zona segura centrada y editable por video, Consecuencias, Contexto, Decisión

### Community 36 - "0020 — Etapa Idea: prompt sugerido antes del plan"
Cohesion: 0.50
Nodes (3): 0020 — Etapa Idea: prompt sugerido antes del plan, Consecuencias, Contexto

## Ambiguous Edges - Review These
- `Politica de modelos (creativo vs Haiku vs sin LLM)` → `ADR 0017 — Opus 5.5 como editora por defecto`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **70 isolated node(s):** `@remotion/media`, `@remotion/player`, `@valeria/core`, `@valeria/video`, `react` (+65 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 263 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next-intl` connect `next-intl` to `metrics/page.tsx`, `request.ts`, `edl.ts`, `db.ts`, `Progress.tsx`, `app/page.tsx`, `ref_react`, `ThemeToggle.tsx`, `NewForm.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `@remotion/media`, `@remotion/player`, `@valeria/core` to the rest of the system?**
  _70 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08376362593230063 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next-intl` to `metrics/page.tsx`, `request.ts`, `edl.ts`, `db.ts`, `core/src/index.ts`, `Progress.tsx`, `app/page.tsx`, `ref_react`, `NewForm.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `edl.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06361570918532944 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `db.ts` to `worker/package.json`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Politica de modelos (creativo vs Haiku vs sin LLM)` and `ADR 0017 — Opus 5.5 como editora por defecto`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._