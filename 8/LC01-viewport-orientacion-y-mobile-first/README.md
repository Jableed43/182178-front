# Live Coding 1: Viewport, orientación y Mobile First

**Clase 08 — Responsive Design y Unidades Relativas** · Frontend

## Pasos

1. Abrí `01-viewport-y-orientacion/index.html` **con el modo dispositivo activo** (`F12` y después `Ctrl + Shift + M`) y escribí la etiqueta `viewport` que falta.
2. En la misma página, girá el dispositivo con el ícono de rotación: la caja pasa de naranja (`portrait`) a celeste (`landscape`).
3. Abrí `02-mobile-first-breakpoints/index.html`: arranca en una sola columna. El ancho actual se ve en la barra gris.
4. Escribí las dos media queries de `768px` y `1024px` y arrastrá el borde de la ventana para cruzar los dos cortes.

## Cómo se corre

`inicio/index.html` es el índice con los enlaces a las dos páginas. Cada página tiene arriba a la izquierda un `← Volver al índice`.

## Qué debería verse

En `02-mobile-first-breakpoints`, el **borde superior de las tarjetas cambia de color en cada corte**: es el semáforo del breakpoint activo.

| Ancho | Tarjetas | Letra | Borde |
| :--- | :--- | :--- | :--- |
| 375px | apiladas, 327px de ancho | 16px | rosa `#ef476f` |
| 800px | en fila, 235px cada una | 16px | amarillo `#ffd166` |
| 1100px | en fila, 335px cada una | 20px | verde `#06d6a0` |

Medido en el navegador, no estimado.

## El paso que importa

El paso 1, y tiene una trampa: **sin el modo dispositivo activo, quitar o agregar la etiqueta `viewport` no cambia absolutamente nada en pantalla**. En una ventana de escritorio angosta la página se ve igual con etiqueta y sin etiqueta. El efecto aparece solo cuando Chrome está emulando un teléfono, porque es ahí donde el navegador decide si miente sobre su ancho. Si se proyecta achicando la ventana a mano, la demo no se ve.
