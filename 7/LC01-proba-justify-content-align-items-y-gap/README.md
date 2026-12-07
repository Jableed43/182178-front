# Live Coding 1: Probá justify-content, align-items y gap

**Clase 07 — CSS Flexbox** · Frontend

## Pasos

1. Abrí `03-justify-content/index.html` en el navegador y mirá las seis variantes.
2. Con las DevTools (F12), cambiá `justify-content` en un contenedor y observá cómo se mueven los ítems.
3. Abrí `04-align-items/index.html` y compará `stretch`, `center` y `baseline`.
4. Abrí `02-gap-vs-margin/index.html`, reemplazá el margin por gap y mirá qué pasa en los bordes.

## Objetivo

Que los valores de `justify-content` y `align-items` queden asociados a un **movimiento**, no a
una lista memorizada. Las tres páginas están terminadas: el trabajo es cambiar valores en el
panel Styles y ver los ítems reacomodarse en vivo.

## Cómo se corre

Abrí `inicio/index.html` con Live Server: es un índice con enlaces a las tres páginas. Las
DevTools abiertas en **Elements** desde el primer minuto.

## Qué debería verse

- En `03-justify-content`: los seis contenedores con la misma terna de cajas verdes, repartidas
  distinto. La diferencia fina está entre los dos últimos: con `space-around` el hueco entre
  cajas se ve el **doble** que el del borde; con `space-evenly` todos los huecos son iguales.
- En `04-align-items`: `stretch` es el único que estira las cajas a los 180px de alto del
  contenedor. `baseline` se nota solo porque la caja del medio tiene `padding-top: 60px`:
  las tres alinean la **línea del texto**, no el borde.
- En `02-gap-vs-margin`: el primer contenedor no tiene espacio sobrante contra los bordes; el
  segundo sí, a la izquierda del "1" y a la derecha del "3". Ese espacio de más es la razón
  práctica para usar `gap`.

## El paso que importa

El paso 4. `gap` vs `margin` no es cuestión de gusto: con `margin` los bordes del contenedor se
separan también, y hay que compensarlo a mano. Es el error más común cuando alguien viene de
maquetar sin Flexbox.

> Estos tres archivos son copia de `CODIGO/frontend/tema-05-css-flexbox-grid/flex/clase-completa/temas/`
> (temas 03, 04 y 02). El `index.html` de la raíz se agregó acá para tenerlos a un clic.

## Carpetas

`inicio/` y `solucion/` son **idénticas**: este Live Coding no tiene huecos para completar,
se explora con las DevTools.
