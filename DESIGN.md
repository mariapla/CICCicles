# DESIGN.md — CIC Cicles

Dirección: **«taller editorial»**. Una escuela de diseño, interiorismo y tecnología en Gràcia. El estilo es tipografía enorme, papel y tinta, una retícula visible con líneas finas, el azul CIC para las acciones y un magenta como única nota de color. Nada de degradados, sombras ni cristal.

Los valores viven en [assets/css/tokens.css](assets/css/tokens.css). Las páginas usan los nombres de las variables, nunca valores sueltos.

## Color

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0E0E0C` | Texto principal, líneas de la retícula, secciones invertidas |
| `--paper` | `#F3F1EC` | Fondo de página |
| `--paper-2` | `#E7E4DC` | Superficies alternas (bandas, tarjetas de datos) |
| `--muted` | `#57554F` | Texto secundario (contraste 6,9:1 sobre `--paper`) |
| `--blue` | `#0061A0` | **Primario**: el azul del logo CIC. Botones principales, enlaces y foco (5,9:1 sobre `--paper`) |
| `--blue-strong` | `#004A7A` | Hover/activo del primario |
| `--magenta` | `#FF2D95` | **Acento** único (contraste 5,5:1 con `--ink`). Solo como fondo (CIC Fest, resaltados, el botón principal en secciones oscuras), siempre con texto `--ink`. Nunca como texto sobre papel |
| `--error` | `#B42318` | Errores de formulario |
| `--success` | `#1E7A46` | Confirmaciones |
| `--warning` | `#9A5800` | Avisos |

En las secciones oscuras (`--ink`) el texto es `--paper` y la acción principal pasa a ser `--magenta` con texto `--ink`, porque el azul sobre negro no llega al contraste.

No hay modo oscuro: es una decisión deliberada. El contraste lo dan las secciones invertidas.

## Tipografía

- **Bricolage Grotesque** (variable, Google Fonts): titulares e interfaz, y también el texto corrido gracias a su eje óptico. Pesos 400, 500, 700 y 800.
- **Instrument Serif** en cursiva: solo para una o dos palabras de acento dentro de un titular (p. ej. «*fent*»). Nunca en párrafos.

| Token | Tamaño | Interlineado | Uso |
|---|---|---|---|
| `--fs-mega` | clamp(56px, 13vw, 200px) | 0.88 | Titular del hero |
| `--fs-display` | clamp(40px, 7vw, 104px) | 0.95 | Títulos de sección |
| `--fs-h2` | clamp(32px, 4.5vw, 56px) | 1.0 | Nombres de ciclo, cifras |
| `--fs-h3` | clamp(22px, 2.2vw, 28px) | 1.15 | Subtítulos |
| `--fs-lead` | clamp(18px, 1.6vw, 22px) | 1.45 | Entradillas |
| `--fs-body` | 17px | 1.55 | Texto corrido |
| `--fs-small` | 14px | 1.4 | Etiquetas, pies, metadatos (en mayúsculas con espaciado 0.08em) |

Titulares con tracking negativo (-0.03em a -0.045em). Ancho de lectura máximo de 65ch. Para las palabras largas en catalán (`Microinformàtics`) se usa `hyphens: auto` con `lang="ca"`.

## Espaciado y retícula

- Escala de 4: `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 144.
- Margen lateral: `--gutter` = clamp(16px, 4vw, 48px). Ancho máximo: `--max` = 1440px.
- Separación entre secciones: `--section` = clamp(80px, 12vw, 176px).
- Retícula de 12 columnas en escritorio, 6 en tableta y 4 en móvil. Las divisiones se marcan con líneas de 1px `--ink`.

## Forma y profundidad

- Radios: `0` para imágenes, tarjetas y bloques; `999px` (píldora) solo para botones y etiquetas.
- Sin sombras. La profundidad viene de las líneas, del cambio de fondo y del solapamiento tipográfico.

## Componentes

- **Botón primario**: píldora `--blue` con texto blanco, 48px de alto mínimo y una flecha `→`. Hover: fondo `--magenta` con texto `--ink`, y la flecha se desplaza 4px. Foco: anillo de 3px `--blue` con 3px de separación. En las secciones oscuras se usa la variante `--magenta` con texto `--ink`.
- **Botón secundario**: píldora con borde de 1.5px `--ink` y fondo transparente. Hover: se rellena de `--ink` y el texto pasa a `--paper`.
- **Botón discreto**: texto subrayado con un desplazamiento de 0.2em. Hover: el subrayado se engrosa.
- **Desactivado**: opacidad 0.45 y `cursor: not-allowed`.
- **Matricula't**: siempre visible en la cabecera (botón primario). En móvil, además, una barra fija abajo.
- **Enlaces** en el texto: `--blue` subrayados.
- **Inputs**: borde inferior de 1.5px `--ink`, sin caja. Foco: borde `--blue` y anillo. Error: borde y mensaje en `--error`.
- **Índice de ciclos**: filas a todo el ancho separadas por líneas. Cada una lleva nivel, nombre grande y duración, y al pasar el ratón aparece la foto del ciclo. Sustituye a las tarjetas iguales.
- **Navegación**: logo a la izquierda, enlaces en mayúsculas pequeñas y el botón Matricula't. En móvil, un menú a pantalla completa sobre `--ink`.
- **Pie**: sección `--ink` con la palabra «CIC» gigante, los datos de contacto, cómo llegar, las escuelas del grupo y los textos legales.

## Imágenes e iconos

- Fotos reales del centro y del alumnado, a sangre o recortadas en rectángulos sin radio. En el hero, una sola foto grande con el titular encima.
- Los trabajos del alumnado se muestran grandes, con su autoría en `--fs-small`.
- Iconos: solo trazos lineales de 1.5px (estilo Lucide), dibujados en SVG en línea. Sin emojis.
- Movimiento: un marquee con los nombres de los ciclos y la foto que aparece al pasar por el índice. Todo se desactiva con `prefers-reduced-motion`.
