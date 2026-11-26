# 0006 — Monorepo pnpm

- Estado: aceptado · 2026-11-26

```
apps/web         Next.js + React + TS (UI + API)
apps/worker      cola de jobs (whisper, agente, render)
packages/video   composiciones Remotion + HyperFrames
packages/core    tipos del EDL, esquema DB, prompts de Valeria
docs/            ADRs, ROADMAP, decisions
storage/         videos, contextos, renders (gitignored)
tools/whisper    whisper.cpp + modelos (gitignored)
```
