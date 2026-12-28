// Lo que quedo pendiente de la clase 12 - RESUELTO
// Son tres cosas, y las tres hacen falta hoy.

// ============================================================
// 1) COPIAR POR VALOR y COPIAR POR REFERENCIA
// ============================================================

// Los primitivos (number, string, boolean) se copian ENTEROS.
let a = 10
let b = a
b = 99
console.log(a, b) // 10 99 -> el original no se toco

// Los objetos y los arrays NO se copian: se comparte la direccion.
let perro_1 = {
    colorPelo: "negro",
    peso: 16,
    nombre: "firulais",
}

let perro_2 = perro_1
perro_2.nombre = "toby"
console.log(perro_1.nombre) // toby -> cambio el ORIGINAL
// Se copio la direccion, no el contenido: los dos nombres apuntan al mismo objeto.


// ============================================================
// 2) TEMPLATE LITERALS
// ============================================================

// Antes se pegaba texto con +, y se escapaban los espacios a mano
let alumno = "francisco"
let nota = 8
console.log("El alumno " + alumno + " saco " + nota)

// Con backticks (alt + 96) y ${ } se escribe de corrido,
// y adentro del ${ } se pueden hacer cuentas.
console.log(`El alumno ${alumno} saco ${nota} y con el recuperatorio ${nota + 1}`)


// ============================================================
// 3) OPERADORES
// ============================================================

// Aritmeticos
console.log(5 + 5, 5 - 5, 5 * 5, 5 / 5)

// Modulo % -> devuelve el RESTO de la division.
// Sirve para saber si un numero es par: si el resto de dividir por 2 es 0, es par.
console.log(10 % 2) // 0 -> par
console.log(7 % 2)  // 1 -> impar

let contador = 0
contador += 5 // es lo mismo que: contador = contador + 5
console.log(contador) // 5


// Comparacion: == mira el valor, === mira el valor Y el tipo
console.log(10 == "10")  // true  -> == convierte el texto a numero
console.log(10 === "10") // false -> === compara tambien el tipo
// Usar siempre ===. El == es el que genera bugs raros.

