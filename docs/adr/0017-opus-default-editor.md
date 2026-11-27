# 0017 — Opus 5.5 como editora por defecto

Fecha: 2026-11-26 · Estado: reemplazada por ADR 0019 · Modifica: ADR 0002

## Contexto
ADR 0002 eligió `claude-fable-5-2` como editora. Con la suscripción actual, el Agent SDK responde "Fable 5.2 requires usage credits", así que ninguna edición llegaba a escribirse. Todo el flujo (plan, chat, transiciones, HyperFrames, reencuadre) se verificó con `claude-opus-5-5`.

## Decisión
- El usuario eligió Opus 5.5 como editora por defecto (`SETTING_DEFAULTS.editorModel`).
- Fable 5.2 sigue en el selector de Ajustes; si el plan lo rechaza, el worker muestra un mensaje claro con las dos salidas.
- El resto de ADR 0002 (EDL en JSON, render determinista) no cambia.

## Consecuencias
- Los ajustes ya guardados en SQLite se respetan; solo cambia el valor por defecto. La base local se actualizó a Opus a pedido del usuario.
