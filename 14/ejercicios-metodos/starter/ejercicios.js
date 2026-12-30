// EJERCICIOS DE METODOS
// Uno por metodo. Cada uno se resuelve con una funcion de dos o tres lineas.
// Al lado de cada console.log esta lo que tiene que dar: si no coincide, revisalo.


// ============================================================
// 1) .length - cuantos caracteres tiene un texto
// ============================================================

function contarLetras(texto) {
    // TODO
}

console.log("1:", contarLetras("JavaScript")) // 10


// ============================================================
// 2) .toUpperCase() - pasar a mayusculas
// ============================================================

function gritar(texto) {
    // TODO: devolver el texto en mayusculas, con un signo de exclamacion al final
}

console.log("2:", gritar("hola")) // HOLA!


// ============================================================
// 3) .trim() - sacar los espacios de los costados
// ============================================================

// Es la regla de oro de los formularios: el usuario siempre deja espacios.

function limpiar(texto) {
    // TODO
}

console.log("3:", limpiar("   ana   ")) // ana


// ============================================================
// 4) .includes() - saber si un texto contiene otro
// ============================================================

function tieneArroba(email) {
    // TODO: devolver true o false
}

console.log("4:", tieneArroba("ana@mail.com"), tieneArroba("ana.mail.com")) // true false


// ============================================================
// 5) .slice() - cortar un pedazo
// ============================================================

// slice(inicio, fin): el fin no se incluye.

function primerasTres(texto) {
    // TODO: devolver las primeras tres letras
}

console.log("5:", primerasTres("mandarina")) // man


// ============================================================
// 6) .split() - partir un texto en un array
// ============================================================

function separarNombres(texto) {
    // TODO: partir por la coma y devolver el array
}

console.log("6:", separarNombres("Sofia,Mateo,Lucas")) // ["Sofia", "Mateo", "Lucas"]


// ============================================================
// 7) .replaceAll() - reemplazar
// ============================================================

function sacarGuiones(texto) {
    // TODO: cambiar todos los guiones por espacios
}

console.log("7:", sacarGuiones("curso-de-javascript")) // curso de javascript


// ============================================================
// 8) Number() - convertir texto a numero
// ============================================================

// Todo lo que escribe el usuario en un formulario llega como TEXTO.
// Y con texto, el + concatena en vez de sumar.

console.log("8a:", "100" + 50) // 10050  <- el problema

function sumarBien(textoNumero, numero) {
    // TODO: convertir el texto a numero y recien ahi sumar
}

console.log("8b:", sumarBien("100", 50)) // 150


// ============================================================
// 9) .toFixed() y Number.isNaN() - formatear y validar
// ============================================================

// toFixed(2) deja dos decimales, pero devuelve TEXTO.
// Number.isNaN sirve para saber si la conversion fallo.

function mostrarPrecio(texto) {
    // TODO: convertir a numero. Si no es un numero valido devolver
    // "Precio invalido". Si lo es, devolverlo con dos decimales.
}

console.log("9:", mostrarPrecio("1250.5"), mostrarPrecio("hola")) // 1250.50 Precio invalido


// ============================================================
// 10) Math - redondear y sortear
// ============================================================

// Math.round redondea al entero mas cercano.
// Math.random() da un decimal entre 0 y 1 (el 1 nunca sale).

function redondear(numero) {
    // TODO
}

function dado() {
    // TODO: devolver un numero entero del 1 al 6
}

console.log("10a:", redondear(4.6), redondear(4.4)) // 5 4
console.log("10b:", dado(), dado(), dado())         // tres numeros del 1 al 6
