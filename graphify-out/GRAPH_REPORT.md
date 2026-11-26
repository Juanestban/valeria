# Graph Report - valeria  (2026-11-26)

## Corpus Check
- Corpus is ~2,298 words - fits in a single context window. You may not need a graph.

## Summary
- 67 nodes · 121 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 72% EXTRACTED · 28% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Fable Editor & EDL
- Project Core & Decisions
- Free Local Generative Stack
- Project Rules & i18n
- Remotion & HyperFrames Motion
- Worker, Queue & Monorepo
- Design Process & Views
- Local Agent SDK & Metrics
- Vertical Platform Presets

## God Nodes (most connected - your core abstractions)
1. `Phase 1: MVP (silence cut + captions)` - 16 edges
2. `Session 1 grilling (2026-11-26)` - 16 edges
3. `Valeria mandatory rules` - 8 edges
4. `ADR 0002 fable editor edl` - 8 edges
5. `Remotion (composition, render, Player)` - 8 edges
6. `Valeria Roadmap` - 7 edges
7. `Valeria (local vertical video editing agent)` - 6 edges
8. `ADR 0006 pnpm monorepo` - 6 edges
9. `ADR 0008 free local generative` - 6 edges
10. `ADR 0011 design process` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Valeria (local vertical video editing agent)` --semantically_similar_to--> `Valeria persona (avatar, Spanish, first person, proposes before big changes)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/decisions.md
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria (local vertical video editing agent)` --references--> `claude-fable-5-2 as creative editor`  [INFERRED]
  CLAUDE.md → docs/adr/0002-fable-editor-edl.md
- `Valeria mandatory rules` --references--> `context.md (Claude-readable context file)`  [INFERRED]
  CLAUDE.md → docs/adr/0003-transcribe-once-context-file.md
- `Valeria mandatory rules` --references--> `No view built without design approval in preview artifact`  [INFERRED]
  CLAUDE.md → docs/adr/0011-design-process.md

## Hyperedges (group relationships)
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]

## Communities (9 total, 1 thin omitted)

### Community 0 - "Fable Editor & EDL"
Cohesion: 0.27
Nodes (11): ADR 0002 fable editor edl, EDL (JSON edit decision list), claude-fable-5-2 as creative editor, claude-haiku-5-5 for trivial tasks, Plan -> preview -> chat iteration (EDL diff) -> render flow, ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms) (+3 more)

### Community 1 - "Project Core & Decisions"
Cohesion: 0.25
Nodes (10): Valeria (local vertical video editing agent), pnpm monorepo layout, ADR 0010 music deferred, Decisions log (conversation), Session 1 grilling (2026-11-26), Valeria persona (avatar, Spanish, first person, proposes before big changes), Phase 0: Foundations, Phase 4: Optional (generated music) (+2 more)

### Community 2 - "Free Local Generative Stack"
Cohesion: 0.36
Nodes (7): ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts, Upscayl / Real-ESRGAN upscale, Detected environment (Mac M4 16GB, Node 26, ffmpeg 8), Phase 3: Free local generative

### Community 4 - "Remotion & HyperFrames Motion"
Cohesion: 0.38
Nodes (7): Colors and emotions -> LUT/grading, caption colors, rhythm, ADR 0004 remotion hyperframes, HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), 16:9 to 9:16 reframe with face tracking, Phase 2: Motion and color

### Community 5 - "Worker, Queue & Monorepo"
Cohesion: 0.33
Nodes (7): ADR 0005 worker sqlite queue, SQLite job queue, Stage progress via SSE, Node worker (apps/worker), ADR 0006 pnpm monorepo, apps/web (Next.js UI + API), apps/worker (jobs: whisper, agent, render)

### Community 6 - "Design Process & Views"
Cohesion: 0.40
Nodes (6): ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings), Design artifact with the 7 views (pending approval)

### Community 7 - "Local Agent SDK & Metrics"
Cohesion: 0.50
Nodes (3): ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), Claude usage metrics (tokens, cache, USD equivalent)

### Community 8 - "Vertical Platform Presets"
Cohesion: 1.00
Nodes (3): ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays

## Knowledge Gaps
- **3 isolated node(s):** `16:9 to 9:16 reframe with face tracking`, `apps/web (Next.js UI + API)`, `Project design skills (taste-skill + designer-skills)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 6 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Session 1 grilling (2026-11-26)` connect `Project Core & Decisions` to `Fable Editor & EDL`, `Free Local Generative Stack`, `Project Rules & i18n`, `Remotion & HyperFrames Motion`, `Worker, Queue & Monorepo`, `Design Process & Views`, `Local Agent SDK & Metrics`, `Vertical Platform Presets`?**
  _High betweenness centrality (0.422) - this node is a cross-community bridge._
- **Are the 15 inferred relationships involving `Phase 1: MVP (silence cut + captions)` (e.g. with `EDL (JSON edit decision list)` and `claude-fable-5-2 as creative editor`) actually correct?**
  _`Phase 1: MVP (silence cut + captions)` has 15 INFERRED edges - model-reasoned connections that need verification._
- **What connects `16:9 to 9:16 reframe with face tracking`, `apps/web (Next.js UI + API)`, `Project design skills (taste-skill + designer-skills)` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Phase 1: MVP (silence cut + captions)` connect `Fable Editor & EDL` to `Project Core & Decisions`, `Project Rules & i18n`, `Remotion & HyperFrames Motion`, `Worker, Queue & Monorepo`, `Design Process & Views`, `Local Agent SDK & Metrics`, `Vertical Platform Presets`?**
  _High betweenness centrality (0.262) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Valeria mandatory rules` (e.g. with `context.md (Claude-readable context file)` and `next-intl i18n (es default, en prepared)`) actually correct?**
  _`Valeria mandatory rules` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Why does `Valeria Roadmap` connect `Project Core & Decisions` to `Fable Editor & EDL`, `Free Local Generative Stack`, `Remotion & HyperFrames Motion`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._