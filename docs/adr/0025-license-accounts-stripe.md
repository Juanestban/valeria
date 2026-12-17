# 0025 — Licencias, cuentas con SQLite y cobro con Stripe

Fecha: 2026-12-17 · Estado: aceptada

## Contexto
El usuario quiere cobrar por Valeria: el primer mes a $1, luego $20 al mes, o Enterprise a $100 en un solo pago por 12 meses. Las condiciones de Anthropic no permiten usar una suscripción de Claude para dar servicio a terceros. El usuario eligió vender **licencias**: cada cliente corre Valeria en su máquina con su propia cuenta de Claude. La licencia paga el programa, no el uso de Claude.

## Decisión
- **Cuentas en SQLite** (`users`, `sessions`):
  - Contraseñas de 12 a 256 caracteres, guardadas con scrypt (N=2^15, r=8, p=1, sal aleatoria de 16 bytes, formato `scrypt$N$r$p$sal$hash`) y comparadas con `timingSafeEqual`. Un correo inexistente pasa igual por scrypt, así que la respuesta tarda lo mismo.
  - Sesión: token aleatorio de 32 bytes en la cookie `valeria_session` (httpOnly, SameSite=Lax, Secure con https, 30 días). En la DB solo se guarda su sha256.
  - Login: 5 intentos fallidos por correo bloquean 15 minutos. El contador vive en memoria (`shortcut:` anotado).
- **El primer usuario registrado es el dueño** de la instalación: usa Valeria sin pagar. Los demás necesitan un plan activo (`access_until`).
- **Protección** (`src/proxy.ts`, que en Next 16 corre en Node):
  - Las páginas de la app y la API exigen sesión y plan. Sin sesión, la página lleva a `/access` y la API responde 401; con sesión pero sin plan, la API responde 402.
  - Toda escritura a la API debe traer un `Origin` igual al host (CSRF). Las excepciones son el webhook de Stripe, que viene firmado, y la verificación de licencia, que solo lee.
- **Stripe sin SDK** (unas pocas llamadas `fetch` a la REST API, en `core/stripe.ts`):
  - Mensual: Checkout en modo `subscription` con precio inline de $20/mes y el cupón `valeria-first-month` ($19, `duration=once`), que Valeria crea si no existe.
  - Enterprise: modo `payment` de $100 que suma 365 días al acceso, contando desde la fecha en que vence el plan actual.
  - No hay que crear productos en el panel de Stripe.
  - Webhook (`/api/stripe/webhook`): verifica la firma HMAC-SHA256 con una tolerancia de 5 minutos y es idempotente (tabla `stripe_events`). Eventos que atiende:
    - `checkout.session.completed` solo con `payment_status=paid`.
    - `invoice.paid`: renueva el plan mensual hasta el fin del periodo más 2 días de gracia.
    - `customer.subscription.deleted`: corta el acceso.
  - El Customer Portal se usa para cambiar la tarjeta o cancelar.
- **Licencia**: con el primer pago se emite una clave `VAL-XXXX-XXXX-XXXX-XXXX`, que aparece en Ajustes. `POST /api/license/verify {key}` devuelve `{valid, plan, until}` sin datos del cliente.
- **Configuración**: las claves van en `.env.local` (git la ignora). La plantilla es `.env.example`, que sí se versiona.
- **Interfaz**: `/access`, con el diseño aprobado en el artifact «Acceso y planes», más el bloque «Cuenta y licencia» en Ajustes. La landing enlaza a `/access`.

## Consecuencias
- Probado con tests (scrypt, sesiones, firma, eventos, idempotencia) y en vivo: registro, login, bloqueo, CSRF, 401/402, redirecciones y Ajustes. Stripe real todavía no se probó porque faltan las claves de prueba.
- "¿Olvidaste la contraseña?" no se construyó: necesita un servicio de correo. Por ahora, el dueño puede borrar o editar la fila en SQLite.
- Todavía no hay activación remota, es decir, una instalación de un cliente que valide su licencia contra un servidor alojado. Por ahora, cuentas y cobro viven en la misma instalación, y `license/verify` ya está para ese paso.
