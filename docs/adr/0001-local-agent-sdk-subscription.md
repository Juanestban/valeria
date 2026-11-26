# 0001 — App local con Claude Agent SDK y la suscripción del usuario

- Estado: aceptado · 2026-11-26

## Contexto
El usuario quiere usar Claude con su suscripción (Pro/Max), no con una API key de pago por token.

## Decisión
El backend invoca a Valeria con el **Claude Agent SDK**, que reutiliza la sesión de Claude Code ya iniciada en la máquina. La app es **solo local** (localhost, un usuario, sin auth).

## Consecuencias
- No se puede desplegar en la nube (Vercel, etc.).
- Las métricas salen del `usage` que devuelve el SDK; los límites reales del plan (ventana de 5 h o semanal) no se pueden consultar por API.
