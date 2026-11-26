# 0008 — Escenarios y objetos generativos con herramientas gratuitas y locales (fase 3)

- Estado: aceptado · 2026-11-26

## Contexto
Se quiere algo tipo Magnific pero gratis. No existe un equivalente generativo, gratuito y local de Magnific; lo gratuito disponible son upscalers clásicos. "En tiempo real" no es viable: cada generación tarda de segundos a minutos.

## Decisión
- Imagen y edición de frames: **mflux** (Flux en MLX, nativo de Apple Silicon). Flux Schnell para generar; Flux Kontext para insertar objetos en un frame. Entre 30 s y 2 min por imagen en un M4 de 16 GB.
- Recortes: **rembg / BiRefNet** → PNG con transparencia, animado por Remotion.
- Upscale: **Upscayl / Real-ESRGAN**.
- Video generativo: no hay opción viable con 16 GB; se sustituye por imagen + parallax/Ken Burns en Remotion.
- Respaldo opcional: Gemini (Nano Banana) en la capa gratuita de Google AI Studio.
