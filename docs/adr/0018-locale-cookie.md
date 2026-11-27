# 0018 — Idioma de la interfaz por cookie

Fecha: 2026-11-26 · Estado: aceptada · Completa: ADR 0009

## Decisión
- El usuario eligió cookie en vez de rutas `/en`: las URLs no cambian.
- `src/i18n/request.ts` lee la cookie `locale` (`es` | `en`; cualquier otro valor cae a `es`).
- El selector ES/EN (barra lateral y Ajustes) escribe la cookie y llama `router.refresh()`; no recarga la página.

## Consecuencias
- Con `cacheComponents`, la cookie es dato de la petición: el contenido del layout va dentro de un `<Suspense>`. El `<html lang>` se pinta como `es` y un script en el `<head>` lo corrige antes de pintar.
- Los textos que escribe Valeria (chat, registro, descripciones) siguen en el idioma en que habla el agente; solo la interfaz cambia.
