// Copiar por VALOR y copiar por REFERENCIA
// Esto viene pendiente desde la clase 12, y hoy hace falta:
// cuando una funcion recibe un objeto, recibe la referencia.

// ============================================================
// 1) Los primitivos se copian ENTEROS
// ============================================================

// number, string, boolean, null, undefined
let a = 10
let b = a   // se copia el VALOR: b tiene su propio 10
b = 99

console.log("a:", a, "b:", b) // 10 99 -> el original quedo intacto


// ============================================================
// 2) Los objetos y los arrays NO se copian
// ============================================================

// Lo que se copia es la DIRECCION: donde esta guardado el objeto.
// Las dos variables terminan apuntando al mismo lugar.

let perro_1 = {
    nombre: "firulais",
    peso: 16,
}

// TODO (Live Coding): copiar perro_1 a perro_2, cambiarle el nombre a perro_2
// y despues imprimir el nombre de perro_1


// Lo mismo pasa con los arrays
const invitados = ["Sofia", "Mateo"]
const otrosInvitados = invitados
otrosInvitados.push("Valentina")

console.log(invitados) // los tres: es el MISMO array


// ============================================================
// 3) Por que importa hoy
// ============================================================

// Si una funcion recibe un numero, trabaja con una copia: no lo toca.
// Si recibe un objeto, trabaja con el original: lo modifica.
// TODO (Live Coding): escribir una funcion que le suba el peso al perro que recibe,
// llamarla con perro_1 y volver a imprimir perro_1

