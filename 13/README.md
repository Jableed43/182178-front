# Clase 13 - Control de Flujo y Estructuras de Repetición

En la clase 12 aprendimos a **guardar** datos. Hoy el programa empieza a **decidir** y a
**repetir**: `if`, `switch`, el ternario, y los bucles `for`, `while` y `do/while`.

Todo corre en el navegador con Live Server y la consola. No se usa Node.

| Carpeta | Qué es |
| :--- | :--- |
| `LC00-pendientes-de-la-12` | lo que quedó de la clase anterior: `pendientes.js` + `operadores.js`, 6 huecos |
| `LC01-la-puerta-del-club` | el Live Coding de hoy: 4 huecos |

En cada una: `inicio/` con los `TODO`, `solucion/` para comparar.
Clic derecho sobre el `index.html` → **Open with Live Server**, y `F12` → **Console**.

## Lo que quedó pendiente (se ve al principio)

1. **Copiar por valor y copiar por referencia.** Un número se copia entero; un objeto se
   comparte. Es la trampa más común del lenguaje.
2. **Template literals.** Backticks y `${ }` en lugar de pegar texto con `+`.
3. **Operadores**, en `operadores.js`: aritméticos, el módulo `%`, los atajos `+=` y `++`,
   comparación (`>`, `===`, `!==`) y los lógicos `&&`, `||`, `!`.

El `===` y los lógicos no son un detalle: hoy **todas** las condiciones se escriben con ellos.
Dos para tener a mano: `"5" + "3"` da `"53"`, no 8; y `10 % 2 === 0` es la forma de preguntar
si un número es par, que es justo lo que hace el `continue` del Live Coding.

## Las ideas de hoy

1. **`if / else if / else`** es el mecanismo principal. Se lee de arriba hacia abajo y se
   queda en la **primera** condición que da verdadera.
2. **`switch`** sirve cuando comparás **una** variable contra **varios valores fijos**. Cada
   caso necesita su `break`.
3. **`for`** cuando sabés cuántas vueltas son; **`while`** cuando dependés de una condición
   que cambia adentro.
4. **`break`** sale del bucle. **`continue`** saltea solo esa vuelta.

## Truthy y falsy

Una condición no necesita un `true`: JavaScript convierte lo que le pongas. Son falsy
**exactamente estos seis**, y todo lo demás es truthy:

```js
false, 0, "", null, undefined, NaN
```

Ojo con dos que confunden: `"0"` (texto) es **truthy**, y `[]` (array vacío) también.

## Cinco cosas para no olvidarse

1. **`=` asigna, `==` compara, `===` compara bien.** Escribir `if (x = 5)` no compara: le
   asigna 5 a `x` y siempre da verdadero.
2. **Sin `break`, el `switch` sigue de largo** y ejecuta los casos de abajo. Se llama
   *fall-through* y casi nunca es lo que querés.
3. **Un `while` necesita que algo cambie adentro.** Si la condición nunca se vuelve falsa, se
   cuelga la pestaña. Esa es la razón del `accesoConcedido = true`.
4. **El `for` tiene tres partes separadas por `;`**: dónde arranca, hasta cuándo sigue, y
   cuánto avanza. Si te falta el avance, es bucle infinito.
5. **`continue` saltea la vuelta, `break` corta el bucle.** Se confunden todo el tiempo.

## Cuando algo no anda

| Qué ves | Qué pasó |
| :--- | :--- |
| la pestaña se cuelga | bucle infinito: al `while` no le cambia nunca la condición, o al `for` le falta el `i++` |
| el `if` siempre entra | escribiste `=` en vez de `===` |
| el `switch` imprime dos cosas | falta un `break` en el caso de arriba |
| `10 == "10"` da `true` y no lo esperaba | `==` convierte tipos. Usá `===` |
| el bucle no entra nunca | la condición ya arranca en falso: revisá el valor inicial |
| el `for` hace una vuelta de más o de menos | `<` contra `<=`: con `i < 10` llega hasta 9 |
| `i is not defined` fuera del for | `let` en el `for` vive solo adentro del bucle |
