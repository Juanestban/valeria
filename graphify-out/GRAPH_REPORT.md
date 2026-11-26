# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 39 files · ~5,600 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 315 nodes · 420 edges · 21 communities (17 shown, 4 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `639fe4fb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Round 1 decisions (Q1-Q10)
- web/package.json
- video/package.json
- db.ts
- Phase 1: MVP (silence cut + captions)
- worker/package.json
- compilerOptions
- package.json
- edl.ts
- paths.ts
- layout.tsx
- compilerOptions
- dependencies
- core/package.json
- worker/tsconfig.json
- core/tsconfig.json
- video/tsconfig.json
- video/src/index.ts
- 0012 — SQLite nativo de Node y toolchain fijada
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 18 edges
2. `compilerOptions` - 17 edges
3. `Phase 1: MVP (silence cut + captions)` - 17 edges
4. `compilerOptions` - 11 edges
5. `Round 3 decisions (Q19-Q26)` - 11 edges
6. `Round 1 decisions (Q1-Q10)` - 11 edges
7. `Round 2 decisions (Q11-Q18)` - 11 edges
8. `ADR 0002 fable editor edl` - 9 edges
9. `Valeria mandatory rules` - 8 edges
10. `Remotion (composition, render, Player)` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria (local vertical video editing agent)` --semantically_similar_to--> `Valeria persona (avatar, Spanish, first person, proposes before big changes)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/decisions.md
- `Valeria (local vertical video editing agent)` --references--> `pnpm monorepo layout`  [INFERRED]
  CLAUDE.md → docs/adr/0006-pnpm-monorepo.md
- `Round 1 decisions (Q1-Q10)` --conceptually_related_to--> `Document every decision in docs/ (ADRs, ROADMAP, decisions)`  [INFERRED]
  docs/decisions.md → CLAUDE.md
- `Valeria mandatory rules` --references--> `context.md (Claude-readable context file)`  [INFERRED]
  CLAUDE.md → docs/adr/0003-transcribe-once-context-file.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Phase 1 MVP pipeline: transcribe, cut silences, Fable edits EDL, preview, render** — docs_adr_0003_transcribe_once_context_file_transcript_json, docs_roadmap_silence_detection, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0004_remotion_hyperframes_remotion [INFERRED 0.85]

## Communities (21 total, 4 thin omitted)

### Community 0 - "Round 1 decisions (Q1-Q10)"
Cohesion: 0.08
Nodes (31): Valeria (local vertical video editing agent), ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), Claude usage metrics (tokens, cache, USD equivalent), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts (+23 more)

### Community 1 - "web/package.json"
Cohesion: 0.06
Nodes (30): eslintConfig, devDependencies, eslint, eslint-config-next, @types/node, @types/react, @types/react-dom, typescript (+22 more)

### Community 2 - "video/package.json"
Cohesion: 0.07
Nodes (28): dependencies, hyperframes, react, react-dom, remotion, @remotion/captions, @remotion/cli, @remotion/player (+20 more)

### Community 3 - "db.ts"
Cohesion: 0.15
Nodes (24): addMessage(), claimJob(), createProject(), enqueue(), finishJob(), getDb(), getLogs(), getMessages() (+16 more)

### Community 4 - "Phase 1: MVP (silence cut + captions)"
Cohesion: 0.12
Nodes (32): ADR 0002 fable editor edl, Colors and emotions -> LUT/grading, caption colors, rhythm, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks, Plan -> preview -> chat iteration (EDL diff) -> render flow, ADR 0003 transcribe once context file, context.md (Claude-readable context file) (+24 more)

### Community 5 - "worker/package.json"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/claude-agent-sdk, @remotion/install-whisper-cpp, @valeria/core, @valeria/video, devDependencies, tsx, @valeria/core (+12 more)

### Community 6 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 7 - "package.json"
Cohesion: 0.11
Nodes (17): devDependencies, @types/node, typescript, engines, node, @types/node, typescript, name (+9 more)

### Community 8 - "edl.ts"
Cohesion: 0.17
Nodes (13): ADR-0002, CaptionPreset, defaultEdl(), Edl, keepFromSilences(), outputDurationMs(), parseEdl(), Platform (+5 more)

### Community 9 - "paths.ts"
Cohesion: 0.18
Nodes (7): DB_PATH, ROOT, STORAGE_DIR, WHISPER_DIR, WHISPER_MODEL, WHISPER_VERSION, @remotion/install-whisper-cpp

### Community 10 - "layout.tsx"
Cohesion: 0.17
Nodes (5): nextConfig, geistMono, geistSans, metadata, next

### Community 11 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 12 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, next, next-intl, react, react-dom, remotion, @remotion/player, @valeria/core (+1 more)

### Community 13 - "core/package.json"
Cohesion: 0.22
Nodes (8): exports, name, private, scripts, test, typecheck, type, version

### Community 14 - "worker/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 15 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 16 - "video/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

## Knowledge Gaps
- **31 isolated node(s):** `@remotion/player`, `@valeria/core`, `@valeria/video`, `next-intl`, `react` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 170 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@remotion/install-whisper-cpp` connect `paths.ts` to `worker/package.json`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Phase 1: MVP (silence cut + captions)` (e.g. with `claude-fable-5-2 as creative editor` and `context.md (Claude-readable context file)`) actually correct?**
  _`Phase 1: MVP (silence cut + captions)` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@remotion/player`, `@valeria/core`, `@valeria/video` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Round 1 decisions (Q1-Q10)` be split into smaller, more focused modules?**
  _Cohesion score 0.08461538461538462 - nodes in this community are weakly interconnected._
- **Why does `Phase 1: MVP (silence cut + captions)` connect `Phase 1: MVP (silence cut + captions)` to `Round 1 decisions (Q1-Q10)`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Why does `next` connect `layout.tsx` to `web/package.json`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._