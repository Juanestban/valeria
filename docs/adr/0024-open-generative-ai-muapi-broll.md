# 0024 — Open Generative AI vía Muapi: tomas de apoyo cinematográficas

Fecha: 2026-12-17 · Estado: aceptada

## Contexto
El usuario quiere ediciones más cinematográficas usando Open Generative AI (Anil-matcha/Open-Generative-AI, MIT). Ese repo es una interfaz (Next.js/Electron) sobre la API de pago de **Muapi.ai**. En un Mac solo genera imágenes en local; el video local (Wan2GP) exige GPU NVIDIA o AMD.

## Decisión
- No se vendoriza el repo. El worker llama directo a la API que usa: `POST https://api.muapi.ai/api/v1/<modelo>` con `x-api-key`, y luego `GET /api/v1/predictions/<id>/result` hasta tener la URL del MP4. Esquemas verificados en `https://api.muapi.ai/openapi.json` (2026-12-17).
- Modelo por defecto: `kling-v2.5-turbo-pro-t2v` (`aspect_ratio: "9:16"`, `duration: 5`). Se cambia con `MUAPI_VIDEO_MODEL`.
- La clave va **solo** en `<raíz>/.env.local` (`MUAPI_API_KEY`), que git ignora. `core/paths.ts` la carga con `process.loadEnvFile`, así la leen la web y el worker. Nunca se guarda en SQLite ni se muestra.
- EDL: `broll?: { atMs, durationMs (1–5 s), name, prompt }[]`, con un tope de 3 por video (`BROLL_MAX`). Remotion las dibuja a pantalla completa dentro de la gradación, debajo de títulos y captions; el audio original sigue.
- La opción **Look cinematográfico** (en Nuevo video y en Highlight Shorts) le pide al agente gradación film o teal-orange, viñeta y transiciones suaves. Solo si hay clave le permite pedir tomas de apoyo (prompt en inglés con lente, luz y movimiento de cámara). Sin la opción, el pedido dice "No uses broll".
- Tras el plan, `makeBroll` genera las tomas que faltan. Si una ya existe, no se vuelve a pagar. Si falla, se quita del EDL y se avisa en el chat.

## Consecuencias
- Cada toma consume créditos de Muapi; su precio depende del modelo y no se mide en Métricas, que solo mide Claude.
- Probado: cliente (`readResult`) con tests y render de Remotion con un clip falso en `broll`. No se probó una generación real porque no hay clave en este equipo.
- El prompt fijo del editor cambió, así que la primera ejecución vuelve a escribir la caché.
