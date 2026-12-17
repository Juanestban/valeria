# Empezar a usar Valeria

Guía paso a paso para instalar Valeria, abrir la web, subir un video y editarlo con Claude.

## 1. Requisitos (una sola vez)

| Herramienta | Para qué | Cómo comprobar |
|---|---|---|
| macOS | Valeria detecta caras con Vision, que es de Apple | — |
| Node 22.13+ (recomendado 26) | correr la web y el worker | `node -v` |
| pnpm | instalar el monorepo | `pnpm -v` (si falta: `corepack enable`) |
| ffmpeg | leer el video, detectar silencios y renderizar | `ffmpeg -version` (si falta: `brew install ffmpeg`) |
| Xcode Command Line Tools | `swiftc`, que compila el detector de caras | `swiftc --version` (si falta: `xcode-select --install`) |
| Claude Code con tu sesión iniciada | el agente editor usa tu suscripción | `claude` y luego `/login` |

## 2. Instalar

```bash
cd ~/Documents/xhero/valeria
pnpm install
pnpm setup:whisper   # una vez: baja whisper.cpp y el modelo large-v3-turbo (~1,6 GB) a tools/whisper
```

## 3. Arrancar

```bash
pnpm dev
```

Esto levanta dos procesos a la vez:

- **Web** en <http://localhost:3000>, con la interfaz y la API.
- **Worker**, que atiende la cola guardada en SQLite: transcribe, planea con Claude y renderiza.

Las dos partes tienen que estar corriendo. Si solo corre la web, los proyectos se quedan en cola. Para usar otro puerto: `pnpm --filter @valeria/web dev -- -p 3100`.

## 4. Configurar (Ajustes)

Abre **Ajustes** en la barra lateral. Ahí puedes elegir:

- **Editora creativa:** `claude-fable-5-2` viene por defecto. Si tu plan no tiene créditos de uso para Fable (claude.ai/settings/usage), Valeria edita con `claude-opus-5-5` y lo anota en el registro.
- **Tareas simples:** `claude-haiku-5-5` escribe la descripción y los hashtags.
- **Edición por defecto:** plataforma (Shorts, Reels o TikTok), estilo de captions y umbral de silencio. Los valores por defecto son -35 dB y 400 ms.
- **Tema e idioma:** claro u oscuro, español o inglés.

Todo se guarda en SQLite, en `storage/`. Si no tocas nada, los valores por defecto funcionan.

## 4b. Cuenta y licencia
- La primera persona que crea una cuenta en `/access` es la dueña de la instalación y usa Valeria sin pagar.
- Para cobrar a otros, copia `.env.example` como `.env.local`, pon `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET` y reinicia `pnpm dev`. En local, el webhook se reenvía con `stripe listen --forward-to localhost:3000/api/stripe/webhook`.
- La clave de licencia y el botón de facturación están en Ajustes → Cuenta y licencia.

## 5. Subir un video

1. Entra a **Nuevo video**.
2. Arrastra el archivo o elígelo. Acepta MP4, MOV o WebM, en horizontal o vertical. Si es horizontal, Valeria encuadra la cara.
3. En **¿Cómo lo quieres?** escribe el prompt. Por ejemplo: *"Hazlo dinámico para Shorts, captions grandes palabra por palabra y un zoom suave cuando nombro los ingredientes."*
4. Completa título, plataforma, emoción, paleta, estilo de captions y limpieza (silencios y muletillas). La emoción y la paleta son opcionales.
5. Envía el formulario. Se abre la vista **Progreso** con las 6 etapas:
   1. **Subida.**
   2. **Transcripción:** whisper corre una sola vez por video.
   3. **Contexto:** se escribe `context.md` con el texto y los tiempos exactos.
   4. **Plan:** Claude escribe `edl.json`.
   5. **Preview.**
   6. **Render.**

## 6. Editar con Claude

En el **Editor** tienes el preview, la línea de tiempo y un chat con Valeria:

- Pide cambios en lenguaje normal, por ejemplo "más ritmo", "quita la intro" o "captions más grandes".
- Valeria propone el cambio y tú eliges **Aplicar** o **Descartar**.
- Cuando te guste, pulsa **Render final**.
- En **Exportar** descargas el MP4 en 1080×1920 y copias la descripción con hashtags.

En **Métricas** ves cuántos tokens gastó cada llamada a Claude, separados por modelo y por etapa.

## 7. ¿Hace falta configurar algo extra para usar Claude?

**No: ya está implementado.** El worker llama a Claude con el **Claude Agent SDK** usando la sesión de Claude Code de tu Mac. No necesitas API key ni archivo `.env`. Solo necesitas:

1. Haber iniciado sesión en Claude Code (`claude` y luego `/login`) con la cuenta de tu suscripción.
2. Tener `pnpm dev` corriendo, para que el worker esté activo.

**Ajustes** muestra «Conectado a tu suscripción» cuando la conexión funciona. Las llamadas consumen el uso de tu plan como cualquier sesión de Claude Code.

Variables opcionales, que nadie necesita en el uso normal:

| Variable | Efecto |
|---|---|
| `VALERIA_EDITOR_MODEL=claude-fable-5-2` | fuerza el modelo editor por encima de lo que diga Ajustes |
| `VALERIA_ROOT=/ruta` | usa otra raíz del proyecto, donde viven `storage/` y `tools/` |

## 8. Si algo falla

| Síntoma | Qué revisar |
|---|---|
| El proyecto se queda «En cola» | el worker no está corriendo; vuelve a lanzar `pnpm dev` |
| Falla la etapa de transcripción | falta `pnpm setup:whisper` |
| Falla la etapa de plan con un error de autenticación | inicia sesión en Claude Code con `claude` y luego `/login` |
| El registro dice «pide créditos de uso; sigo con claude-opus-5-5» | tu plan no tiene créditos para Fable; actívalos en claude.ai/settings/usage o déjalo así |
| «No pude leer el video» | el archivo está dañado o ffmpeg no está instalado |
| No se puede borrar un proyecto | todavía tiene un job en curso; espera a que termine |

Para comprobar la instalación sin gastar uso de Claude:

```bash
pnpm test
pnpm --filter @valeria/worker smoke ruta/al/video.mp4   # whisper → context.md → EDL base → render, sin LLM
```

## Dónde quedan los archivos

Cada proyecto vive en `storage/projects/<id>/`, que queda fuera de git:

- `source.*`: el video original.
- `transcript.json` y `context.md`: la transcripción y el contexto con tiempos.
- `edl.json`: el plan de edición.
- `output.mp4`: el render final.
- `description.txt`: la descripción con hashtags.
