# 0016 — Encuadre 9:16 con Vision de macOS

**Estado:** aceptada · 2026-11-26 (revisable: el usuario puede preferir otro detector)

## Contexto
Al recortar un video 16:9 a 9:16 con `object-fit: cover`, el recorte cae al centro y corta a quien habla si no está centrado. El ROADMAP pedía seguimiento de cara. Las opciones con dependencias nuevas (MediaPipe en Python, YOLO-face, OpenCV) suman cientos de MB y otro runtime.

## Decisión
- `tools/faces/faces.swift` usa `VNDetectFaceRectanglesRequest` de Vision, que viene con macOS: no hay descargas ni modelos.
  - El worker lo compila con `swiftc` la primera vez y el binario queda fuera de git.
- En `prepare`, si el video es horizontal y `crop916` no está desactivado:
  - ffmpeg muestrea hasta 40 cuadros a 640 px de ancho.
  - Se toma la mediana del centro de la cara más grande y se guarda en `faces.json`.
- `reframeFor(fx, w, h)` (core, con test) convierte ese centro en el `objectPosition` que lo deja en medio de la ventana 9:16. El EDL base nace con `reframe.x`, y el agente o el chat pueden ajustarlo.
- Si no hay caras o no hay Swift, se registra un aviso y el recorte queda al centro.

## Consecuencias
- Solo funciona en macOS. Es coherente con "todo local en esta Mac" (ADR 0001).
- El encuadre es uno solo para todo el video. Si alguien camina por el cuadro, el siguiente paso es un `reframe` por tramo o con keyframes.
- Verificado con un cuadro 16:9 sintético, con la cara en x≈0.23: `reframe.x=0.109` deja la cara centrada en el render final.
