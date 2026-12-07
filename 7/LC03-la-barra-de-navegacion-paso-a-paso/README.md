# Live Coding 3: La barra de navegación paso a paso

**Clase 07 — CSS Flexbox** · Frontend

## Pasos

1. Abrí `index.html`: el HTML ya está armado y no se modifica.
2. En `style.css`, convertí `.navbar` en un contenedor flex y distribuí logo, enlaces y botón.
3. Separá con `gap` (sin margin), convertí `.nav-links` en flex y agregá `flex-wrap: wrap`.
4. Aplicá `flex-grow` al buscador, y `order` y `align-self` al botón de contacto.
5. Comparalo con `solucion/style.css`.

## Objetivo

Armar delante de ellos el componente que van a entregar como ejercicio, usando **solo** las
propiedades de los dos Live Coding anteriores. Sin `position`, sin `float`, sin Grid y sin media
queries: el responsive sale de `flex-wrap`.

## Cómo se corre

Abrí `inicio/index.html` con Live Server y **maximizá la ventana**: el `flex-wrap` del paso 3
y el `flex-grow` del paso 4 solo se notan si hay ancho para repartir.

## Qué debería verse

- Antes de los huecos: tres renglones pegados al borde izquierdo sobre el fondo oscuro — el
  logo arriba, los cuatro enlaces en una sola línea abajo, y el botón rojo en un tercer
  renglón. Es un `<header>` sin flex: cada bloque ocupa todo el ancho.
- Después del hueco 1: los tres bloques pasan a una fila, logo a la izquierda, botón a la
  derecha, todos centrados verticalmente.
- Después del hueco 3: el grupo de enlaces se come el espacio del medio y el `.buscar` queda
  como un rectángulo gris claro.
- Al final, en una sola fila de 90px de alto: el botón rojo "Contacto" aparece **primero**
  (x=24), después el logo, después los enlaces, y el `.buscar` estirado a casi 1000px. El botón
  queda pegado al borde de abajo por el `align-self`. Achicá la ventana a 600px y la barra pasa
  a dos filas (crece a 136px) en vez de aplastarse.

## El paso que importa

El hueco 3. Es el momento en que se ve que `.nav-links` tiene que ser **otro** contenedor flex:
no alcanza con que el padre lo sea. Es el concepto que más se resiste —flex llega solo a los
hijos directos— y acá se cae solo.

## Carpetas

- `inicio/` — el CSS con cinco huecos `TODO`.
- `solucion/` — el CSS completo, con el porqué de cada propiedad comentado.

> El HTML y el CSS de la solución son los de
> `CODIGO/frontend/tema-05-css-flexbox-grid/flex/actividad-integradora/solucion/`.
