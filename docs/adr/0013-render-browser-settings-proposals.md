# 0013 — Navegador de render, ajustes en SQLite y propuestas del chat

- Estado: aceptado
- Fecha: 2026-11-26

## Contexto
Al cerrar la fase 1 aparecieron tres decisiones que no cubrían los ADR anteriores:

1. En esta Mac, el `chrome-headless-shell` que Remotion usa por defecto nunca dispara `requestAnimationFrame` (Chrome registra `CVDisplayLinkCreateWithCGDisplay failed`). Por eso el componente raíz no carga y el render se cuelga con "Waiting for root component to load".
2. La vista de Ajustes del diseño aprobado necesita guardar la configuración, y el worker tiene que leerla.
3. El diseño muestra "Te propongo esto" con los botones Aplicar y Descartar después de cada pedido por chat.

## Decisión
1. **Render con `chromeMode: 'chrome-for-testing'`** (`apps/worker/src/render.ts`). Remotion lo descarga con `ensureBrowser`. Con ese modo, rAF funciona y el render sale bien (verificado con `pnpm --filter @valeria/worker smoke <video>`).
2. **Tabla `settings` (clave → JSON)** en SQLite, con valores por defecto en `SETTING_DEFAULTS` y validación de tipo en `setSetting`. El worker lee:
   - el modelo editor (la variable `VALERIA_EDITOR_MODEL` tiene prioridad);
   - el idioma del audio;
   - el umbral y la duración mínima de silencio.

   El formulario de Nuevo video toma de ahí la plataforma y el preset de captions por defecto.
3. **Propuesta = el EDL ya aplicado + `edl.prev.json`.** Antes de una revisión por chat, el worker guarda el EDL anterior. El preview muestra la propuesta enseguida:
   - Aplicar borra el respaldo.
   - Descartar lo restaura.

   `diffEdl` (en core) arma la lista de cambios que se muestra.

## Consecuencias
- La primera vez se descarga Chrome for Testing (~150 MB) dentro de `node_modules/.remotion`.
- Las capturas automáticas con Chrome headless de esta Mac no revelan los límites de Suspense con componentes cliente. Por eso el Editor, Nuevo y Ajustes se verifican en un navegador real; el HTML del servidor sí trae el contenido.
- Si el usuario no decide, la propuesta queda aplicada. El siguiente pedido por chat crea un nuevo respaldo.
