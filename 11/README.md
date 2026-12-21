# Clase 11 - Introducción a CSS Frameworks (Bootstrap)

Hasta ahora todo el CSS lo escribiste vos: variables, Flexbox, media queries. Un framework
cambia el trato: en vez de escribir reglas, **ponés clases que alguien ya escribió**. Bootstrap
trae una grilla de 12 columnas, componentes listos y cientos de clases de utilidad.

No reemplaza lo que aprendiste. Lo acelera: por dentro, todo esto es Flexbox y media queries.

| Carpeta | Slide | Qué es |
| :--- | :--- | :--- |
| `LC01-dashboard-bootstrap` | Un dashboard con componentes de Bootstrap | 3 huecos |

En la carpeta:

- `inicio/` — el archivo con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — el mismo ya terminado, para comparar.
- `README.md` — los pasos y lo que tiene que verse.

## Cómo se abre

Clic derecho sobre `dashboard.html` → **Open with Live Server**, y `F12`.

**Funciona sin internet.** Bootstrap está descargado en `assets/bootstrap/`. En el `<head>`
quedó anotada la URL del CDN, que es lo que se usa en un proyecto real: es el mismo archivo.

## Las tres ideas de hoy

1. **Bootstrap se instala con dos líneas**: un `<link>` para el CSS y un `<script>` para el JS.
   Nada que instalar ni compilar.
2. **La grilla son 12 columnas.** `col-lg-3` significa "ocupá 3 de 12 en pantalla grande", o sea
   un cuarto del ancho. Cuatro de esas llenan la fila.
3. **Los componentes se activan con atributos**, no con JavaScript tuyo. Un botón con
   `data-bs-toggle="offcanvas"` y `data-bs-target="#menu"` abre el menú lateral. Vos no escribís
   un solo `addEventListener`.

## Los breakpoints

La clase que mandan es la del tamaño actual **o más chico**. Por eso se escriben de menor a mayor.

| Clase | Desde | En la práctica |
| :--- | :--- | :--- |
| `col-12` | siempre | el ancho entero: 1 por fila |
| `col-md-6` | 768px | la mitad: 2 por fila |
| `col-lg-3` | 992px | un cuarto: 4 por fila |

Escribir `col-12 col-md-6 col-lg-3` en la misma tarjeta es lo que hace que pase de **4 → 2 → 1**
al achicar la ventana. Probalo: es el momento de la clase.

## Cinco cosas para no olvidarse

1. **Las columnas van adentro de un `row`, y el `row` adentro de un `container`.** Si te salteás
   uno, los márgenes negativos de Bootstrap se escapan y aparece scroll horizontal.
2. **Sin el `<script>` no hay componentes.** El Offcanvas y el Modal son CSS *más* JavaScript. Si
   el botón no hace nada, lo primero que mirás es si el script está y si está al final del `body`.
3. **El `data-bs-target` apunta a un `id` con `#`.** `data-bs-target="#menu"` busca
   `id="menu"`. Si no coincide, el botón no falla ni avisa: simplemente no pasa nada.
4. **Las 12 columnas no son 12 cosas por fila.** Son 12 porciones a repartir. `col-4` es un
   tercio, no cuatro elementos.
5. **No tenés que escribir CSS propio.** Si te encontrás abriendo un `.css` para corregir a
   Bootstrap, casi siempre existe una clase de utilidad que lo hace: `shadow-lg`, `mb-3`,
   `text-center`, `bg-dark`.

## Cuando algo no anda

| Qué ves | Qué pasó |
| :--- | :--- |
| la página se ve sin estilos | el `<link>` del CSS no carga: revisá la ruta a `assets/bootstrap/` |
| el botón "Menú" no abre nada | falta el `<script>`, o el `data-bs-target` no coincide con el `id` |
| las tarjetas no se reacomodan | les falta alguna clase: tienen que ser las tres (`col-12 col-md-6 col-lg-3`) |
| las 4 tarjetas quedan apiladas siempre | la ventana está por debajo de 768px, o falta `col-md-6` |
| aparece scroll horizontal | el `row` está suelto, sin `container` que lo contenga |
| el Modal abre pero se ve atrás de todo | está adentro de un elemento con `position` o `overflow`: sacalo al final del `body` |

## El ejercicio

Armá tu propio dashboard de administración: un Sidebar con Offcanvas, cuatro cards de
estadísticas con `col-md-3` y `shadow-lg`, y un Modal que se abre con un botón "Agregar nuevo
usuario". Achicá la ventana y comprobá que las tarjetas se reacomodan.

**Desafío:** sumale `sticky-top` a la barra superior y `bg-gradient` a una de las tarjetas.
