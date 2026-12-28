// Aritmeticos
console.log(5 + 5)
console.log(8 - 3)
console.log(5 * 3)
console.log(10 / 2)

// Modulo %
console.log(10 % 3)

// Asignacion compuesta - ATAJOS

// ¿cuanto es puntaje + 10?, quiero guardar en puntaje el resultado
let puntaje = 100
// puntaje = puntaje + 10
puntaje += 10

// puntaje = puntaje - 20
puntaje -= 20

// puntaje = puntaje * 2
puntaje *= 2

// puntaje = puntaje / 5
puntaje /= 5

console.log(puntaje);

// extra
let contador = 0
contador++ // contador += 1
console.log("extra", contador)

// Operadores de comparacion - LOGICA
console.log("10 > 5",10 > 5)
console.log("10 < 5",10 < 5)
console.log("10 >= 10",10 >= 10)
console.log("10 <= 10",10 <= 10)

// un solo igual es de asignacion de valor
let numero = 10
// dos iguales es comparacion simple - comparacion por valor, ignora tipo
console.log("10" == 10)

// tres iguales es comparacion estricta - comparacion por valor y tipo
console.log("10" === 10)

// negacion
// console.log("10" == 10)
console.log("10" != 10)

//console.log("10" === 10)
console.log("10" !== 10)

console.log("!false",!false)
console.log("!true",!true);

// falsy
0, "", null, undefined, false
// truthy
2, -10, " ", [], {}, function name() {}, true

// sentencias logicas
// solamente van a ingresar al evento quienes tengan mas de 18 años y además tengan entrada

let edad = 20
let tieneEntrada = true

// TABLA de la VERDAD
// AND - && - Conjuncion
// Para que AND de verdadero, todos sus terminos deben ser verdaderos
// se deben cumplir todas las condiciones
console.log(edad >= 18 && tieneEntrada) // true
console.log(edad >= 18 && false) // false

// OR - || - Disyuncion
// Para que OR de verdadero, al menos uno de sus terminos debe ser verdadero
// se debe cumplir al menos una condicion
// Para que OR de falso, todos los terminos deben ser falsos
console.log(edad >= 18 || tieneEntrada) // true

// NOT - ! -> invierte el valor
console.log(!tieneEntrada) // false

