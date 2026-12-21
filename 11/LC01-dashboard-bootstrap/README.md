# Live Coding: dashboard con Bootstrap

**Clase 11 — Introducción a CSS Frameworks** · Frontend

## Objetivo

Armar una interfaz con componentes de Bootstrap (Offcanvas, Cards y Modal) y su grilla de 12 columnas, sin escribir CSS propio.

## Pasos

1. Abrí `dashboard.html`: ya trae Bootstrap (CSS y JavaScript) y la barra superior.
2. Armá el menú lateral con el componente Offcanvas y un botón que lo abre.
3. En una `row`, creá 4 tarjetas de estadísticas con `col-12 col-md-6 col-lg-3` y la clase `shadow-lg`.
4. Agregá un Modal con un formulario, que se dispara con un botón "Agregar nuevo usuario".
5. Achicá la ventana y mirá cómo las columnas pasan de 4 a 2 y a 1.

## Cómo se corre

Clic derecho sobre `dashboard.html` -> **Open with Live Server**.

Bootstrap esta descargado en `assets/bootstrap/`, asi que **funciona sin internet**. En el
`<head>` quedo anotada la URL del CDN, que es lo que se usa en un proyecto real: es el mismo
archivo.

## Qué debería verse

Una barra oscura con el botón de menú, cuatro tarjetas con sombra en una fila (en pantalla ancha), y un botón que abre una ventana emergente con el formulario.

## Carpetas

- `inicio/` — punto de partida con huecos `TODO (Live Coding)`.
- `solucion/` — código completo.
- `fuente/` — código con marcas de hueco.
