// EJERCICIOS DE METODOS - RESUELTO


// ============================================================
// 1) .length - cuantos caracteres tiene un texto
// ============================================================

function contarLetras(texto) {
    return texto.length
}

console.log("1:", contarLetras("JavaScript")) // 10


// ============================================================
// 2) .toUpperCase() - pasar a mayusculas
// ============================================================

function gritar(texto) {
    return texto.toUpperCase() + "!"
}

console.log("2:", gritar("hola")) // HOLA!


// ============================================================
// 3) .trim() - sacar los espacios de los costados
// ============================================================

function limpiar(texto) {
    return texto.trim()
}

console.log("3:", limpiar("   ana   ")) // ana

// Ojo: los metodos de string NO modifican el original, devuelven uno nuevo.
// Por eso hay que guardar el resultado o devolverlo.


// ============================================================
// 4) .includes() - saber si un texto contiene otro
// ============================================================

function tieneArroba(email) {
    return email.includes("@")
}

console.log("4:", tieneArroba("ana@mail.com"), tieneArroba("ana.mail.com")) // true false


// ============================================================
// 5) .slice() - cortar un pedazo
// ============================================================

function primerasTres(texto) {
    return texto.slice(0, 3) // del 0 al 3, sin incluir el 3
}

console.log("5:", primerasTres("mandarina")) // man


// ============================================================
// 6) .split() - partir un texto en un array
// ============================================================

function separarNombres(texto) {
    return texto.split(",")
}

console.log("6:", separarNombres("Sofia,Mateo,Lucas")) // ["Sofia", "Mateo", "Lucas"]


// ============================================================
// 7) .replaceAll() - reemplazar
// ============================================================

function sacarGuiones(texto) {
    return texto.replaceAll("-", " ")
}

console.log("7:", sacarGuiones("curso-de-javascript")) // curso de javascript

// replace cambia SOLO el primero. replaceAll cambia todos.


// ============================================================
// 8) Number() - convertir texto a numero
// ============================================================

console.log("8a:", "100" + 50) // 10050  <- el problema

function sumarBien(textoNumero, numero) {
    return Number(textoNumero) + numero
}

console.log("8b:", sumarBien("100", 50)) // 150


// ============================================================
// 9) .toFixed() y Number.isNaN() - formatear y validar
// ============================================================

function mostrarPrecio(texto) {
    const precio = Number(texto)

    if (Number.isNaN(precio)) {
        return "Precio invalido"
    }

    return precio.toFixed(2)
}

console.log("9:", mostrarPrecio("1250.5"), mostrarPrecio("hola")) // 1250.50 Precio invalido

// toFixed devuelve TEXTO: si despues hay que hacer cuentas, va al final.


// ============================================================
// 10) Math - redondear y sortear
// ============================================================

function redondear(numero) {
    return Math.round(numero)
}

function dado() {
    return Math.floor(Math.random() * 6) + 1
}

console.log("10a:", redondear(4.6), redondear(4.4)) // 5 4
console.log("10b:", dado(), dado(), dado())         // tres numeros del 1 al 6

// La formula del dado, por partes:
// Math.random()     -> 0 a 0.999...
// * 6               -> 0 a 5.999...
// Math.floor(...)   -> 0, 1, 2, 3, 4 o 5
// + 1               -> 1 a 6
