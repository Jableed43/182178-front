# Live Coding 1: Modelo de caja con el inspector

**Clase 06 — Box Model y Layouts** · Frontend

## Pasos

1. Abrí `index.html` y completá el `box-sizing` que falta en el CSS.
2. Con F12 (Elements), seleccioná cada caja y leé el diagrama de content, padding, border y margin.
3. Cambiá el padding de la caja amarilla y mirá cómo crece cada capa.
4. Compará con `solucion/style.css`, la versión resuelta.

## Objetivo

Que el modelo de caja se **vea en el inspector**, con números, en vez de quedar como un dibujo
de cuatro rectángulos en una slide. Las dos cajas de arriba tienen exactamente el mismo `width`,
el mismo padding y el mismo borde: lo único distinto es el `box-sizing`.

## Cómo se corre

Abrí `inicio/index.html` con Live Server, y **las DevTools abiertas en Elements** desde el
primer minuto: es la herramienta de esta clase.

## Qué debería verse

- Antes de completar los huecos: las dos cajas miden **400px las dos**, aunque el CSS les pide
  300. Ese es el problema que hay que mostrar primero.
- Después: la de `content-box` sigue en **400px** (300 + 80 de padding + 20 de borde) y la de
  `border-box` mide **300px** exactos. Son los números que aparecen en el diagrama del
  inspector, abajo del panel Styles.
- Las tres cajas de abajo muestran una capa cada una: la roja separa con `margin` (transparente,
  se ve el fondo de la página), la amarilla rellena con `padding` (del color de la caja) y la
  violeta tiene un `border` de 10px.

## El paso que importa

El paso 2. Seleccionás una caja, mirás el diagrama del inspector y ahí está el modelo de caja
con los valores reales. Pasá el mouse por cada capa del diagrama: el navegador la **resalta en
la página**. Es la forma de no volver a confundir margin con padding.

> La diferencia que se ve a simple vista: el `padding` toma el color de fondo de la caja, el
> `margin` siempre es transparente.

## Carpetas

- `inicio/` — el CSS con tres huecos `TODO`.
- `solucion/` — el CSS completo, con el cálculo de cada ancho comentado.
