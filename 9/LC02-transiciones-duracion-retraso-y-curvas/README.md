# Live Coding 2: Transiciones: duración, retraso y curvas

**Clase 09 — CSS Animaciones y Transformaciones** · Frontend

## Pasos

1. Abrí `index.html` y pasá el mouse por el botón mágico: todavía cambia **de golpe**.
2. Escribí `transition: all 0.3s ease` en el estado base de `.boton-magico`, nunca en el `:hover`.
3. Escribí las dos cajas de `transition-property`: una con `all`, la otra con `width`. Las dos cambian de color **y** de ancho al pasar el mouse.
4. Escribí la duración de 3s y el retraso de 1s, y comparalos.

## Cómo se corre

Abrí `inicio/index.html`. Las cinco cajas de curvas **ya vienen escritas**: no son un hueco, son la comparación.

## Qué debería verse

| Caja | Qué hace el hover | Qué se suaviza |
| :--- | :--- | :--- |
| `all` | cambia de color y escala | las dos cosas |
| `width` | cambia de color y de ancho | **solo el ancho**: el color salta de golpe |
| duración 3s | cambia de color | tarda 3 segundos enteros |
| delay 1s | cambia de color | no pasa nada durante 1 segundo, y recién ahí arranca |

Las cinco curvas tardan lo mismo, 1,5 segundos. Lo que cambia es cómo reparten ese tiempo.

## El paso que importa

El paso 3, la caja `width`. Es la demostración de que `transition` no suaviza "el hover": suaviza **las propiedades que le nombraste**. Todo lo demás sigue cambiando instantáneamente, en el mismo elemento y al mismo tiempo.

## Un detalle del material

Las cinco cajas de curvas animan `width`, que es justo la propiedad que más adelante en la clase se desaconseja animar. Es a propósito: si se movieran con `transform`, se escaparían de abajo del mouse a mitad de camino y el `:hover` empezaría a parpadear. Está comentado en el CSS.
