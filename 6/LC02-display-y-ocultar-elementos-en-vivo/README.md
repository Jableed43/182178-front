# Live Coding 2: display y ocultar elementos en vivo

**Clase 06 — Box Model y Layouts** · Frontend

## Pasos

1. Abrí `display.html` y `style.css`: tres grupos con borde para ver la caja de cada uno.
2. Probá darle `width` a un elemento `inline` y comprobá que se ignora.
3. Cambiá los `span` a `inline-block` y mirá que ahora respetan `width` y `height`.
4. Ocultá una caja con `display: none` y otra con `visibility: hidden` y compará el hueco.

## Objetivo

Que `display` deje de ser una tabla para memorizar. El paso 2 es el que vale: le pedís un ancho
a un elemento `inline`, el navegador **lo ignora en silencio** y no hay ningún error en la
consola. Es una de las cosas que más tiempo hace perder cuando no se sabe.

## Cómo se corre

Abrí `inicio/display.html` con Live Server, con `style.css` al lado.

## Qué debería verse

- Las cajas `block` ocupan toda la fila y empiezan en una línea nueva, aunque midan 300px.
- Las etiquetas amarillas `inline` fluyen dentro del párrafo. **Tienen `width: 200px` escrito en
  el CSS y no lo respetan**: se ignora.
- Los tres `span` con `inline-block` quedan uno al lado del otro y sí respetan los 90x40.
- Las dos últimas filas son la comparación que importa: donde está el `display: none` la C se
  corre y **ocupa el lugar**; donde está el `visibility: hidden` queda un **hueco vacío**.

## El paso que importa

El paso 4. Son dos formas de esconder algo y la diferencia es si el diseño salta o no. La regla
práctica: `display: none` para menús, modales y pestañas (lo que no está, no ocupa) y
`visibility: hidden` cuando necesitás que el espacio quede reservado.

> En la clase de JavaScript van a escribir `element.style.display = "none"` una y otra vez: es
> uno de los patrones más usados para mostrar y ocultar partes de la interfaz.

## Carpetas

- `inicio/` — el CSS con tres huecos `TODO`.
- `solucion/` — las reglas completas, comentadas.
