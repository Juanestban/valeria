# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 84 files · ~23,635 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 546 nodes · 1126 edges · 22 communities (21 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76afa98e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- db.ts
- next-intl
- video/package.json
- db.ts
- metrics/page.tsx
- worker/package.json
- compilerOptions
- context.ts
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
- 0014 — Transiciones como efectos de entrada, sin solapar tramos
- app/page.tsx
- Valeria

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 24 edges
2. `requireProject()` - 22 edges
3. `projectDir()` - 19 edges
4. `next-intl` - 17 edges
5. `compilerOptions` - 17 edges
6. `next` - 16 edges
7. `runEditor()` - 15 edges
8. `prepare()` - 15 edges
9. `getProject()` - 15 edges
10. `Editor()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Consecuencias` --references--> `toOutputMs()`  [INFERRED]
  docs/adr/0014-transitions-as-entry-effects.md → packages/core/src/edl.ts
- `Decisión` --references--> `parseEdl()`  [INFERRED]
  docs/adr/0014-transitions-as-entry-effects.md → packages/core/src/edl.ts
- `Estructura` --references--> `Edit()`  [INFERRED]
  README.md → packages/video/src/Edit.tsx
- `Estructura` --references--> `prepare()`  [INFERRED]
  README.md → apps/worker/src/prepare.ts
- `Estructura` --references--> `render()`  [INFERRED]
  README.md → apps/worker/src/render.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Editor model selection (Fable credits, settings, env override)** — docs_decisions_fable_usage_credits_finding, docs_adr_0013_render_browser_settings_proposals_settings_table, docs_adr_0013_render_browser_settings_proposals_valeria_editor_model_env, docs_roadmap_agente_valeria_edl [INFERRED 0.85]
- **Chat revision proposal flow (revise → edl.prev.json → diffEdl → Aplicar/Descartar)** — docs_decisions_worker_pipeline, docs_adr_0013_render_browser_settings_proposals_proposal_edl_prev, docs_adr_0013_render_browser_settings_proposals_diffedl, docs_decisions_editor_agent_cantusetool [INFERRED 0.85]

## Communities (22 total, 1 thin omitted)

### Community 0 - "db.ts"
Cohesion: 0.08
Nodes (53): JOB, POST(), EXT, POST(), POST(), ensureBaseEdl(), guardPaths(), runEditor() (+45 more)

### Community 1 - "next-intl"
Cohesion: 0.10
Nodes (28): nextConfig, mono, RootLayout(), sans, Metrics(), Page(), Range, RANGES (+20 more)

### Community 2 - "video/package.json"
Cohesion: 0.13
Nodes (26): POST(), GET(), POST(), GET(), GET(), TYPES, POST(), Load() (+18 more)

### Community 3 - "db.ts"
Cohesion: 0.06
Nodes (39): Valeria (local vertical video editing agent), ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks (+31 more)

### Community 4 - "metrics/page.tsx"
Cohesion: 0.09
Nodes (42): CAPTIONS, EMOTIONS, NewForm(), PALETTES, pct(), Form(), Page(), Editor() (+34 more)

### Community 5 - "worker/package.json"
Cohesion: 0.05
Nodes (42): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+34 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (31): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, ADR 0013 — Navegador de render, ajustes en SQLite y propuestas del chat (+23 more)

### Community 7 - "context.ts"
Cohesion: 0.17
Nodes (10): BIG, parseSilences(), ADR-0003, buildContext(), FILLERS, findFillers(), fmt(), norm() (+2 more)

### Community 8 - "Editor.tsx"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 9 - "edit/page.tsx"
Cohesion: 0.08
Nodes (25): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+17 more)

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

### Community 19 - "0014 — Transiciones como efectos de entrada, sin solapar tramos"
Cohesion: 0.33
Nodes (5): 0014 — Transiciones como efectos de entrada, sin solapar tramos, Anexo — reencuadre manual, Consecuencias, Contexto, Decisión

### Community 20 - "app/page.tsx"
Cohesion: 0.10
Nodes (31): Page(), Projects(), Opt, Row(), SettingsForm(), Active(), LINKS, NavLinks() (+23 more)

### Community 21 - "Valeria"
Cohesion: 0.50
Nodes (3): Arrancar, Comprobar, Valeria

## Knowledge Gaps
- **57 isolated node(s):** `@remotion/media`, `@remotion/player`, `@valeria/core`, `@valeria/video`, `react` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 229 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Render con chromeMode chrome-for-testing` connect `compilerOptions` to `db.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `@remotion/media`, `@remotion/player`, `@valeria/core` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07838660578386605 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next-intl` to `app/page.tsx`, `video/package.json`, `metrics/page.tsx`, `worker/package.json`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.09815078236130868 - nodes in this community are weakly interconnected._
- **Should `video/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13414634146341464 - nodes in this community are weakly interconnected._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05612244897959184 - nodes in this community are weakly interconnected._