# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 50 files · ~9,173 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 384 nodes · 648 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6f1d07d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Round 1 decisions (Q1-Q10)
- web/package.json
- video/package.json
- db.ts
- media.ts
- worker/package.json
- compilerOptions
- package.json
- Edit.tsx
- layout.tsx
- compilerOptions
- core/package.json
- worker/tsconfig.json
- core/tsconfig.json
- video/tsconfig.json
- 0012 — SQLite nativo de Node y toolchain fijada
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 20 edges
2. `compilerOptions` - 17 edges
3. `Phase 1: MVP (silence cut + captions)` - 17 edges
4. `runEditor()` - 14 edges
5. `prepare()` - 13 edges
6. `compilerOptions` - 11 edges
7. `Round 1 decisions (Q1-Q10)` - 11 edges
8. `Round 3 decisions (Q19-Q26)` - 11 edges
9. `Round 2 decisions (Q11-Q18)` - 11 edges
10. `setStage()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria (local vertical video editing agent)` --semantically_similar_to--> `Valeria persona (avatar, Spanish, first person, proposes before big changes)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/decisions.md
- `Valeria (local vertical video editing agent)` --references--> `pnpm monorepo layout`  [INFERRED]
  CLAUDE.md → docs/adr/0006-pnpm-monorepo.md
- `Round 1 decisions (Q1-Q10)` --conceptually_related_to--> `Document every decision in docs/ (ADRs, ROADMAP, decisions)`  [INFERRED]
  docs/decisions.md → CLAUDE.md
- `ensureBaseEdl()` --calls--> `defaultEdl()`  [EXTRACTED]
  apps/worker/src/agent.ts → packages/core/src/edl.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Phase 1 MVP pipeline: transcribe, cut silences, Fable edits EDL, preview, render** — docs_adr_0003_transcribe_once_context_file_transcript_json, docs_roadmap_silence_detection, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0004_remotion_hyperframes_remotion [INFERRED 0.85]

## Communities (17 total, 2 thin omitted)

### Community 0 - "Round 1 decisions (Q1-Q10)"
Cohesion: 0.06
Nodes (63): Valeria (local vertical video editing agent), ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks (+55 more)

### Community 1 - "web/package.json"
Cohesion: 0.05
Nodes (41): eslintConfig, dependencies, next, next-intl, react, react-dom, remotion, @remotion/media (+33 more)

### Community 2 - "video/package.json"
Cohesion: 0.06
Nodes (33): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/media (+25 more)

### Community 3 - "db.ts"
Cohesion: 0.10
Nodes (43): EDITOR_MODEL, ensureBaseEdl(), guardPaths(), runEditor(), ADR-0002, STAGE_OF, prepare(), ProjectOptions (+35 more)

### Community 4 - "media.ts"
Cohesion: 0.15
Nodes (14): BIG, detectSilences(), extractAudio(), parseSilences(), probe(), run, ADR-0003, buildContext() (+6 more)

### Community 5 - "worker/package.json"
Cohesion: 0.08
Nodes (25): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/bundler, @remotion/install-whisper-cpp, @remotion/renderer, @valeria/core, @valeria/video, devDependencies (+17 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 7 - "package.json"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 8 - "Edit.tsx"
Cohesion: 0.14
Nodes (24): ADR-0007, CaptionPreset, defaultEdl(), Edl, keepFromSilences(), outputDurationMs(), Platform, PLATFORMS (+16 more)

### Community 10 - "layout.tsx"
Cohesion: 0.17
Nodes (5): nextConfig, geistMono, geistSans, metadata, next

### Community 11 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 13 - "core/package.json"
Cohesion: 0.20
Nodes (9): exports, ./edl, name, private, scripts, test, typecheck, type (+1 more)

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 15 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 16 - "video/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

## Knowledge Gaps
- **36 isolated node(s):** `@remotion/media`, `@remotion/player`, `@valeria/core`, `@valeria/video`, `next-intl` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 187 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@remotion/install-whisper-cpp` connect `db.ts` to `worker/package.json`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Phase 1: MVP (silence cut + captions)` (e.g. with `claude-fable-5-2 as creative editor` and `context.md (Claude-readable context file)`) actually correct?**
  _`Phase 1: MVP (silence cut + captions)` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@remotion/media`, `@remotion/player`, `@valeria/core` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Round 1 decisions (Q1-Q10)` be split into smaller, more focused modules?**
  _Cohesion score 0.055905220288781934 - nodes in this community are weakly interconnected._
- **Why does `@anthropic-ai/claude-agent-sdk` connect `worker/package.json` to `db.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Should `video/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._