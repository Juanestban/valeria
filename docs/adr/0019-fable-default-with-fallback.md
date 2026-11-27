# 0019 — Fable 5.2 por defecto con respaldo automático a Opus 5.5

Fecha: 2026-11-27 · Estado: aceptada · Reemplaza: ADR 0017

## Contexto
El usuario quiere que edite Fable 5.2, por la diferencia en animación y creatividad. Hoy su plan todavía responde "Fable 5.2 requires usage credits" (lo comprobé el 2026-11-27 con una llamada mínima del Agent SDK).

## Decisión
- `SETTING_DEFAULTS.editorModel` vuelve a ser `claude-fable-5-2`, y la base local también.
- Si el plan rechaza el modelo por créditos, `runEditor` anota un aviso en el registro y repite el mismo plan o la misma revisión con `claude-opus-5-5`. El mensaje del usuario no se duplica.
- El día que el usuario active créditos en claude.ai/settings/usage, se usa Fable sin tocar nada.

## Consecuencias
- Cada plan sin créditos hace primero un intento fallido con Fable. Ese intento no gasta tokens, solo agrega unos segundos.
- Métricas registra el modelo que de verdad editó.
