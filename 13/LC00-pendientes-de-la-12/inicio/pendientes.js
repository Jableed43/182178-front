// Lo que quedo pendiente de la clase 12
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

// TODO (Live Coding): copiar perro_1 a otra variable, cambiarle el nombre y mostrar el original


// ============================================================
// 2) TEMPLATE LITERALS
// ============================================================

// Antes se pegaba texto con +, y se escapaban los espacios a mano
let alumno = "francisco"
let nota = 8
console.log("El alumno " + alumno + " saco " + nota)

// Con backticks (alt + 96) y ${ } se escribe de corrido,
// y adentro del ${ } se pueden hacer cuentas.
// TODO (Live Coding): imprimir la misma frase con un template literal y la nota + 1


// ============================================================
// 3) OPERADORES
// ============================================================

// Aritmeticos
console.log(5 + 5, 5 - 5, 5 * 5, 5 / 5)

// Modulo % -> devuelve el RESTO de la division.
// Sirve para saber si un numero es par: si el resto de dividir por 2 es 0, es par.
console.log(10 % 2) // 0 -> par
console.log(7 % 2)  // 1 -> impar

// TODO (Live Coding): escribir el atajo += para sumarle 5 a un contador


// Comparacion: == mira el valor, === mira el valor Y el tipo
// TODO (Live Coding): comparar 10 con "10" con == y con ===, y predecir cada resultado antes de ejecutar

