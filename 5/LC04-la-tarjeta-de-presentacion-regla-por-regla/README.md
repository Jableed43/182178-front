# Live Coding 4: La tarjeta de presentación, regla por regla

**Clase 05 — Introducción a CSS: Estilo y Cascada** · Frontend

## Pasos

1. Abrí `tarjeta.html` y `style.css` lado a lado; el HTML ya está armado.
2. Escribí el reset, el estilo del `body` y la clase `.tarjeta`.
3. Con el descendiente `.tarjeta h2`, dale al nombre un tamaño grande y un color de acento.
4. Agregá `h2 { color: gray; }` abajo y mirá de qué color queda el nombre: ¿por qué?
5. Hacé ganar a `#destacado` usando sólo el selector de ID.

## Objetivo

Construir algo que se vea bien, de cero, una regla a la vez. Y cerrar la clase con el duelo de
especificidad aplicado a un caso real, no a un ejemplo de laboratorio.

## Cómo se corre

Abrí `inicio/tarjeta.html` con Live Server. El HTML está completo: **todo lo que se escribe es
CSS**.

## Qué debería verse

Una tarjeta blanca sobre un fondo gris azulado, con borde azul y esquinas redondeadas. El
nombre grande en azul, el rol en naranja y un botón azul sin subrayado.

## El paso que importa

El paso 4. `h2 { color: gray; }` está **más abajo** en el archivo y aun así pierde:
`.tarjeta h2` vale 11 puntos (clase 10 + etiqueta 1) y `h2` vale 1. Es el mismo descubrimiento
del LC 3, pero ahora sobre algo que acaban de construir ellos, y por eso es el que queda.

## Carpetas

- `inicio/` — el HTML completo y el CSS con cinco huecos `TODO`.
- `solucion/` — el CSS entero, con los puntos de cada selector comentados.
