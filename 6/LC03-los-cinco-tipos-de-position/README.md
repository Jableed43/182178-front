# Live Coding 3: Los cinco tipos de position

**Clase 06 — Box Model y Layouts** · Frontend

## Pasos

1. Abrí `index.html` y recorré los cinco ejemplos: static, relative, absolute, fixed y sticky.
2. En `style.css`, cambiá `top` y `left` de la caja relative y mirá que su espacio original queda vacío.
3. Sacale el `position: relative` al contenedor padre y mirá hacia dónde se va el hijo absoluto.
4. Hacé scroll y observá cómo el botón fixed no se mueve y el encabezado sticky se pega.

## Objetivo

Los cinco valores en una sola página, uno abajo del otro, para poder compararlos sin cambiar de
archivo. La pregunta que contesta cada ejemplo es siempre la misma: **¿sigue ocupando su lugar
en la fila, y respecto de qué se mueve?**

## Cómo se corre

Abrí `inicio/index.html` con Live Server. La página es larga a propósito: el `fixed` y el
`sticky` **sólo se entienden haciendo scroll**.

## Qué debería verse

- **relative**: la Caja 2 se corre 40px abajo y 40px a la derecha, y la Caja 3 **no sube**. Queda
  un hueco donde estaba: el fantasma. Eso es lo que lo diferencia de `absolute`.
- **absolute**: el hijo amarillo queda pegado a la esquina inferior derecha del padre punteado, y
  no ocupa espacio dentro de él.
- **fixed**: el botón verde redondo queda abajo a la derecha de la **ventana** y no se mueve en
  todo el scroll de la página.
- **sticky**: el encabezado violeta baja normalmente hasta tocar el borde superior y ahí se queda
  pegado mientras seguís bajando.

## El paso que importa

El paso 3. Le sacás el `position: relative` al padre y el hijo absoluto **se va a la esquina de
la página entera**. Ese es el algoritmo: el `absolute` sube buscando el primer ancestro con
`position` distinto de `static` y, si no encuentra ninguno, usa el documento.

Es el bug número uno de posicionamiento, y el que más veces van a volver a cometer. Que lo vean
pasar en vivo vale más que la regla escrita.

> Acordate de volver a ponerle el `relative` antes de seguir con el sticky.

## Nota sobre Flexbox

Esta página **no usa Flexbox** a propósito: el centrado del texto está hecho con `text-align` y
`line-height`. Flexbox es la clase que viene. Hoy los layouts se arman con `display` y `position`.

## Carpetas

- `inicio/` — el CSS con cuatro huecos `TODO`, uno por cada `position` que se escribe.
- `solucion/` — las reglas completas, comentadas.
