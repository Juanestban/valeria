# Valeria

Agente local de edición de video vertical (YouTube Shorts, Instagram Reels, TikTok) con una web propia. Subes un video y le dices cómo lo quieres. Valeria lo transcribe una vez, corta silencios y muletillas, pone captions, zooms, títulos y color, y lo renderiza en 1080×1920.

## Arrancar

```bash
pnpm install
pnpm setup:whisper    # una vez: whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper (~1,6 GB)
pnpm dev              # web en http://localhost:3000 + worker (cola SQLite)
```

Requisitos: Node 26+, pnpm, ffmpeg, y Claude Code con la sesión iniciada. El agente usa tu suscripción a través del Agent SDK; no hace falta API key.

> **Modelo editor:** por defecto es `claude-fable-5-2`. Si tu plan responde "requires usage credits", activa créditos en claude.ai/settings/usage o cambia la editora en **Ajustes** (por ejemplo, `claude-opus-5-5`). También puedes usar `VALERIA_EDITOR_MODEL=… pnpm dev`.

## Comprobar

```bash
pnpm test                                          # tests de core y worker
pnpm typecheck
pnpm --filter @valeria/worker smoke <video.mp4>    # whisper → context.md → EDL base → render, sin LLM
```

## Estructura

- `apps/web`: Next.js 16 (vistas Proyectos, Nuevo, Progreso, Editor, Exportar, Métricas y Ajustes; API y SSE).
- `apps/worker`: cola con los jobs `prepare` (ffprobe, whisper, silencios, `context.md`), `plan`/`revise` (agente) y `render` (Remotion).
- `packages/core`: EDL, SQLite (`node:sqlite`), `context.md`.
- `packages/video`: composición Remotion `Edit`.
- `storage/projects/<id>/`: `source.*`, `transcript.json`, `context.md`, `edl.json`, `output.mp4` (fuera de git).
- `docs/`: ADRs, ROADMAP y registro de decisiones.
