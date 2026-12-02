# CIC Cicles — web

Web estática: HTML, CSS y un poco de JavaScript. No necesita WordPress ni instalar nada.

- **Verla:** abre `index.html` con doble clic.
- **Publicarla:** sube la carpeta entera (sin `.git`) a cualquier hosting estático, como el servidor actual, Netlify o Cloudflare Pages.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Todos los textos de la página | `index.html`, en catalán y separado por secciones (`<!-- ============ CICLES ============ -->`, etc.) |
| Enlace del botón **Matricula't** | `assets/js/main.js`, en la línea `const MATRICULA_URL = '';`: pon la dirección entre las comillas y todos los botones de la web llevarán allí |
| Colores, tipografías y espacios | `assets/css/tokens.css` (las decisiones están explicadas en `DESIGN.md`) |
| Estilos | `assets/css/styles.css` |
| Fotos | `assets/img/` |

## Cambios habituales

- **Cambiar una foto:** sustituye el archivo en `assets/img/` por otro con el mismo nombre, o cambia el `src="..."` en `index.html`. Actualiza también el texto `alt="..."`, que describe la foto para quien no la ve.
- **Añadir un ciclo:** en `index.html`, copia un bloque `<li class="index-item" ...>` completo de la sección CICLES y cambia los textos, el número y la foto (en `data-img` y en `<img>`). Actualiza también el contador `(05)`.
- **Cambiar una cifra o un testimonio:** edita el texto directamente en su sección.
