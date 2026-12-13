# Live Coding 3: Keyframes: el corazón que late

**Clase 09 — CSS Animaciones y Transformaciones** · Frontend

## Pasos

1. Abrí `03-keyframes/index.html`: está todo quieto. Escribí el `@keyframes latido` y asignáselo a `.corazon`.
2. Escribí `animation-iteration-count`: una caja con `3`, la otra con `infinite`.
3. Escribí `animation-direction` en las tres cajas: `normal`, `reverse` y `alternate`.
4. Escribí el `animation-delay` de 1s y el `animation-play-state: paused` del `:hover`.
5. Abrí `04-animation-fill-mode/index.html` y escribí los cuatro valores.

## Cómo se corre

`inicio/index.html` es el índice con las dos páginas. Abrí también la pestaña **Animations** de las DevTools (los tres puntos → More tools): muestra la línea de tiempo de cada animación y deja bajarles la velocidad al 25%.

## Qué debería verse

Medido: en `inicio/` la página tiene **0 animaciones corriendo**; en `solucion/`, **8**, todas en estado `running`, sin que nadie toque nada. Esa es la diferencia entre una transición y una animación.

En `04-animation-fill-mode`, manteniendo el mouse encima y esperando los 2 segundos: la caja `forwards` termina en `scale(1.5)` y verde, mientras la caja `none` sigue en `scale(0.5)` y tomate.

## El paso que importa

El paso 5, y tiene una trampa medida: **`forwards` conserva el último fotograma solo mientras el mouse siga encima.** Al sacarlo, la caja vuelve de golpe a `scale(0.5)` y tomate. No es que `forwards` falle: la animación está declarada dentro del `:hover`, así que al salir desaparece la declaración entera. Hay que decirlo antes de que alguien lo descubra y piense que está roto.
