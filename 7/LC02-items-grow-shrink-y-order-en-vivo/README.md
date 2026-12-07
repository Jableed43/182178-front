# Live Coding 2: Ítems — grow, shrink y order en vivo

**Clase 07 — CSS Flexbox** · Frontend

## Pasos

1. Abrí `06-flex-basis-grow-shrink/index.html` y cambiá los valores de `flex-grow` con las DevTools.
2. Achicá el contenedor angosto y mirá qué ítems se encogen según su `flex-shrink`.
3. Abrí `07-flex-shorthand/index.html` y comprobá que `flex: 1` reparte en partes iguales.
4. Abrí `09-order/index.html` y cambiá el `order` de un ítem sin tocar el HTML.

## Objetivo

Pasar del contenedor a los ítems. Hasta acá las propiedades las ponía el padre; estas tres las
pone cada hijo, y es lo que explica por qué dos cajas con el mismo CSS de contenedor terminan
con anchos distintos.

## Cómo se corre

Abrí `inicio/index.html` con Live Server: es un índice con enlaces a las tres páginas. DevTools
en **Elements**.

## Qué debería verse

- En `06-…`: con `flex-basis: 200px` las tres cajas miden **200px** exactos. En el bloque de
  `flex-grow`, la de `grow: 2` se lleva el doble del espacio sobrante que la de `grow: 1`
  (medido en una ventana de 1200px: **431px contra 238px**); la de `grow: 0` se queda en su
  ancho mínimo. En el de `flex-shrink`, tres cajas de 250px en un contenedor de 650px:
  **250 / 209 / 126** — la de `shrink: 0` no cede un pixel y la de `shrink: 3` es la que más
  se achica.
- En `07-…`: `flex: 1` en los tres da tres columnas iguales. `flex: 1 / 2 / 1` da la del medio
  al doble. `flex: none` se queda con su ancho natural.
- En `09-order`: el HTML dice 1, 2, 3, 4 y en pantalla sale **4, 2, 3, 1** (orders -2, -1, 1, 2).

## El paso que importa

El paso 4, pero por la advertencia más que por el efecto: `order` cambia lo visual y **no** el
DOM. Pasá el foco con Tab en esa página y mirá el recorrido: sigue el HTML, no lo que se ve.
Es la trampa de accesibilidad que después aparece en el ejercicio con `.btn-contacto`.

> Estos tres archivos son copia de `CODIGO/frontend/tema-05-css-flexbox-grid/flex/clase-completa/temas/`
> (temas 06, 07 y 09). El `index.html` de la raíz se agregó acá para tenerlos a un clic.

## Carpetas

`inicio/` y `solucion/` son **idénticas**: este Live Coding no tiene huecos para completar,
se explora con las DevTools.
