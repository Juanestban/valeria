# Valeria

Agente local de edición de video vertical (YouTube Shorts, Instagram Reels, TikTok) con una web propia. Subes un video y le dices cómo lo quieres. Valeria lo transcribe una vez, corta silencios y muletillas, pone captions, zooms, títulos, transiciones, looks de color y motion graphics de HyperFrames. Si el video es horizontal, encuadra la cara. Lo renderiza en 1080×1920 y te deja una descripción con hashtags.

## Arrancar

Guía completa paso a paso: [docs/GETTING-STARTED.md](docs/GETTING-STARTED.md).

```bash
pnpm install
pnpm setup:whisper    # una vez: whisper.cpp 1.7.6 + large-v3-turbo en tools/whisper (~1,6 GB)
pnpm dev              # web en http://localhost:3000 + worker (cola SQLite)
```

Requisitos: macOS, Node 26+, pnpm, ffmpeg, Xcode o sus Command Line Tools (`swiftc`, para detectar caras con Vision) y Claude Code con la sesión iniciada. El agente usa tu suscripción a través del Agent SDK; no hace falta API key.

> **Modelo editor:** por defecto es `claude-fable-5-2` (ADR 0019). Si tu plan no tiene créditos de uso para Fable (claude.ai/settings/usage), Valeria edita con `claude-opus-5-5` y lo anota en el registro. También puedes usar `VALERIA_EDITOR_MODEL=… pnpm dev`.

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
- `tools/`: whisper.cpp y el detector de caras `faces.swift`; los binarios se generan al usarlos y quedan fuera de git.
- `storage/projects/<id>/`: `source.*`, `transcript.json`, `context.md`, `faces.json`, `edl.json`, `gfx/<name>/index.html` → `gfx-<name>.webm`, `output.mp4`, `description.txt` (fuera de git).
- `docs/`: ADRs, ROADMAP y registro de decisiones.
