# Clase 6 - Box Model y Layouts

La clase pasada fue sobre **qué color y qué tamaño**. Esta es sobre **cuánto espacio ocupa cada
cosa y dónde se ubica**.

Todo lo que ves en una página — un texto, un botón, una foto — es una caja rectangular invisible.
Entender esa caja es entender la mayor parte del CSS.

Las carpetas se llaman igual que los títulos de las slides. En cada una:

- `inicio/` — los archivos con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — los mismos ya terminados, para comparar.
- `README.md` — los pasos de esa slide.

| Carpeta | Slide | Archivos |
| :--- | :--- | :--- |
| `LC01-modelo-de-caja-con-el-inspector` | Modelo de caja con el inspector | `index.html`, `style.css` |
| `LC02-display-y-ocultar-elementos-en-vivo` | display y ocultar elementos en vivo | `display.html`, `style.css` |
| `LC03-los-cinco-tipos-de-position` | Los cinco tipos de position | `index.html`, `style.css` |
| `LC04-pseudo-clases-y-transiciones` | Pseudo-clases y transiciones en vivo | `index.html`, `style.css` |
| `EJERCICIO-la-tarjeta-de-producto` | La tarjeta de producto | `index.html`, `styles.css` + `pasos.md` |

## Cómo se abre

Clic derecho sobre el `.html` → **Open with Live Server**, con el editor y el navegador lado a
lado. Y esta clase suma una herramienta: **las DevTools (F12), en la pestaña Elements**.

Seleccioná cualquier elemento y mirá abajo del panel de estilos: ahí está el **diagrama de la
caja**, con los números reales de content, padding, border y margin. Pasá el mouse por cada capa
y el navegador te la resalta en la página. Es la forma de no volver a confundirlos.

## Seis cosas para no olvidarse

- **Toda caja tiene cuatro capas**: `content` (la obra), `padding` (el paspartú), `border` (el
  marco) y `margin` (la distancia en la pared).
- **El padding empuja hacia adentro y toma el color de fondo; el margin empuja a las vecinas y
  siempre es transparente.** Es la confusión más común del modelo de caja.
- **`box-sizing: border-box` va en la línea 1 de tu CSS, siempre.** Sin él, una caja de
  `width: 300px` con 40 de padding y 10 de borde mide 400px. Con él mide 300px, que es lo que
  pediste.
- **Un elemento `inline` ignora el `width` y el `height`**, y no te avisa: no hay error en la
  consola. Si necesitás darle tamaño, es `inline-block`.
- **`display: none` saca la caja del flujo** (los vecinos ocupan su lugar); **`visibility:
  hidden` deja el hueco** reservado.
- **Un `absolute` se ancla al primer padre con `position`.** Si ninguno lo tiene, se va a la
  esquina de la página entera. Es el bug número uno de posicionamiento.
- **La `transition` va en la regla normal, no adentro del `:hover`.** Si la ponés en el
  `:hover`, el cambio entra suave y sale de golpe.
- **Animá `transform` y `opacity`, nunca `left` ni `width`.** Las primeras las resuelve la placa
  de video; las otras obligan al navegador a recalcular la página entera en cada cuadro.

## Cuando algo no se ve donde esperabas

| Pasa esto | Qué mirar |
| :--- | :--- |
| la caja creció al agregarle padding | falta el `box-sizing: border-box` |
| le puse `width` y no pasa nada | es un elemento `inline`: pasalo a `inline-block` |
| el hijo absoluto se fue a la esquina de la página | el padre no tiene `position: relative` |
| el `z-index` no funciona | el elemento es `static`: el `z-index` necesita `position` |
| el `z-index: 9999` sigue sin ganar | hay un padre con su propio `z-index` y quedaste adentro de su piso |
| el botón crece de golpe | la `transition` está adentro del `:hover`, o no está |

## El ejercicio

Está en `EJERCICIO-la-tarjeta-de-producto`, con la consigna en `pasos.md`: una tarjeta de
producto de e-commerce, con la imagen, el precio, el botón de compra y la etiqueta de
`20% OFF` en la esquina.

Se corrige por seis cosas: el reset con `box-sizing`, la tarjeta de 250px con padding, border y
border-radius, el `position: relative` **y saber explicar para qué está**, la etiqueta de
descuento en `absolute` a `top: 10px` y `right: 10px`, el botón que escala con
`transform: scale(1.05)` **en vez de cambiar su ancho**, y la `transition` de 0.2s que hace
suave ese cambio.
