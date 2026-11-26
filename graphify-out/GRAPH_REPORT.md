# Graph Report - valeria  (2026-11-26)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 606 nodes · 1307 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8c7386d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- db.ts
- db.ts
- Valeria mandatory rules
- db.ts
- metrics/page.tsx
- worker/package.json
- compilerOptions
- core/src/index.ts
- Editor.tsx
- edit/page.tsx
- app/page.tsx
- compilerOptions
- compilerOptions
- core/package.json
- worker/tsconfig.json
- core/tsconfig.json
- video/tsconfig.json
- ADR 0007 vertical platform presets
- 0012 — SQLite nativo de Node y toolchain fijada
- ADR 0007 vertical platform presets
- faces.swift
- ADR 0010 music deferred
- video/tsconfig.json
- ADR 0001 local agent sdk subscription
- worker/tsconfig.json
- core/tsconfig.json
- ADR 0003 transcribe once context file
- Subida en streaming a disco (header x-valeria-meta)

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 25 edges
2. `projectDir()` - 23 edges
3. `requireProject()` - 22 edges
4. `getProject()` - 18 edges
5. `next-intl` - 17 edges
6. `compilerOptions` - 17 edges
7. `runEditor()` - 16 edges
8. `next` - 16 edges
9. `prepare()` - 15 edges
10. `Editor()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria (local vertical video editing agent)` --references--> `claude-fable-5-2 as creative editor`  [INFERRED]
  CLAUDE.md → docs/adr/0002-fable-editor-edl.md
- `Valeria mandatory rules` --references--> `context.md (Claude-readable context file)`  [INFERRED]
  CLAUDE.md → docs/adr/0003-transcribe-once-context-file.md
- `Valeria (local vertical video editing agent)` --references--> `pnpm monorepo layout`  [INFERRED]
  CLAUDE.md → docs/adr/0006-pnpm-monorepo.md
- `Valeria mandatory rules` --references--> `No view built without design approval in preview artifact`  [INFERRED]
  CLAUDE.md → docs/adr/0011-design-process.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Flujo de encuadre por cara 16:9 → 9:16** — tools_faces_faces, docs_adr_0016_face_reframe_apple_vision_faces_json, docs_adr_0016_face_reframe_apple_vision_reframefor, docs_adr_0016_face_reframe_apple_vision_reframeat, docs_adr_0016_face_reframe_apple_vision_reframe_edl_field [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Stack generativo local de Fase 3** — docs_roadmap_mflux, docs_roadmap_rembg_birefnet, docs_roadmap_real_esrgan, docs_roadmap_gemini_fallback [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Bucle de edición del agente sobre el EDL** — docs_roadmap_valeria_agent, docs_decisions_edl, docs_decisions_agent_guard, docs_decisions_worker_pipeline, docs_decisions_context_md [INFERRED 0.85]
- **EDL schema extensions validated by parseEdl** — docs_adr_0014_transitions_as_entry_effects_parseedl, docs_adr_0014_transitions_as_entry_effects_reframe_field, docs_adr_0015_hyperframes_overlays_graphics_field, docs_adr_0014_transitions_as_entry_effects_entry_effect_transitions, docs_adr_0014_transitions_as_entry_effects_grade_looks [INFERRED 0.85]

## Communities (28 total, 1 thin omitted)

### Community 0 - "db.ts"
Cohesion: 0.08
Nodes (66): POST(), GET(), POST(), GET(), GET(), TYPES, POST(), JOB (+58 more)

### Community 1 - "db.ts"
Cohesion: 0.08
Nodes (45): Editor(), Files, pct(), SUGGEST, Timeline(), fmtDur(), IconSend(), ADR-0003 (+37 more)

### Community 2 - "Valeria mandatory rules"
Cohesion: 0.07
Nodes (41): nextConfig, mono, RootLayout(), sans, Metrics(), Page(), Range, RANGES (+33 more)

### Community 3 - "db.ts"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 4 - "metrics/page.tsx"
Cohesion: 0.09
Nodes (34): Page(), Projects(), Load(), Page(), Opt, Row(), SettingsForm(), Active() (+26 more)

### Community 5 - "worker/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+23 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (28): ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting, ADR 0014 - Transiciones como efectos de entrada, Mapeo emocion/paleta -> transicion, captions y grade en el system prompt, parseEdl, Campo EDL reframe {x} -> objectPosition (+20 more)

### Community 7 - "core/src/index.ts"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 8 - "Editor.tsx"
Cohesion: 0.12
Nodes (19): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+11 more)

### Community 9 - "edit/page.tsx"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 11 - "compilerOptions"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 12 - "compilerOptions"
Cohesion: 0.15
Nodes (12): EDL reframe.x / reframe.track, reframeAt, reframeFor(fx, w, h), deleteProject (core), Hallazgo: Fable 5.2 requiere créditos de uso, Decisiones pendientes del usuario, Prueba de humo sin LLM (pnpm --filter @valeria/worker smoke), Fase 3 — Generativo local (gratis) (+4 more)

### Community 13 - "core/package.json"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 15 - "core/tsconfig.json"
Cohesion: 0.29
Nodes (8): ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks, Plan -> preview -> chat iteration (EDL diff) -> render flow, context.md (Claude-readable context file), packages/core (EDL types, DB schema, prompts)

### Community 16 - "video/tsconfig.json"
Cohesion: 0.27
Nodes (9): ADR 0004 remotion hyperframes, HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts (+1 more)

### Community 17 - "ADR 0007 vertical platform presets"
Cohesion: 0.28
Nodes (8): Valeria (local vertical video editing agent), ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, ADR 0010 music deferred, Sesión 1 — Grilling inicial, Fase 4 — Opcional (música generada), Roadmap de Valeria

### Community 18 - "0012 — SQLite nativo de Node y toolchain fijada"
Cohesion: 0.31
Nodes (9): Guard canUseTool del agente (solo escribe edl.json; limita Glob/Grep), context.md + transcript.json, EDL (edl.json, parseEdl, diffEdl), Descripción para publicar con Haiku 5.5 (description.txt, etapa describe), Bundle de render enlaza la carpeta del proyecto, Pipeline del worker prepare → plan → revise → render, Fase 1 — MVP (corte de silencios + captions), Detección de silencios (ffmpeg) (+1 more)

### Community 19 - "ADR 0007 vertical platform presets"
Cohesion: 0.25
Nodes (3): ADR 0009 i18n, next-intl i18n (es default, en prepared), Cambio de idioma en vivo (pendiente)

### Community 20 - "faces.swift"
Cohesion: 0.29
Nodes (8): ADR 0005 worker sqlite queue, SQLite job queue, Stage progress via SSE, Node worker (apps/worker), ADR 0006 pnpm monorepo, apps/web (Next.js UI + API), apps/worker (jobs: whisper, agent, render), pnpm monorepo layout

### Community 21 - "ADR 0010 music deferred"
Cohesion: 0.29
Nodes (8): ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings), Artifact de diseño aprobado (8 artboards), Tokens de diseño estudio oscuro (acento lima #D4FF3F, Geist), Fase 0 — Fundaciones

### Community 22 - "video/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 23 - "ADR 0001 local agent sdk subscription"
Cohesion: 0.50
Nodes (3): ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), Claude usage metrics (tokens, cache, USD equivalent)

### Community 24 - "worker/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 25 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 26 - "ADR 0003 transcribe once context file"
Cohesion: 1.00
Nodes (3): ADR 0003 transcribe once context file, transcript.json (word timestamps in ms), whisper.cpp in tools/whisper (large-v3-turbo)

## Knowledge Gaps
- **66 isolated node(s):** `ADR-0002`, `ADR-0012`, `ADR-0003`, `ADR-0007`, `ADR-0002` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 236 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next-intl` connect `Valeria mandatory rules` to `db.ts`, `db.ts`, `metrics/page.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `ADR-0002`, `ADR-0012`, `ADR-0003` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07778540379775795 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Valeria mandatory rules` to `db.ts`, `db.ts`, `db.ts`, `metrics/page.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08038075092543628 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `db.ts` to `worker/package.json`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Valeria mandatory rules` be split into smaller, more focused modules?**
  _Cohesion score 0.07272727272727272 - nodes in this community are weakly interconnected._