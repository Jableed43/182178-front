# Ejercicios de la clase 14

Diez ejercicios cortos **con lo que ya vimos**. No hay nada nuevo: funciones, parámetros,
`return`, condicionales, operadores y bucles. Cada uno se resuelve con dos a cinco líneas.

## Cómo trabajar

1. Abrí `starter/index.html` con Live Server (clic derecho → *Open with Live Server*).
2. Abrí la consola con `F12` → pestaña **Console**.
3. Completá los `// TODO` de `starter/ejercicios.js`, de a uno.
4. Al lado de cada `console.log` hay un comentario con **lo que tiene que dar**. Si no coincide,
   revisá ese ejercicio antes de seguir.
5. Cuando termines, compará con `solucion/`.

Al principio va a imprimir `undefined` en casi todos: es normal, significa que a la función le
falta el `return`.

## Los diez

| # | Tema | Qué hay que hacer |
| :-- | :--- | :--- |
| 1 | parámetros y `return` | devolver una presentación con template literals |
| 2 | parámetro por defecto | saludar con un nombre, o con "invitado" |
| 3 | validación | `typeof` para el tipo, y el valor para la existencia |
| 4 | `%` y ternario | decir si un número es par o impar |
| 5 | `if` / `else if` | aprobado, recuperatorio o desaprobado |
| 6 | `switch` | el día de la semana según el número |
| 7 | `for` | sumar del 1 al tope |
| 8 | `for...of` | sumar los precios de una lista |
| 9 | `while` | contar hasta diez |
| 10 | callback | aplicarle una función a cada elemento |

Van en orden de dificultad: del 1 al 3 son funciones sueltas, del 4 al 6 condicionales, del 7
al 9 bucles, y el 10 junta función y bucle.

## Las trampas de siempre

**El orden del `if` importa.** En el 5, si preguntás por `>= 4` antes que por `>= 7`, un 9 entra
en el recuperatorio y nunca llega al aprobado.

**El `while` necesita que algo cambie adentro.** En el 9, sin el `contador++` la condición nunca
se vuelve falsa y se cuelga la pestaña.

**El callback se pasa sin paréntesis.** En el 10 va `aplicarATodos(nombres, gritar)`. Con
paréntesis lo ejecutarías vos y le pasarías el resultado, no la función.

**`<` o `<=`.** En el 7 va `<=` porque el tope entra en la cuenta. Cuando recorrés un array va
`<`, porque el último índice es `length - 1`.
