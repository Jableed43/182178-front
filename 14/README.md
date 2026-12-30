# Clase 14 - Funciones y Métodos de Datos

Hasta ahora el código se ejecutaba de arriba hacia abajo, una sola vez. Una **función** es un
bloque con nombre que se escribe una vez y se ejecuta todas las que haga falta, con datos
distintos cada vez. Es la primera herramienta para no repetir código.

Todo corre en el navegador con Live Server y la consola. No se usa Node.

| Carpeta | Qué es |
| :--- | :--- |
| `LC00-pendientes-de-la-13` | bucles completos y valor-vs-referencia: 12 huecos |
| `LC01-funciones` | el Live Coding de funciones: 12 huecos |
| `demos/` | los 12 archivos de referencia, corren todos juntos |
| `ejercicios-metodos/` | **10 ejercicios cortos** de los metodos que quedaron sin ver |

En cada LC: `inicio/` con los `TODO`, `solucion/` para comparar.
Clic derecho sobre el `index.html` → **Open with Live Server**, y `F12` → **Console**.

## Primero: terminar los bucles

En la clase 13 vimos el `for` por arriba. Se completa con:

- **`for` al derecho y al revés**, y por qué la condición va con `<` y no con `<=`.
- **`while`**: cuando no sabés cuántas vueltas son.
- **`do...while`**: igual, pero el cuerpo corre al menos una vez.
- **`break`** (corta el bucle) y **`continue`** (saltea una vuelta).
- **`for...of`**: el atajo cuando no te importa el índice.

Y **copiar por valor contra copiar por referencia**, que venía de la 12 y hoy importa: cuando
una función recibe un objeto, recibe el original, no una copia.

## Las ideas de hoy

1. **Declarar no es ejecutar.** Escribir la función es el plano; los paréntesis la construyen.
2. **Parámetro no es argumento.** El parámetro es el nombre vacío que usa la función adentro;
   el argumento es el valor concreto que le pasás al llamarla.
3. **`return` devuelve, `console.log` muestra.** Sin `return`, la función devuelve `undefined`
   y no podés usar el resultado para nada.
4. **Scope**: lo declarado adentro de una función no existe afuera.
5. **Arrow functions**: la misma función, más corta. Con llaves, el `return` es obligatorio.
6. **Callbacks**: una función se puede pasar como dato. Se pasa **sin** paréntesis.

## El error de las flechas

```js
const doblar  = (n) => n * 2     // sin llaves: devuelve solo
const doblar2 = (n) => { n * 2 } // con llaves y sin return: undefined
const doblar3 = (n) => { return n * 2 } // con llaves: el return es obligatorio
```

Las llaves abren un cuerpo de función. Adentro de un cuerpo, si no escribís `return`, no se
devuelve nada. Es el error número uno al empezar con flechas.

## Cinco cosas para no olvidarse

1. **Sin paréntesis, la función no se ejecuta.** `saludar` es la función; `saludar()` la corre.
   Esa diferencia es justo lo que hace posible pasar un callback.
2. **Después de un `return` no se ejecuta nada más** dentro de esa función.
3. **Una función que recibe un objeto puede modificarlo.** Si recibe un número, no.
4. **Los parámetros por defecto** (`function f(x = 10)`) se usan solo si no pasás ese argumento.
5. **`undefined` es la pista.** Si una función devuelve `undefined`, casi siempre falta un
   `return` o sobran unas llaves.

## Cuando algo no anda

| Qué ves | Qué pasó |
| :--- | :--- |
| `undefined` donde esperabas un valor | falta el `return`, o pusiste llaves en una arrow sin `return` |
| `is not a function` | el nombre está mal escrito, o le pusiste `()` a algo que no es función |
| la función no hace nada | la declaraste pero no la llamaste: faltan los paréntesis |
| el callback se ejecuta antes de tiempo | lo pasaste con `()`. Se pasa **sin** paréntesis |
| `is not defined` al leer una variable | está declarada adentro de una función: es local |
| cambié el objeto adentro de la función y cambió afuera | es copiar por referencia. No es un error |
| la función anda si la llamo arriba de donde está escrita | eso es hoisting, y solo pasa con `function nombre() {}` |
