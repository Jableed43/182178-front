# Live Coding 4: Pseudo-clases y transiciones en vivo

**Clase 06 — Box Model y Layouts** · Frontend

## Pasos

1. Agregale `:hover` y `:active` al botón y mirá el cambio de color con el clic.
2. Escribí la `transition` y compará con el botón de al lado, que no la tiene.
3. Marcá el `input` enfocado con `:focus` y recorré el formulario con la tecla Tab.
4. Pintá las filas pares de la lista con `:nth-child(even)`.
5. Mové las dos cajas, una animando `left` y la otra con `transform`, y compará.

## Objetivo

Que las pseudo-clases se entiendan como **estados**, no como selectores raros: el elemento no
cambió, cambió lo que la persona está haciendo con él. Y que la `transition` deje de ser un
adorno: es lo que separa una interfaz que se siente bien de una que salta.

## Cómo se corre

Abrí `inicio/index.html` con Live Server. Este LC se maneja **con el mouse y con la tecla Tab**:
no alcanza con leer el CSS, hay que pasar por encima y hacer clic.

## Qué debería verse

- El primer botón cambia de color **suavemente** al pasar el mouse, y a un azul más oscuro
  todavía mientras lo mantenés apretado (`:active`).
- El segundo botón hace el mismo cambio **de golpe**: es el mismo CSS sin `transition`. Los dos
  al lado son la demostración.
- El `input` enfocado toma borde azul y una sombra. Con Tab se ve saltar el foco de un campo al
  otro: eso es lo que usa alguien que navega sin mouse.
- Las filas pares de la lista quedan grises.
- Las dos cajas de abajo recorren **lo mismo** (190px) al pasar el mouse por la pista. Se ven
  iguales: la diferencia es lo que hace el navegador por detrás.

## El paso que importa

El paso 2. Dos botones idénticos, uno con `transition` y el otro sin ella, al lado. No hay forma
de explicarlo mejor que verlos juntos.

Y la pregunta que hay que hacer antes de escribirla: **¿en cuál de las dos reglas va la
`transition`, en `.btn` o en `.btn:hover`?** Va en la normal. Si la ponés en el `:hover`, la
entrada es suave y la salida es de golpe, porque al irse el mouse la regla del `:hover` deja de
aplicar y la `transition` se va con ella.

## Sobre el paso 5

Las dos cajas se ven igual de fluidas en una máquina moderna con una página chica. El punto no
es que se note hoy: es que `left` obliga a recalcular la geometría de toda la página en cada
cuadro (*reflow*) y `transform` no. En una página real, con cientos de elementos, esa diferencia
es la que se ve a los tirones.

Si querés que se note en vivo, abrí el panel **Rendering** de las DevTools y activá *Paint
flashing*: la caja de `left` repinta en cada cuadro, la de `transform` no.

## De dónde sale este LC

Pseudo-clases, transiciones y rendimiento GPU/CPU están en el **pptx original** de la Unidad 06
(que se llama "Posicionamiento y Transiciones Modernas"), pero **no** en el apunte de la 06.
Por eso este LC no existía: se agregó para cubrir el original. El ejercicio de la clase los
necesita.

## Carpetas

- `inicio/` — el CSS con siete huecos `TODO`.
- `solucion/` — las reglas completas, comentadas.
