# 0015 — HyperFrames como capas WebM con alpha sobre Remotion

**Estado:** aceptada · 2026-11-26

## Contexto
El ADR 0004 asignó la composición base a Remotion y los motion graphics a HyperFrames. Hacía falta definir cómo se combinan y quién escribe el código de las escenas.

## Decisión
- El agente puede escribir `gfx/<name>/index.html` en la carpeta del proyecto. Es una composición HyperFrames de 1080×1920 con fondo transparente.
  - `canUseTool` solo permite escribir `edl.json` y `gfx/<name>/index.html`.
  - `name` cumple `^[a-z0-9-]{1,40}$`; `parseEdl` lo valida porque se usa como ruta de archivo.
- El EDL referencia cada capa con `graphics: [{ atMs, name }]`, con `atMs` en tiempo del video original.
- Después de validar el EDL, el worker renderiza cada escena con el CLI fijado (`packages/video/node_modules/hyperframes`):
  - Comando: `render --format webm` (VP9 con alpha, unos 20 s por tarjeta de 2 s en el M4).
  - Salida: `gfx-<name>.webm`.
  - Solo se re-renderiza si el HTML es más reciente que el WebM.
- Remotion superpone cada WebM como `<Video>` dentro de una `Sequence` en `toOutputMs(atMs)`, entre el video y títulos/captions. `@remotion/media` respeta el alpha (verificado con un cuadro fijo).
- La ruta de media de la web también sirve `gfx-*.webm`, así el Player muestra las capas.
- **Todo local**: el render corre con `HYPERFRAMES_NO_TELEMETRY=1`, solo en ese proceso, sin cambiar la configuración global del usuario.
- Si una escena falla al renderizar, se quita del EDL y se avisa en la respuesta del chat. El resto de la edición se conserva.

## Consecuencias
- Cada tarjeta suma unos 20 s al plan o la revisión.
- La primera vez, HyperFrames baja de Google Fonts las fuentes que pide la escena y las deja en `~/.cache/hyperframes`. Después ya no hay red.
- Las escenas no pasan por `hyperframes check` porque sería lento. Si la calidad visual falla seguido, se agrega `check --json` antes del render.
