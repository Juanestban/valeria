# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 89 files · ~25,865 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 577 nodes · 1187 edges · 26 communities (24 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e0402c8b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- db.ts
- ref_react
- core/src/index.ts
- db.ts
- metrics/page.tsx
- worker/package.json
- compilerOptions
- 0015 — HyperFrames como capas WebM con alpha sobre Remotion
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
- context.ts
- app/page.tsx
- 0014 — Transiciones como efectos de entrada, sin solapar tramos
- Valeria
- faces.ts
- 0016 — Encuadre 9:16 con Vision de macOS
- faces.swift

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 25 edges
2. `requireProject()` - 22 edges
3. `projectDir()` - 21 edges
4. `next-intl` - 17 edges
5. `compilerOptions` - 17 edges
6. `prepare()` - 17 edges
7. `next` - 16 edges
8. `runEditor()` - 16 edges
9. `getProject()` - 16 edges
10. `Editor()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Decisión` --references--> `prepare()`  [INFERRED]
  docs/adr/0016-face-reframe-apple-vision.md → apps/worker/src/prepare.ts
- `Consecuencias` --references--> `toOutputMs()`  [INFERRED]
  docs/adr/0014-transitions-as-entry-effects.md → packages/core/src/edl.ts
- `Decisión` --references--> `parseEdl()`  [INFERRED]
  docs/adr/0014-transitions-as-entry-effects.md → packages/core/src/edl.ts
- `Decisión` --references--> `parseEdl()`  [INFERRED]
  docs/adr/0015-hyperframes-overlays.md → packages/core/src/edl.ts
- `Estructura` --references--> `Edit()`  [INFERRED]
  README.md → packages/video/src/Edit.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Editor model selection (Fable credits, settings, env override)** — docs_decisions_fable_usage_credits_finding, docs_adr_0013_render_browser_settings_proposals_settings_table, docs_adr_0013_render_browser_settings_proposals_valeria_editor_model_env, docs_roadmap_agente_valeria_edl [INFERRED 0.85]
- **Chat revision proposal flow (revise → edl.prev.json → diffEdl → Aplicar/Descartar)** — docs_decisions_worker_pipeline, docs_adr_0013_render_browser_settings_proposals_proposal_edl_prev, docs_adr_0013_render_browser_settings_proposals_diffedl, docs_decisions_editor_agent_cantusetool [INFERRED 0.85]

## Communities (26 total, 2 thin omitted)

### Community 0 - "db.ts"
Cohesion: 0.10
Nodes (46): GET(), TYPES, EXT, POST(), POST(), ensureBaseEdl(), guardPaths(), runEditor() (+38 more)

### Community 1 - "ref_react"
Cohesion: 0.08
Nodes (36): nextConfig, mono, RootLayout(), sans, Metrics(), Page(), Range, RANGES (+28 more)

### Community 2 - "core/src/index.ts"
Cohesion: 0.14
Nodes (24): POST(), GET(), POST(), GET(), POST(), JOB, POST(), Load() (+16 more)

### Community 3 - "db.ts"
Cohesion: 0.06
Nodes (39): Valeria (local vertical video editing agent), ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks (+31 more)

### Community 4 - "metrics/page.tsx"
Cohesion: 0.10
Nodes (41): Editor(), Files, pct(), SUGGEST, Timeline(), CopyButton(), Load(), norm() (+33 more)

### Community 5 - "worker/package.json"
Cohesion: 0.05
Nodes (42): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+34 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (31): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, ADR 0013 — Navegador de render, ajustes en SQLite y propuestas del chat (+23 more)

### Community 7 - "0015 — HyperFrames como capas WebM con alpha sobre Remotion"
Cohesion: 0.40
Nodes (4): 0015 — HyperFrames como capas WebM con alpha sobre Remotion, Consecuencias, Contexto, Decisión

### Community 8 - "Editor.tsx"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 9 - "edit/page.tsx"
Cohesion: 0.07
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+19 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 12 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 13 - "core/package.json"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 15 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 16 - "video/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 17 - "ADR 0007 vertical platform presets"
Cohesion: 1.00
Nodes (3): ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays

### Community 19 - "context.ts"
Cohesion: 0.17
Nodes (14): BIG, detectSilences(), extractAudio(), parseSilences(), probe(), run, ADR-0003, buildContext() (+6 more)

### Community 20 - "app/page.tsx"
Cohesion: 0.10
Nodes (31): Page(), Projects(), Opt, Row(), SettingsForm(), Active(), LINKS, NavLinks() (+23 more)

### Community 21 - "0014 — Transiciones como efectos de entrada, sin solapar tramos"
Cohesion: 0.33
Nodes (5): 0014 — Transiciones como efectos de entrada, sin solapar tramos, Anexo — reencuadre manual, Consecuencias, Contexto, Decisión

### Community 22 - "Valeria"
Cohesion: 0.50
Nodes (3): Arrancar, Comprobar, Valeria

### Community 23 - "faces.ts"
Cohesion: 0.17
Nodes (11): BIN, ensureBin(), faceCenter(), run, SRC, TOOL, CLI, mtime() (+3 more)

### Community 24 - "0016 — Encuadre 9:16 con Vision de macOS"
Cohesion: 0.40
Nodes (4): 0016 — Encuadre 9:16 con Vision de macOS, Consecuencias, Contexto, Decisión

## Knowledge Gaps
- **60 isolated node(s):** `@remotion/media`, `@remotion/player`, `@valeria/core`, `@valeria/video`, `react` (+55 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 244 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Render con chromeMode chrome-for-testing` connect `compilerOptions` to `db.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **What connects `@remotion/media`, `@remotion/player`, `@valeria/core` to the rest of the system?**
  _60 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09603729603729604 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `ref_react` to `metrics/page.tsx`, `core/src/index.ts`, `app/page.tsx`, `worker/package.json`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.08067375886524823 - nodes in this community are weakly interconnected._
- **Should `core/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1408199643493761 - nodes in this community are weakly interconnected._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05612244897959184 - nodes in this community are weakly interconnected._