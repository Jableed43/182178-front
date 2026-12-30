// EJERCICIOS
// Diez ejercicios cortos con lo que vimos en clase: funciones, parametros,
// return, condicionales, operadores y bucles. Nada nuevo.
// Al lado de cada console.log esta lo que tiene que dar.


const nombres = ["Sofia", "Mateo", "Valentina", "Lucas"]

const precios = [100, 250, 80, 320]


// ============================================================
// 1) Funcion con parametro y return
// ============================================================

function presentar(nombre, edad) {
    // TODO: devolver "Soy Sofia y tengo 20 anios" usando template literals
}

console.log("1:", presentar("Sofia", 20)) // Soy Sofia y tengo 20 anios


// ============================================================
// 2) Parametro por defecto
// ============================================================

function saludarCon(nombre = "invitado") {
    // TODO: devolver "Bienvenido, nombre"
}

console.log("2:", saludarCon("Mateo"), "/", saludarCon()) // Bienvenido, Mateo / Bienvenido, invitado


// ============================================================
// 3) Validacion por tipo y por existencia
// ============================================================

// Como el saludarValidado que vimos: typeof para el tipo, y el valor
// solo para la existencia.

function validarNombre(nombre) {
    // TODO: si no es string o viene vacio, devolver "Dato invalido".
    // Si esta bien, devolver el nombre.
}

console.log("3:", validarNombre("Lucas"), "/", validarNombre(false), "/", validarNombre())
// Lucas / Dato invalido / Dato invalido


// ============================================================
// 4) Operador modulo y ternario
// ============================================================

// Un numero es par si el resto de dividirlo por 2 es 0.

function esPar(numero) {
    // TODO: devolver "par" o "impar" con un ternario
}

console.log("4:", esPar(10), esPar(7)) // par impar


// ============================================================
// 5) if / else if
// ============================================================

function nota(puntaje) {
    // TODO: 7 o mas -> "aprobado". 4 a 6 -> "recuperatorio". Menos de 4 -> "desaprobado".
}

console.log("5:", nota(9), nota(5), nota(2)) // aprobado recuperatorio desaprobado


// ============================================================
// 6) switch
// ============================================================

function diaDeLaSemana(numero) {
    // TODO: 1 -> "lunes", 2 -> "martes", 3 -> "miercoles".
    // Cualquier otro -> "dia no reconocido". Acordate del break.
}

console.log("6:", diaDeLaSemana(2), "/", diaDeLaSemana(9)) // martes / dia no reconocido


// ============================================================
// 7) for
// ============================================================

function sumarHasta(tope) {
    // TODO: sumar todos los numeros del 1 al tope y devolver el total
}

console.log("7:", sumarHasta(5)) // 15


// ============================================================
// 8) for...of
// ============================================================

function sumarPrecios(lista) {
    // TODO: recorrer la lista con for...of y devolver el total
}

console.log("8:", sumarPrecios(precios)) // 750


// ============================================================
// 9) while
// ============================================================

function contarHastaDiez() {
    // TODO: arrancar en 0 y sumar de a 1 mientras sea menor que 10.
    // Devolver cuantas vueltas dio.
}

console.log("9:", contarHastaDiez()) // 10


// ============================================================
// 10) Callback
// ============================================================

// Se pasa SIN parentesis.

function aplicarATodos(lista, queHacer) {
    // TODO: recorrer la lista, aplicarle queHacer a cada elemento
    // e imprimir el resultado
}

const gritar = (texto) => texto + "!"

console.log("10:")
aplicarATodos(nombres, gritar) // Sofia! Mateo! Valentina! Lucas!
