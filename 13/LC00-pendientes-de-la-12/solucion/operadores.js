// OPERADORES - RESUELTO
// Un operador toma uno o dos valores y devuelve otro valor.

// ============================================================
// 1) ARITMETICOS - la calculadora
// ============================================================

console.log(5 + 3) // 8
console.log(5 - 3) // 2
console.log(5 * 3) // 15
console.log(5 / 3) // 1.6666666666666667

// Ojo con el + : con numeros suma, con texto pega
console.log(5 + 3)     // 8
console.log("5" + "3") // "53"  -> esto NO es una suma
console.log("5" + 3)   // "53"  -> alcanza con que UNO sea texto


// ============================================================
// 2) MODULO %  - el resto de la division
// ============================================================

// 10 dividido 3 da 3, y sobra 1. Ese 1 es el modulo.
console.log(10 % 3) // 1

// Se usa casi siempre para una sola cosa: saber si un numero es par.
// Si el resto de dividir por 2 es 0, es par.
console.log(8 % 2) // 0 -> par
console.log(7 % 2) // 1 -> impar


// ============================================================
// 3) ASIGNACION COMPUESTA - atajos para no repetir
// ============================================================

let puntaje = 100

// La forma larga: agarro el valor, le sumo, lo vuelvo a guardar
puntaje = puntaje + 10
console.log(puntaje) // 110

puntaje += 10 // es exactamente lo mismo que puntaje = puntaje + 10
console.log(puntaje) // 120
puntaje -= 20
console.log(puntaje) // 100


// ++ suma uno. Es el que se usa en los bucles for.
let contador = 0
contador++
console.log(contador) // 1


// ============================================================
// 4) COMPARACION - preguntan, y devuelven true o false
// ============================================================

console.log(10 > 5)  // true
console.log(10 < 5)  // false
console.log(10 >= 10) // true

// == compara el VALOR, y si los tipos no coinciden los convierte
// === compara el VALOR Y EL TIPO. No convierte nada.
console.log(10 == "10")  // true  -> convirtio el texto a numero
console.log(10 === "10") // false -> number no es string
// Usar siempre ===. El == es el que genera los bugs raros.


// La version negada: != y !==
console.log(10 != "10")  // false
console.log(10 !== "10") // true


// ============================================================
// 5) LOGICOS - combinan condiciones
// ============================================================

let edad = 20
let tieneEntrada = true

// &&  AND  -> true solo si las DOS son true
console.log(edad >= 18 && tieneEntrada) // true
console.log(edad >= 18 && false)        // false -> con una que falle, alcanza


// ||  OR   -> true si al menos UNA es true
console.log(edad >= 18 || tieneEntrada) // true

// !   NOT  -> da vuelta el valor
console.log(!tieneEntrada) // false
