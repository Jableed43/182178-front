# Ejercicio de clase · La grilla de tarjetas Mobile First

Abrí `starter/index.html`. El HTML ya está: un `.grid-container` con tres `.card`, cada una con imagen, título, descripción y precio. Todo el trabajo es en `starter/style.css`, donde hay seis `TODO` (los cinco pasos; el 2 y el 5 tocan dos reglas cada uno).

La consigna completa también está en la propia página, arriba de la grilla.

## Los pasos

1. El HTML ya tiene `.grid-container` con tres `.card`. No hace falta tocarlo.
2. **Base (celular).** `.grid-container` con `display: flex` y `flex-wrap: wrap`; las tarjetas al `width: 100%` separadas con `margin-bottom`.
3. **Tablet.** `@media (min-width: 768px)`: `width: 48%` en `.card` y `justify-content: space-between` en el contenedor.
4. **Escritorio.** `@media (min-width: 1024px)`: `width: 30%` en `.card`.
5. **Rescate.** `max-width: 100%` y `height: auto` en las imágenes, y `clamp(1rem, 2.5vw, 1.25rem)` en el título de cada tarjeta.

## Resultado esperado

| Ancho | Columnas | Ancho de cada tarjeta | Título |
| :--- | :--- | :--- | :--- |
| 375px | 1 | 343px | 16px (piso) |
| 800px | 2 (la tercera baja sola) | 361px | 20px (techo) |
| 1280px | 3 | 320px | 20px |

Medido en el navegador sobre `solucion/`.

## El detalle que se puede perder

`flex-wrap: wrap` va en la **base**, no dentro del `@media`. Es la única parte donde la consigna original de la cátedra está mal: con `display: flex` y sin `wrap`, las tres tarjetas al 100% no se apilan — se aplastan a **114px cada una** en un celular de 375px. Medido. Es un error silencioso, porque la regla que falta no está en ningún lado donde se la pueda ver.

Que la tercera tarjeta quede sola a la izquierda en la fila de abajo, en tablet, no es un error: es lo que hace cualquier grilla real con un número impar de elementos.
