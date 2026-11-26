# 0011 — Proceso y dirección de diseño

- Estado: aceptado · 2026-11-26

## Decisión
- Skills instaladas en el proyecto (`.claude/skills`): `design-taste-frontend` (Leonxlnx/taste-skill) y, de julianoczkowski/designer-skills, `frontend-design`, `design-tokens`, `design-review`, `information-architecture` y `design-brief`. Se revisaron antes de usarlas: los scripts solo hacen capturas con Chrome headless y descargan iconos.
- Estética "estudio oscuro pro": grafito, un acento vibrante, tipografía mono para timestamps. Oscuro por defecto con toggle a claro; el cambio de tema usa un revelado circular desde el botón (View Transitions API).
- Vistas: Proyectos, Nuevo proyecto, Editor (Player + chat + timeline + transcript), Progreso por etapas, Exportar, Métricas, Ajustes.
- Ninguna vista se construye sin aprobación previa en el artifact de preview.
