# 0012 — SQLite nativo de Node y toolchain fijada

- Estado: aceptado · 2026-11-26

## Decisión
- SQLite con el módulo integrado **`node:sqlite`** (Node ≥ 22.13; aquí Node 26, SQLite 3.54). No se agrega `better-sqlite3`: así no hay que compilar binarios nativos y el worker y Next comparten la misma API.
- Versiones fijadas: Next 16.4.6, React 19.3, Remotion 4.0.547 (`remotion`, `@remotion/player`, `@remotion/renderer`, `@remotion/captions`, `@remotion/cli`), HyperFrames 0.9.100, `@anthropic-ai/claude-agent-sdk` 0.3.332, next-intl 4.16.2.
- whisper.cpp 1.7.6 + modelo `large-v3-turbo`, instalados con `pnpm setup:whisper` en `tools/whisper` (fuera de git).
- Globales (pedido del usuario): `@remotion/cli` y `hyperframes` con `npm i -g`. El proyecto usa siempre las versiones fijadas del workspace.
- Paquetes internos: TypeScript sin build (`exports` apunta a `src/*.ts`); Next los transpila (`transpilePackages`) y el worker los corre con `tsx`.
- Skills de Claude Code en el proyecto: `hyperframes`, `hyperframes-cli`, `remotion-best-practices`, `remotion-captions`, `remotion-render`, `remotion-multimedia`, `remotion-interactivity`.
