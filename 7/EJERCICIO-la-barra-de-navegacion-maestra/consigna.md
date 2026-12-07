# Actividad Integradora: Navbar con Flexbox

## Objetivo

Completar el CSS de una barra de navegación (`starter/`) usando **únicamente Flexbox**.
El HTML ya está armado en `starter/index.html` — no se puede modificar. Todo se resuelve
en `starter/style.css`.

## Pasos

- El HTML ya tiene armada la barra: un `<header class="navbar">` con un `.logo`, un
  `<nav class="nav-links">` que contiene una lista de enlaces (incluido uno con la clase
  `.buscar`), y un `.btn-contacto` al final.

- Convertí `.navbar` en un contenedor flex con `display: flex`.

- Distribuí los tres elementos (`.logo`, `.nav-links`, `.btn-contacto`) usando
  `justify-content: space-between` para que el logo quede a la izquierda y el resto a la
  derecha, y centralos verticalmente con `align-items: center`.

- Separá esos tres elementos con `gap: 2rem` en `.navbar` (nada de `margin`).

- Transformá `.nav-links` también en un contenedor flex (`display: flex`), centrá sus
  enlaces con `align-items: center` y separalos con `gap: 1.5rem`.

- Agregá `flex-wrap: wrap` a `.navbar` para que, al reducir la ventana del navegador, la
  barra pase a una segunda fila en vez de aplastar los elementos. Probá achicar la
  pantalla para comprobarlo.

- Al enlace `.buscar` (dentro de `.nav-links`) aplicale `flex-grow: 1` para que crezca y
  ocupe todo el espacio libre del menú, simulando una barra de búsqueda.

- El `.btn-contacto` aparece último en el HTML. Usá `order: -1` para que se vea
  **primero de todos**, y `align-self: flex-end` para que se despegue verticalmente del
  resto de los elementos (que están centrados con `align-items: center`).

## Restricciones

- No se puede usar `position: absolute`, `float`, ni Grid.
- No se puede modificar el HTML.
- Todo el espaciado entre elementos se resuelve con `gap`, no con `margin`.

## Qué se evalúa

- Que la barra se vea prolija en pantalla completa y también angosta (responsive real,
  sin media queries — solo `flex-wrap`).
- Uso correcto de `justify-content` y `align-items` en `.navbar`.
- Uso de `gap` en `.navbar` y en `.nav-links`.
- Uso de `flex-grow` para que `.buscar` "empuje" visualmente como una barra de búsqueda.
- Uso de `order` para que `.btn-contacto` se vea primero pese a estar último en el HTML.
- Que se note el uso de `align-self` en `.btn-contacto`.

## Tip

Si te trabás, empezá por `.navbar`: decidí primero `display`, `justify-content`,
`align-items`, `gap` y `flex-wrap` antes de tocar los items de adentro (`.buscar` y
`.btn-contacto`).

La solución completa está en `solucion/` — usala solo para corregir, no para copiar antes
de intentarlo.
