# 0005 — Worker local, cola en SQLite, progreso por SSE y métricas

- Estado: aceptado · 2026-11-26

## Decisión
- Next.js sirve la UI y la API. Un worker Node aparte (`apps/worker`) toma jobs de una cola en SQLite: transcripción, agente y render. `pnpm dev` levanta ambos.
- Etapas: subida → transcripción → contexto → plan (Fable) → preview → render. Cada etapa guarda su estado y duración; la UI la sigue por SSE.
- Métricas: cada llamada a Claude registra modelo, etapa, proyecto, tokens in/out/caché, duración y el USD equivalente en API (solo como referencia).
