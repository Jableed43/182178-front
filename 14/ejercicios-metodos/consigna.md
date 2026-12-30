# Ejercicios de métodos

Estos son los métodos que quedaron sin ver en clase. Son **diez ejercicios cortos**: cada uno
se resuelve con una función de dos o tres líneas, usando lo que ya vimos.

## Cómo trabajar

1. Abrí `starter/index.html` con Live Server (clic derecho → *Open with Live Server*).
2. Abrí la consola con `F12` → pestaña **Console**.
3. Completá los `// TODO` de `starter/ejercicios.js`, de a uno.
4. Al lado de cada `console.log` hay un comentario con **lo que tiene que dar**. Si no coincide,
   revisá ese ejercicio antes de seguir.
5. Cuando termines, compará con `solucion/`.

Al principio va a imprimir `undefined` en casi todos: es normal, significa que a la función
le falta el `return`. Es la misma pista que vimos en clase.

## Los diez

| # | Método | Qué hay que hacer |
| :-- | :--- | :--- |
| 1 | `.length` | contar los caracteres de un texto |
| 2 | `.toUpperCase()` | pasar a mayúsculas y agregar `!` |
| 3 | `.trim()` | sacar los espacios de los costados |
| 4 | `.includes()` | ver si un email tiene arroba |
| 5 | `.slice()` | devolver las primeras tres letras |
| 6 | `.split()` | partir `"Sofia,Mateo,Lucas"` en un array |
| 7 | `.replaceAll()` | cambiar los guiones por espacios |
| 8 | `Number()` | sumar bien un texto y un número |
| 9 | `.toFixed()` y `Number.isNaN()` | mostrar un precio, o avisar que es inválido |
| 10 | `Math.round` y `Math.random` | redondear, y tirar un dado del 1 al 6 |

## Tres cosas que conviene saber antes de arrancar

**Los métodos de string no modifican el original.** Devuelven uno nuevo. Por eso hay que
guardar el resultado o devolverlo:

```js
let nombre = "   ana   "
nombre.trim()              // no cambia nada
let limpio = nombre.trim() // así sí
```

**Todo lo que escribe el usuario llega como texto.** Y con texto, el `+` concatena en vez de
sumar. Por eso el ejercicio 8 imprime `10050` antes de que lo arregles.

**`toFixed` devuelve texto, no número.** Si después hay que hacer cuentas, va al final de todo.

## El ejercicio 10, por partes

La fórmula del dado tiene cuatro pasos:

```js
Math.random()     // 0 a 0.999...
* 6               // 0 a 5.999...
Math.floor(...)   // 0, 1, 2, 3, 4 o 5
+ 1               // 1 a 6
```

`Math.random()` nunca devuelve 1, por eso se multiplica por 6 y no por 5.

## Si querés seguir

En `../demos/` están los archivos `10_metodos_strings.js`, `11_metodos_numbers.js` y
`12_objeto_math.js` con todos los métodos y muchos más ejemplos. Se abren con Live Server igual
que estos.
