# 0003 — Transcribir una vez y generar un archivo de contexto para Claude

- Estado: aceptado · 2026-11-26

## Decisión
- whisper.cpp local, instalado **dentro del proyecto** en `tools/whisper` con `@remotion/install-whisper-cpp`. Modelo large-v3-turbo, timestamps por token.
- Por proyecto se generan:
  - `transcript.json`: palabras con `start`/`end` en ms (para la máquina y los captions).
  - `context.md`: frases con `[hh:mm:ss.mmm]`, silencios detectados, segmentos por tema y resumen (para Claude).
- El agente consulta esos archivos tantas veces como necesite; nunca vuelve a correr Whisper durante la edición.
