# Graph Report - valeria  (2026-11-26)

## Corpus Check
- 16 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 74 nodes · 151 edges · 10 communities
- Extraction: 75% EXTRACTED · 25% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Design Process & Views
- Project Rules & i18n
- Remotion, HyperFrames & Generative
- Local Agent SDK, Queue & Metrics
- Fable Editor & Iteration Flow
- Platform Presets & Color
- Transcribe Once & MVP
- Project Core & Decisions
- EDL & Deterministic Render
- pnpm Monorepo

## God Nodes (most connected - your core abstractions)
1. `Phase 1: MVP (silence cut + captions)` - 17 edges
2. `Round 1 decisions (Q1-Q10)` - 11 edges
3. `Round 2 decisions (Q11-Q18)` - 11 edges
4. `Round 3 decisions (Q19-Q26)` - 11 edges
5. `ADR 0002 fable editor edl` - 9 edges
6. `Valeria mandatory rules` - 8 edges
7. `Remotion (composition, render, Player)` - 8 edges
8. `Valeria Roadmap` - 8 edges
9. `Valeria (local vertical video editing agent)` - 7 edges
10. `ADR 0008 free local generative` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Valeria (local vertical video editing agent)` --semantically_similar_to--> `Valeria persona (avatar, Spanish, first person, proposes before big changes)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/decisions.md
- `Measure every Claude call in SQLite` --semantically_similar_to--> `Claude usage metrics (tokens, cache, USD equivalent)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/adr/0005-worker-sqlite-queue.md
- `Valeria (local vertical video editing agent)` --references--> `pnpm monorepo layout`  [INFERRED]
  CLAUDE.md → docs/adr/0006-pnpm-monorepo.md
- `Valeria (local vertical video editing agent)` --references--> `claude-fable-5-2 as creative editor`  [INFERRED]
  CLAUDE.md → docs/adr/0002-fable-editor-edl.md
- `Valeria mandatory rules` --references--> `context.md (Claude-readable context file)`  [INFERRED]
  CLAUDE.md → docs/adr/0003-transcribe-once-context-file.md

## Hyperedges (group relationships)
- **EDL edit and render pipeline** — docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_plan_preview_iterate_render_flow, docs_adr_0004_remotion_hyperframes_remotion, docs_adr_0004_remotion_hyperframes_hyperframes, docs_adr_0002_fable_editor_edl_deterministic_render [EXTRACTED 1.00]
- **Free local generative stack** — docs_adr_0008_free_local_generative_mflux, docs_adr_0008_free_local_generative_rembg_birefnet, docs_adr_0008_free_local_generative_upscayl_real_esrgan, docs_adr_0008_free_local_generative_gemini_fallback, docs_adr_0008_free_local_generative_parallax_ken_burns_substitute [EXTRACTED 1.00]
- **Transcribe-once context pipeline** — docs_adr_0003_transcribe_once_context_file_whisper_cpp, docs_adr_0003_transcribe_once_context_file_transcript_json, docs_adr_0003_transcribe_once_context_file_context_md, docs_adr_0002_fable_editor_edl_fable_editor [EXTRACTED 1.00]
- **Phase 1 MVP pipeline: transcribe, cut silences, Fable edits EDL, preview, render** — docs_adr_0003_transcribe_once_context_file_transcript_json, docs_roadmap_silence_detection, docs_adr_0002_fable_editor_edl_edl_json, docs_adr_0002_fable_editor_edl_fable_editor, docs_adr_0004_remotion_hyperframes_remotion [INFERRED 0.85]

## Communities (10 total, 0 thin omitted)

### Community 0 - "Design Process & Views"
Cohesion: 0.30
Nodes (11): ADR 0011 design process, Circular theme reveal (View Transitions API), Dark pro studio aesthetic, Project design skills (taste-skill + designer-skills), Seven views (Projects, New, Editor, Progress, Export, Metrics, Settings), Design tokens (graphite bg, lime accent #D4FF3F, Geist + Geist Mono), Detected environment (Mac M4 16GB, Node 26, ffmpeg 8), Round 3 decisions (Q19-Q26) (+3 more)

### Community 1 - "Project Rules & i18n"
Cohesion: 0.20
Nodes (6): ADR 0009 i18n, next-intl i18n (es default, en prepared), ADR 0010 music deferred, Local-only git with Conventional Commits, Round 1 decisions (Q1-Q10), Phase 4: Optional (generated music)

### Community 2 - "Remotion, HyperFrames & Generative"
Cohesion: 0.29
Nodes (10): ADR 0004 remotion hyperframes, HyperFrames (HTML -> MP4 motion graphics), Remotion (composition, render, Player), packages/video (Remotion + HyperFrames compositions), ADR 0008 free local generative, Gemini (Nano Banana) free-tier fallback, mflux (Flux Schnell / Kontext on MLX), rembg / BiRefNet cutouts (+2 more)

### Community 3 - "Local Agent SDK, Queue & Metrics"
Cohesion: 0.28
Nodes (7): ADR 0001 local agent sdk subscription, Claude Agent SDK (user subscription), ADR 0005 worker sqlite queue, Claude usage metrics (tokens, cache, USD equivalent), SQLite job queue, Stage progress via SSE, Node worker (apps/worker)

### Community 4 - "Fable Editor & Iteration Flow"
Cohesion: 0.53
Nodes (5): ADR 0002 fable editor edl, claude-haiku-5-5 for trivial tasks, Plan -> preview -> chat iteration (EDL diff) -> render flow, Round 2 decisions (Q11-Q18), Word-highlight pop captions

### Community 5 - "Platform Presets & Color"
Cohesion: 0.40
Nodes (6): Colors and emotions -> LUT/grading, caption colors, rhythm, ADR 0007 vertical platform presets, Vertical platform presets (Shorts, Reels, TikTok; 1080x1920 30fps), Per-platform safe zone for captions/overlays, 16:9 to 9:16 reframe with face tracking, Phase 2: Motion and color

### Community 6 - "Transcribe Once & MVP"
Cohesion: 0.60
Nodes (6): claude-fable-5-2 as creative editor, ADR 0003 transcribe once context file, context.md (Claude-readable context file), transcript.json (word timestamps in ms), whisper.cpp in tools/whisper (large-v3-turbo), Phase 1: MVP (silence cut + captions)

### Community 7 - "Project Core & Decisions"
Cohesion: 0.60
Nodes (5): Valeria (local vertical video editing agent), Decisions log (conversation), Valeria persona (avatar, Spanish, first person, proposes before big changes), Phase 0: Foundations, Valeria Roadmap

### Community 8 - "EDL & Deterministic Render"
Cohesion: 0.50
Nodes (3): EDL (JSON edit decision list), packages/core (EDL types, DB schema, prompts), Silence detection (ffmpeg) to EDL cuts

### Community 9 - "pnpm Monorepo"
Cohesion: 0.50
Nodes (4): ADR 0006 pnpm monorepo, apps/web (Next.js UI + API), apps/worker (jobs: whisper, agent, render), pnpm monorepo layout

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Phase 1: MVP (silence cut + captions)` connect `Transcribe Once & MVP` to `Design Process & Views`, `Project Rules & i18n`, `Remotion, HyperFrames & Generative`, `Local Agent SDK, Queue & Metrics`, `Fable Editor & Iteration Flow`, `Platform Presets & Color`, `Project Core & Decisions`, `EDL & Deterministic Render`, `pnpm Monorepo`?**
  _High betweenness centrality (0.275) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Phase 1: MVP (silence cut + captions)` (e.g. with `claude-fable-5-2 as creative editor` and `context.md (Claude-readable context file)`) actually correct?**
  _`Phase 1: MVP (silence cut + captions)` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Why does `Valeria Roadmap` connect `Project Core & Decisions` to `Design Process & Views`, `Project Rules & i18n`, `Remotion, HyperFrames & Generative`, `Platform Presets & Color`, `Transcribe Once & MVP`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Why does `Round 1 decisions (Q1-Q10)` connect `Project Rules & i18n` to `Design Process & Views`, `Remotion, HyperFrames & Generative`, `Local Agent SDK, Queue & Metrics`, `Fable Editor & Iteration Flow`, `Platform Presets & Color`, `Transcribe Once & MVP`, `Project Core & Decisions`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._