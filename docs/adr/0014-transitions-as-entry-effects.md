# 0014 — Transiciones como efectos de entrada, sin solapar tramos

**Estado:** aceptada · 2026-11-26

## Contexto
La fase 2 pide transiciones entre cortes. `@remotion/transitions` solapa las dos escenas: acorta la duración total y desplaza todos los tiempos de salida. Captions, zooms y títulos se calculan con `toOutputMs(keep, …)`, así que habría que restar el solape en cada uno.

## Decisión
- El EDL tiene `transitions: [{ index, kind, durationMs }]`.
  - `kind` puede ser `punch`, `flash`, `whip` o `fade`.
  - `index ≥ 1` apunta al tramo `keep[index]` donde entra el efecto.
  - `durationMs` va de 1 a 1000.
- Cada transición es un **efecto de entrada** en el primer tramo de cuadros del clip, dentro de su `Sequence`:
  - `punch`: escala de 1.18 a 1.
  - `whip`: desplazamiento con desenfoque.
  - `flash`: velo blanco.
  - `fade`: velo negro.
- No hay solape, así que la duración y el mapeo de tiempos no cambian.
- `parseEdl` acepta EDL sin `transitions` (los de la fase 1) y los completa con `[]`.
- El system prompt del agente ahora incluye:
  - Cuándo usarlas: solo cuando cambia la idea o la toma; nunca en cortes de muletilla.
  - Un mapeo de emoción y paleta a transición, preset de captions y `grade`.

## Consecuencias
- No hay dependencia nueva y los tiempos de captions siguen exactos.
- No hay fundidos cruzados reales entre dos tomas. Si hicieran falta, se puede añadir un `kind` con solape y ajustar `toOutputMs`.
- La gradación sigue siendo un filtro CSS más un velo cálido. Las LUT (.cube) quedan pendientes.

## Anexo — reencuadre manual
- `reframe: { x: 0..1 }` es un campo opcional del EDL que se traduce a `objectPosition` del `<Video>` con `objectFit: cover`.
- Se verificó con un cuadro fijo: `apps/worker/scripts/still-reframe.ts`.
- El seguimiento de cara automático necesita un detector local (MediaPipe, YOLO-face…). Elegirlo es una decisión pendiente del usuario, porque agrega una dependencia nueva.

## Anexo — looks de color
- `grade.look` (`none|film|teal-orange|vintage|bw`) y `grade.vignette` (0–1) se implementan con filtros CSS y velos con `mix-blend-mode`. Así el Player y el render final se ven igual.
- Una LUT `.cube` real exigiría WebGL en la composición o un pase de ffmpeg solo en el render, y entonces el preview no coincidiría. Queda descartada hasta que haga falta precisión de colorista.
