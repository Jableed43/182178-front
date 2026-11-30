# Live Coding 2: px, rem y em en vivo

**Clase 05 — Introducción a CSS: Estilo y Cascada** · Frontend

## Pasos

1. Abrí `unidades.html` y `style.css` y compará los textos en `px` y en `rem`.
2. Anidá tres cajas con `font-size: 1.5em` y observá cómo crece cada nivel.
3. Cambiá el tamaño base del `html` y mirá cuál texto responde.
4. En `.padre`, definí `color` y `font-family` y comprobá que el botón los hereda con `inherit`.

## Objetivo

Que la diferencia entre las tres unidades se **vea**, no se memorice. Y de paso, la herencia:
qué viaja de padre a hijo sin pedirlo y qué no.

## Cómo se corre

Abrí `inicio/unidades.html` con Live Server, con `style.css` al lado.

## Qué debería verse

- Las tres cajas anidadas crecen en cada nivel: 24px, 36px, 54px. El `em` se **acumula**.
- Al cambiar `html { font-size: 16px }` por `20px`, el texto en `rem` crece y el de `px` **no se
  mueve**.
- El botón arranca con el color del navegador y pasa a `teal` cuando `.btn` tiene
  `color: inherit`.
- El borde punteado de `.padre` **no** aparece en el párrafo: el `border` no se hereda.
  Cuidado con el botón: tiene un borde propio de 2px `outset`, que **se lo pone el navegador**,
  no el padre (el del padre es `dashed`). Si alguien lo pregunta, el que prueba la regla es el
  párrafo.

## El paso que importa

El paso 3. Cambiás un número en una línea y la mitad de la página se mueve y la otra mitad no.
Ahí se entiende por qué la regla profesional es **`rem` para tipografías**: una persona que sube
el zoom necesita que el texto crezca con él, y el `px` no crece.

> Si alguien pregunta para qué sirve el `px` entonces: para bordes y sombras, donde no querés
> que nada se escale.

## Carpetas

- `inicio/` — el CSS con los huecos `TODO`.
- `solucion/` — las reglas completas, comentadas.
