# 0021 — Zona segura centrada y editable por video

Fecha: 2026-11-27 · Estado: aceptada

## Contexto
La zona segura tapaba el 14 % del lado derecho y no estaba centrada. El usuario no podía ajustarla y perdía mucha área útil.

## Decisión
- `Safe = { top, bottom, side }`. `side` se aplica igual a cada lado, así que la zona siempre queda centrada. Los presets por plataforma bajan a unos 7–8 % arriba, 16–18 % abajo y 5–6 % por lado.
- El EDL acepta `safe?` (validado en 0–40 %) y `safeOf(edl)` cae al preset de la plataforma. Captions y títulos se colocan con esa zona en el Player y en el render.
- En el editor se ajusta arrastrando los bordes (o con las flechas del teclado), con campos en % o con presets. Se guarda con `POST /edl {action:"safe"}` en edl.json y en la propuesta pendiente.

## Consecuencias
- Los presets siguen siendo aproximados: medirlos contra la interfaz real de cada app.
- El agente recibe la instrucción de respetar `edl.safe` y no cambiarla.
