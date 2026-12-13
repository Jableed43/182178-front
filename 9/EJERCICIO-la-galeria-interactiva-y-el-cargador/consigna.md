# Ejercicio de clase · La galería interactiva y el cargador

Abrí `starter/index.html`. El HTML ya está: tres tarjetas, un círculo para el cargador y un botón de compra. Todo el trabajo es en `starter/style.css`, donde hay siete `TODO`.

La consigna completa también está en la propia página.

## Los pasos

1. **Tarjetas flotantes.** Las tres `.tarjeta` ya están en fila con Flexbox y `gap`. No hace falta tocarlas.
2. **Efecto ascensor.** `transition: all 0.3s ease` en el estado base de `.tarjeta`, y en `.tarjeta:hover` un `transform: translateY(-12px)` con una sombra más profunda.
3. **El cargador infinito.** `@keyframes girar` de `rotate(0deg)` a `rotate(360deg)`, aplicado a `.spinner` con `1s linear infinite`.
4. **Desafío.** `@keyframes pulse`: al 50%, `scale(1.08)` y la sombra expandida a 15px con transparencia 0. Aplicado al `.cta-button` con `1.5s ease-in-out infinite`, y pausado en `:hover` con `animation-play-state: paused`.

## Resultado esperado

Medido sobre `solucion/`:

- la página arranca con **dos animaciones corriendo**, `girar` y `pulse`, sin que nadie toque nada;
- al pasar el mouse por el botón, **solo `pulse` pasa a `paused`**: el cargador sigue girando, porque son dos elementos distintos;
- al pasar el mouse por la primera tarjeta, sube 12px exactos y las otras dos no se mueven.

En `starter/` hay **0 animaciones** y la transición de la tarjeta vale `0s`.

## El detalle que se puede perder

Para que el pulso se vea como un anillo que se expande no alcanza con cambiar el color de la sombra: hay que animar a la vez el tercer valor del `box-shadow` (el *spread*, de `0` a `15px`) y su transparencia (de `0.6` a `0`). Si solo cambiás el color, la sombra parpadea en el lugar en vez de expandirse.

Y el `@keyframes pulse` podría tener solo el fotograma `50%`: CSS completa el `0%` y el `100%` con el estilo base del elemento. Acá están escritos igual, para que se vea el antes y el después.
