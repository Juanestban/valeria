# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 94 files · ~27,681 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 591 nodes · 1271 edges · 22 communities (20 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a02aa844`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- export/page.tsx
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

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 25 edges
2. `projectDir()` - 23 edges
3. `requireProject()` - 22 edges
4. `getProject()` - 18 edges
5. `next-intl` - 17 edges
6. `compilerOptions` - 17 edges
7. `next` - 16 edges
8. `runEditor()` - 16 edges
9. `prepare()` - 15 edges
10. `Log de decisiones (conversacion)` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria mandatory rules` --references--> `No view built without design approval in preview artifact`  [INFERRED]
  CLAUDE.md → docs/adr/0011-design-process.md
- `POST()` --calls--> `addMessage()`  [EXTRACTED]
  apps/web/src/app/api/projects/[id]/edl/route.ts → packages/core/src/db.ts
- `POST()` --calls--> `projectDir()`  [EXTRACTED]
  apps/web/src/app/api/projects/[id]/edl/route.ts → packages/core/src/paths.ts
- `GET()` --calls--> `getProject()`  [EXTRACTED]
  apps/web/src/app/api/projects/[id]/events/route.ts → packages/core/src/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Face reframe pipeline (faces.swift -> faces.json -> reframeFor -> reframe.x)** — docs_adr_0016_face_reframe_apple_vision_faces_swift, docs_adr_0016_face_reframe_apple_vision_faces_json, docs_adr_0016_face_reframe_apple_vision_reframefor, docs_adr_0014_transitions_as_entry_effects_reframe_field [EXTRACTED 1.00]
- **Fase 2 movimiento y color deliverables** — docs_roadmap_fase_2, docs_adr_0014_transitions_as_entry_effects_adr, docs_adr_0015_hyperframes_overlays_adr, docs_adr_0016_face_reframe_apple_vision_adr [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **EDL schema extensions validated by parseEdl** — docs_adr_0014_transitions_as_entry_effects_parseedl, docs_adr_0014_transitions_as_entry_effects_reframe_field, docs_adr_0015_hyperframes_overlays_graphics_field, docs_adr_0014_transitions_as_entry_effects_entry_effect_transitions, docs_adr_0014_transitions_as_entry_effects_grade_looks [INFERRED 0.85]

## Communities (22 total, 2 thin omitted)

### Community 0 - "export/page.tsx"
Cohesion: 0.17
Nodes (19): Metrics(), Page(), Range, RANGES, secs(), total(), usd(), LEVEL (+11 more)

### Community 1 - "db.ts"
Cohesion: 0.09
Nodes (48): EXT, POST(), POST(), ensureBaseEdl(), runEditor(), ADR-0002, describe(), guardPaths() (+40 more)

### Community 2 - "Valeria mandatory rules"
Cohesion: 0.06
Nodes (39): Valeria (local vertical video editing agent), ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks (+31 more)

### Community 3 - "db.ts"
Cohesion: 0.07
Nodes (39): ADR 0013 - Navegador de render, ajustes en SQLite y propuestas del chat, diffEdl (core), Capturas con Chrome --headless=new y --virtual-time-budget, Tabla settings (clave -> JSON) en SQLite con SETTING_DEFAULTS y setSetting, ADR 0014 - Transiciones como efectos de entrada, Mapeo emocion/paleta -> transicion, captions y grade en el system prompt, parseEdl, Campo EDL reframe {x} -> objectPosition (+31 more)

### Community 4 - "metrics/page.tsx"
Cohesion: 0.05
Nodes (43): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+35 more)

### Community 5 - "worker/package.json"
Cohesion: 0.06
Nodes (48): nextConfig, mono, RootLayout(), sans, CAPTIONS, EMOTIONS, NewForm(), PALETTES (+40 more)

### Community 6 - "compilerOptions"
Cohesion: 0.07
Nodes (50): Editor(), Files, pct(), SUGGEST, Timeline(), CopyButton(), Load(), norm() (+42 more)

### Community 7 - "core/src/index.ts"
Cohesion: 0.16
Nodes (24): POST(), GET(), POST(), GET(), GET(), TYPES, POST(), JOB (+16 more)

### Community 8 - "Editor.tsx"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 9 - "edit/page.tsx"
Cohesion: 0.10
Nodes (22): Load(), Page(), BIN, ensureBin(), faceCenter(), run, SRC, TOOL (+14 more)

### Community 10 - "app/page.tsx"
Cohesion: 0.08
Nodes (24): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+16 more)

### Community 11 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 12 - "compilerOptions"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 13 - "core/package.json"
Cohesion: 0.16
Nodes (10): apps/web AGENTS.md (Next.js agent rules), next generate-agent-files.js (re-adds block on next dev), ADR 0012 — SQLite nativo de Node y toolchain fijada, CLIs globales @remotion/cli y hyperframes, Versiones fijadas (Next 16.4.6, React 19.3, Remotion 4.0.547, HyperFrames 0.9.100, Agent SDK 0.3.332, next-intl 4.16.2), Skills de Remotion/HyperFrames en el proyecto, whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper, allowBuilds (sharp/unrs-resolver off; esbuild, @parcel/watcher, @swc/core on) (+2 more)

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 15 - "core/tsconfig.json"
Cohesion: 0.18
Nodes (10): exports, ./context, ./edl, name, private, scripts, test, typecheck (+2 more)

### Community 16 - "video/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 17 - "ADR 0007 vertical platform presets"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 18 - "0012 — SQLite nativo de Node y toolchain fijada"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 19 - "ADR 0007 vertical platform presets"
Cohesion: 1.00
Nodes (3): ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays

## Knowledge Gaps
- **62 isolated node(s):** `@remotion/media`, `@remotion/player`, `@valeria/core`, `@valeria/video`, `react` (+57 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 233 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next-intl` connect `worker/package.json` to `export/page.tsx`, `edit/page.tsx`, `metrics/page.tsx`, `compilerOptions`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `@remotion/media`, `@remotion/player`, `@valeria/core` to the rest of the system?**
  _62 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0945273631840796 - nodes in this community are weakly interconnected._
- **Why does `next` connect `worker/package.json` to `export/page.tsx`, `metrics/page.tsx`, `compilerOptions`, `core/src/index.ts`, `edit/page.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Valeria mandatory rules` be split into smaller, more focused modules?**
  _Cohesion score 0.05612244897959184 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `db.ts` to `app/page.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0666049953746531 - nodes in this community are weakly interconnected._