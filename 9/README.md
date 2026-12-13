# Clase 9 - CSS Animaciones y Transformaciones

Las páginas ya tienen color, se alinean con Flexbox y se adaptan al celular. Esta clase es la que
las pone **en movimiento**: `transform` cambia una caja sin empujar a las vecinas, `transition`
suaviza un cambio de estado, y `@keyframes` arranca sola, sin que nadie toque nada.

Las carpetas se llaman igual que los títulos de las slides. En cada una:

- `inicio/` — los archivos con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — los mismos ya terminados, para comparar.
- `README.md` — los pasos de esa slide y lo que tiene que verse.

| Carpeta | Slide | Qué es |
| :--- | :--- | :--- |
| `LC01-las-cuatro-transformaciones-en-vivo` | Las cuatro transformaciones en vivo | 4 huecos |
| `LC02-transiciones-duracion-retraso-y-curvas` | Transiciones: duración, retraso y curvas | 3 huecos |
| `LC03-keyframes-el-corazon-que-late` | Keyframes: el corazón que late | 5 huecos, 2 páginas |
| `LC04-la-galeria-interactiva-y-el-cargador` | La galería interactiva y el cargador | 4 huecos |
| `EJERCICIO-la-galeria-interactiva-y-el-cargador` | Ejercicio de Clase | `starter/` + `consigna.md` |

El LC03 tiene un `index.html` en la raíz con los enlaces a sus dos páginas.

## Cómo se abre

Clic derecho sobre el `.html` → **Open with Live Server**, y `F12`.

Para esta clase, además de la pestaña **Elements**, abrí la pestaña **Animations**: está en los
tres puntos del panel de DevTools → *More tools* → *Animations*. Muestra la línea de tiempo de
cada animación de la página y, con el selector de velocidad, deja verlas al 25% — que es la única
forma de mirar con calma una curva de velocidad que dura medio segundo.

Todo es local: esta clase funciona sin internet.

## Seis cosas para no olvidarse

1. **La `transition` va en el estado base, nunca en el `:hover`.** Si la escribís en el hover, la
   ida es suave y la vuelta es un golpe seco: al sacar el mouse desaparece la regla que tenía la
   transición.
2. **`transform` no mueve a las vecinas.** Ese es su superpoder y la razón de que sea la propiedad
   que se anima. El borde punteado del LC01 es el espacio original, y no se mueve nunca.
3. **`transition` suaviza las propiedades que le nombrás, no "el hover".** Si ponés
   `transition: width`, el color va a seguir cambiando de golpe aunque cambie al mismo tiempo.
4. **Una transición necesita dos estados y un disparador. Una animación arranca sola.** Si tiene
   que repetirse, tener paradas intermedias o moverse sin que el usuario toque nada: `@keyframes`.
5. **`transform` y `opacity` van por la GPU. `width`, `top` y `margin` van por la CPU.** Animar las
   segundas obliga al navegador a recalcular la posición de todos los vecinos en cada cuadro.
6. **El `@keyframes` es solo el guion. Hasta que no escribís `animation:` en el elemento, no pasa
   nada.** Son dos pasos, siempre.

## Cuando algo no se mueve

| Qué ves | Qué pasó |
| :--- | :--- |
| el cambio sigue siendo de golpe | la `transition` está en el `:hover` en vez del estado base |
| se suaviza una cosa y la otra no | `transition-property` nombra solo esa propiedad. Probá `all` |
| escribí el `@keyframes` y no pasa nada | falta el segundo paso: `animation: nombre duracion ...` en el elemento |
| la animación corrió una vez y se quedó quieta | le pusiste un número de repeticiones. Para verla de nuevo, recargá |
| el elemento vuelve al estado original al terminar | eso hace por defecto. Se arregla con `animation-fill-mode: forwards` |
| puse `forwards` y igual vuelve | ¿sacaste el mouse? Si la animación está en el `:hover`, al salir desaparece entera |
| el `:hover` parpadea | el elemento se está moviendo abajo del mouse. Movelo menos |
| el cargador gira a tirones | le falta `linear`: con `ease` frena y arranca en cada vuelta |
| no encuentro la pestaña Animations | tres puntos del panel de DevTools → *More tools* → *Animations* |
