# 0022 — Rediseño estilo midu.live, barra superior, landing y 404

Fecha: 2026-12-17 · Estado: aceptada

## Contexto
El usuario pidió que la interfaz se parezca a la UI y UX de https://midu.live. Antes, un review con `unslop-anything` dio 15/24 (`.unslop-anything/visits/2026-12-17-1421-home.md`). Encontró un buscador sin foco visible, contraste bajo, una barra lateral que en el móvil empujaba los proyectos fuera de la pantalla y el aspecto de "dashboard oscuro genérico". El rediseño se aprobó en el canvas https://claude.ai/artifact/LJjnvg5iiv2tsCejmpuGgo.

## Decisión
- **Tokens** (`globals.css`): fondo negro puro, superficies `#0A0A0C`/`#111114`, líneas finas `#222226`, texto `#EDEDED`/`#A3A3A8`, acento azul `#57A8FF`, rojo "en vivo" `#FF4F55` para lo que se renderiza. Se mantiene un tema claro con los mismos roles.
- **Tipografía**: Geist para el texto y **Geist Pixel** para titulares y marca. Geist Pixel viene del paquete oficial `geist` (OFL) y se copió a `src/app/fonts/` con `next/font/local`, sin añadir dependencias. No se copió ningún archivo de midu.live; solo se tomaron los valores de su hoja de estilos como referencia.
- **Retículas de líneas finas** (`.hgrid`): las tarjetas en lugar de cajas sueltas con borde.
- **Navegación**: barra superior en lugar de la lateral. En el móvil, los enlaces quedan en una fila con scroll horizontal.
- **Rutas**: grupos `(app)` (con barra) y `(site)` (landing). Proyectos pasa de `/` a `/projects`, y `/` es la landing pública. `not-found.tsx` es la página 404.
- Correcciones del review: foco visible en el buscador (`.search:focus-within`), contraste, sin "lift" al pasar el ratón, etiquetas en tipo oración y sin punto delante de cada estado. La franja "Renderizando" reemplaza al banner que repetía la primera tarjeta.

## Consecuencias
- Un enlace guardado a `/` ahora abre la landing; Proyectos vive en `/projects`.
- "Nuevo video" sale de la barra y queda como botón principal en Proyectos.
- Quedan excepciones a propósito: el brillo del botón principal y el punto rojo "en vivo", que siempre va con texto.
