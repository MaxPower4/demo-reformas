# Medianera: landing para una empresa de reformas

Web de demostración, con una empresa ficticia. HTML, CSS y JavaScript, sin dependencias.

- Plano interactivo con las fases antes, obra y después
- Calculadora de presupuesto que rellena el formulario
- Formulario con validación, preparado para Formspree
- Adaptada a móvil, teclado y movimiento reducido

## Publicar en GitHub Pages
1. Crea un repositorio público, por ejemplo `demo-reformas`, y sube estos archivos.
2. En **Settings > Pages**, elige la rama `main` y la carpeta `/ (root)`.
3. Estará en `https://maxpower4.github.io/demo-reformas/`.

## Adaptarla a un cliente
- **Precios y formulario:** `js/config.js`
- **Colores:** las variables del principio de `css/estilos.css`
- **Textos, teléfono y correo:** `index.html` (el teléfono sale también en `js/app.js`)
- **Antes de publicarla:** quita la línea `noindex` y el aviso de demo, y añade aviso legal y política de privacidad.

Tipografía: Archivo, con licencia SIL Open Font License.
