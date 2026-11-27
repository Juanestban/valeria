# 0020 — Etapa Idea: prompt sugerido antes del plan

Fecha: 2026-11-27 · Estado: aceptada

## Contexto
El usuario quiere que, con el video ya transcrito, Valeria proponga un prompt mejor para que el reel enganche (gancho, ritmo, captions, zooms, transiciones, gráficos, color y cierre), y que la edición arranque con ese prompt. El diseño se aprobó en https://claude.ai/artifact/PxP8YQu2JqtZvwGrdM769C.

## Decisión
- Nueva etapa `idea` entre `context` y `plan` (`STAGES`). Al terminar, `prepare` encola el job `suggest` en lugar de `plan`.
- `suggest` hace una sola llamada sin herramientas con la editora (Fable con respaldo a Opus, ADR 0019) sobre context.md más la idea, la emoción y la paleta del usuario. La propuesta solo usa lo que el EDL sabe hacer, sin música ni fondos. Se guarda en `idea.json` y la llamada se mide como etapa `idea`.
- Nuevo estado de etapa `waiting`: la cola se detiene hasta que el usuario decide en Progreso. `POST /api/projects/[id]/idea` acepta tres acciones:
  - `accept`: usa el prompt editado.
  - `original`: usa la idea original.
  - `regenerate`: pide otra propuesta.
- Al decidir, se actualizan `projects.prompt` y la sección «Pedido del usuario» de context.md (`withPrompt`), y se encola `plan`. Así el agente nunca lee un pedido viejo.

## Consecuencias
- Cada video suma una llamada corta antes del plan, y ya no se edita solo sin pasar por el usuario.
- Los proyectos creados antes no tienen la fila `idea` y siguen igual.
