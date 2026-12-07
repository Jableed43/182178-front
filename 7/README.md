# Clase 7 - CSS Flexbox

La clase pasada fue sobre **la caja**: cuánto mide y dónde se ubica. Esta es sobre **repartir el
espacio entre varias cajas** sin hacer cuentas a mano.

Hasta ahora, para poner tres cosas en una fila había que calcular anchos, pelear con `float` y
rezar. Con Flexbox le decís al padre cómo quiere repartir y él se encarga. Es el layout que usa
hoy cualquier barra de navegación, cualquier card, cualquier formulario.

Las carpetas se llaman igual que los títulos de las slides. En cada una:

- `inicio/` — los archivos con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — los mismos ya terminados, para comparar.
- `README.md` — los pasos de esa slide.

| Carpeta | Slide | Qué es |
| :--- | :--- | :--- |
| `LC01-proba-justify-content-align-items-y-gap` | Probá justify-content, align-items y gap | demo para explorar con DevTools |
| `LC02-items-grow-shrink-y-order-en-vivo` | Ítems: grow, shrink y order en vivo | demo para explorar con DevTools |
| `LC03-la-barra-de-navegacion-paso-a-paso` | La barra de navegación paso a paso | 5 huecos en `style.css` |
| `EJERCICIO-la-barra-de-navegacion-maestra` | La barra de navegación maestra | `starter/` + `consigna.md` |

En los dos primeros, `inicio/` y `solucion/` son **idénticas a propósito**: no hay nada que
completar, están para abrirlas y cambiar valores en el panel Styles de las DevTools. Cada una
tiene un `index.html` en la raíz con los enlaces a las tres páginas.

## Cómo se abre

Clic derecho sobre el `.html` → **Open with Live Server**, con el editor y el navegador lado a
lado, y las **DevTools (F12) en la pestaña Elements**.

**Maximizá la ventana del navegador.** Casi todo lo de esta clase es reparto de espacio: si la
ventana es angosta, no hay espacio que repartir y la mitad de los efectos no se ve.

## Siete cosas para no olvidarse

- **`display: flex` va en el padre y afecta solo a sus hijos directos.** Los nietos no se
  enteran. Si querés alinear lo de adentro de un hijo, ese hijo también necesita su propio
  `display: flex`.
- **`justify-content` reparte el eje principal; `align-items` alinea el secundario.** Con
  `flex-direction: row` (el default) el principal es el horizontal. Si lo pasás a `column`, las
  dos propiedades **cambian de eje** — es la confusión número uno de Flexbox.
- **Centrar algo son tres líneas, no un truco:** `display: flex`, `justify-content: center`,
  `align-items: center`.
- **`space-around` no reparte parejo**: cada ítem tiene el mismo espacio *alrededor*, así que el
  hueco del medio se ve el doble que el del borde. El que reparte parejo es `space-evenly`.
- **`gap` separa solo entre los ítems; `margin` también empuja contra los bordes del
  contenedor.** Para separar hermanos, `gap`. Siempre.
- **`flex: 1` quiere decir "ocupá una parte igual del espacio disponible".** `flex: none`
  quiere decir "quedate con tu tamaño natural, no negocies".
- **`order` cambia lo visual y no el HTML.** El Tab y el lector de pantalla siguen el orden
  real del DOM. Úsalo poco y sabiendo eso.

## Cuando algo no se acomoda

| Pasa esto | Qué mirar |
| :--- | :--- |
| puse `justify-content` y no se mueve nada | falta `display: flex` en el padre, o ya están todos pegados a la izquierda sin espacio libre |
| alineé el padre pero el contenido de un hijo sigue torcido | ese hijo también necesita `display: flex` |
| pasé a `column` y `justify-content` ahora alinea vertical | es correcto: al girar el eje principal, las dos propiedades se intercambian |
| los ítems se aplastan en pantalla angosta | falta `flex-wrap: wrap` |
| con `flex-wrap` las filas quedan pegadas | el `gap` también separa filas: subilo |
| un ítem no crece aunque le puse `flex-grow` | algún hermano tiene un `flex-basis` o un `width` que se come el espacio |
| un ítem no se achica por debajo de cierto ancho | llegó a su ancho mínimo de contenido: probá `min-width: 0` |
| sobra espacio raro a los costados | estás separando con `margin` en vez de `gap` |

## El ejercicio

Está en `EJERCICIO-la-barra-de-navegacion-maestra`, con la consigna en `consigna.md`: una barra
de navegación con logo, enlaces, un buscador que se estira y un botón de contacto.

**El HTML no se toca**: todo se resuelve en `starter/style.css`, y **solo con Flexbox** — sin
`position: absolute`, sin `float`, sin Grid y sin media queries. El responsive sale de
`flex-wrap: wrap`.

Se corrige por: `.navbar` como contenedor flex con `space-between` y `align-items: center`, el
`gap: 2rem` (y no margin), `.nav-links` como **segundo** contenedor flex con `gap: 1.5rem`, el
`flex-wrap: wrap` que hace pasar la barra a dos filas al achicar la ventana, el `flex-grow: 1`
del `.buscar`, y el `order: -1` más `align-self: flex-end` del `.btn-contacto`.
