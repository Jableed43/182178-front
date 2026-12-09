# Clase 8 - Responsive Design y Unidades Relativas

La clase pasada fue sobre **repartir el espacio** entre varias cajas con Flexbox. Esta es sobre
que ese reparto **sobreviva a cualquier pantalla**: la misma página en un celular de 360px y en
un monitor de 27 pulgadas, sin dos versiones del sitio y sin tocar el HTML.

Las carpetas se llaman igual que los títulos de las slides. En cada una:

- `inicio/` — los archivos con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — los mismos ya terminados, para comparar.
- `README.md` — los pasos de esa slide y lo que tiene que verse.

| Carpeta | Slide | Qué es |
| :--- | :--- | :--- |
| `LC01-viewport-orientacion-y-mobile-first` | Viewport, orientación y Mobile First | 3 huecos |
| `LC02-sintaxis-de-media-queries-y-modo-oscuro` | Sintaxis de media queries y modo oscuro | 3 huecos |
| `LC03-unidades-fluidas-clamp-e-imagenes` | Unidades fluidas, clamp e imágenes | 4 huecos |
| `EJERCICIO-la-grilla-de-tarjetas-mobile-first` | La grilla de tarjetas Mobile First | `starter/` + `consigna.md` |

Cada live coding tiene un `index.html` en la raíz con los enlaces a sus páginas.

## Cómo se abre

Clic derecho sobre el `.html` → **Open with Live Server**, y encima de todo:

**`F12` y después `Ctrl + Shift + M`.** El modo dispositivo de Chrome no es opcional en esta
clase: es la herramienta. Arriba de la página vas a ver el ancho actual mientras arrastrás el
borde, y con el ícono de rotación girás la pantalla.

Dos de las páginas necesitan internet para las fotos (`05-imagenes-responsivas` y el ejercicio).
Si no hay red, los recuadros quedan vacíos pero el CSS se sigue viendo igual.

## Seis cosas para no olvidarse

- **Sin `<meta name="viewport">` nada de esto funciona en un celular real.** El teléfono finge
  ser un monitor de escritorio, dibuja la página a 980px y la muestra achicada. Y el detalle
  cruel: en la ventana de tu PC no se nota la diferencia, solo en el modo dispositivo.
- **Mobile First es escribir primero lo de afuera de toda media query.** Ese es el estilo que
  reciben todos; los `min-width` solo van agregando cosas a medida que sobra espacio.
- **El breakpoint real es donde tu diseño se rompe, no el ancho de un iPhone.** La tabla de
  576 / 768 / 992 / 1200 es un punto de partida, no una regla.
- **Una media query no siempre pregunta por el ancho.** `orientation` pregunta si la pantalla
  está parada o acostada, y `prefers-color-scheme` lee una preferencia del sistema operativo:
  ahí la ventana no cambia de tamaño y la página igual cambia entera.
- **`clamp(piso, ideal, techo)` deja de ser elástico en los extremos.** Con
  `clamp(1.5rem, 5vw, 3rem)` el texto solo crece entre 480px y 960px de ventana; fuera de ese
  rango está clavado. Si parece que `clamp()` "no anda", fijate si no estás afuera del rango.
- **`max-width: 100%` y `height: auto` en las imágenes, siempre.** Son dos líneas que evitan el
  problema más común de todos: una foto de 1200px que estira la página y aparece una barra de
  scroll horizontal en el celular.

## Cuando algo no se acomoda

| Pasa esto | Qué mirar |
| :--- | :--- |
| achico la ventana y no pasa nada | la media query está escrita con `max-width` cuando querías `min-width`, o al revés |
| en el celular real se ve todo diminuto | falta la etiqueta `viewport` en el `<head>` |
| saqué el viewport y en mi PC se ve igual | es lo esperado: el efecto solo aparece con `Ctrl + Shift + M` activo |
| la regla de `768px` pisa a la de `1024px` | las media queries van **de menor a mayor**; la última que coincide gana |
| `(width >= 768px)` no funciona | sintaxis moderna: pedí un Chrome/Edge 104+, Firefox 63+ o Safari 16.4+ |
| el modo oscuro no cambia nada | no alcanza con achicar la ventana: `Ctrl+Shift+P` → *rendering* → *Emulate CSS prefers-color-scheme* |
| el título con `clamp()` no crece | estás abajo del piso o arriba del techo: moví los tres números |
| aparece scroll horizontal en el celular | hay algo con ancho fijo: casi siempre una imagen sin `max-width: 100%` |
| la foto se ve achatada | `object-fit: cover` en vez del `fill` por defecto |
| puse 3 tarjetas al 100% y quedaron en una fila aplastada | falta `flex-wrap: wrap` en el contenedor |

## El ejercicio

Está en `EJERCICIO-la-grilla-de-tarjetas-mobile-first`, con la consigna en `consigna.md` y
también dentro de la propia página: una grilla de tres productos que pasa de 1 columna en
celular a 2 en tablet y 3 en escritorio.

**El HTML no se toca**: todo se resuelve en `starter/style.css`, donde hay seis `TODO` (los cinco pasos; el 2 y el 5 tocan dos reglas cada uno).

Se corrige por: el contenedor flex con `flex-wrap: wrap` en la **base** (no en la media query),
las tarjetas al 100% con `margin-bottom`, el `@media (min-width: 768px)` con `width: 48%` y
`justify-content: space-between`, el `@media (min-width: 1024px)` con `width: 30%`, y la regla
de rescate de las imágenes más el `clamp()` en el título.
