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

let perro_2 = perro_1
perro_2.nombre = "toby"

console.log("perro_1:", perro_1.nombre) // toby -> cambio el ORIGINAL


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
function engordar(perro) {
    perro.peso = perro.peso + 5
}

engordar(perro_1)
console.log("peso despues:", perro_1.peso) // 21 -> la funcion toco el original

