// EJERCICIOS - RESUELTO


const nombres = ["Sofia", "Mateo", "Valentina", "Lucas"]

const precios = [100, 250, 80, 320]


// ============================================================
// 1) Funcion con parametro y return
// ============================================================

function presentar(nombre, edad) {
    return `Soy ${nombre} y tengo ${edad} anios`
}

console.log("1:", presentar("Sofia", 20)) // Soy Sofia y tengo 20 anios


// ============================================================
// 2) Parametro por defecto
// ============================================================

function saludarCon(nombre = "invitado") {
    return "Bienvenido, " + nombre
}

console.log("2:", saludarCon("Mateo"), "/", saludarCon()) // Bienvenido, Mateo / Bienvenido, invitado

// El valor por defecto se usa SOLO si no pasas ese argumento.


// ============================================================
// 3) Validacion por tipo y por existencia
// ============================================================

function validarNombre(nombre) {
    if (typeof nombre !== "string" || !nombre) {
        return "Dato invalido"
    }
    return nombre
}

console.log("3:", validarNombre("Lucas"), "/", validarNombre(false), "/", validarNombre())
// Lucas / Dato invalido / Dato invalido

// typeof mira el TIPO. El !nombre mira que no venga vacio: "" es falsy.


// ============================================================
// 4) Operador modulo y ternario
// ============================================================

function esPar(numero) {
    return numero % 2 === 0 ? "par" : "impar"
}

console.log("4:", esPar(10), esPar(7)) // par impar


// ============================================================
// 5) if / else if
// ============================================================

function nota(puntaje) {
    if (puntaje >= 7) {
        return "aprobado"
    } else if (puntaje >= 4) {
        return "recuperatorio"
    } else {
        return "desaprobado"
    }
}

console.log("5:", nota(9), nota(5), nota(2)) // aprobado recuperatorio desaprobado

// El orden importa: si preguntas por >= 4 primero, un 9 entra ahi y nunca
// llega al aprobado.


// ============================================================
// 6) switch
// ============================================================

function diaDeLaSemana(numero) {
    switch (numero) {
        case 1:
            return "lunes"
        case 2:
            return "martes"
        case 3:
            return "miercoles"
        default:
            return "dia no reconocido"
    }
}

console.log("6:", diaDeLaSemana(2), "/", diaDeLaSemana(9)) // martes / dia no reconocido

// Aca el return ya corta la funcion, asi que no hace falta el break.
// Si en vez de return usas console.log, el break es obligatorio.


// ============================================================
// 7) for
// ============================================================

function sumarHasta(tope) {
    let total = 0
    for (let i = 1; i <= tope; i++) {
        total += i
    }
    return total
}

console.log("7:", sumarHasta(5)) // 15  (1+2+3+4+5)

// Aca si va <=, porque el tope entra en la cuenta.


// ============================================================
// 8) for...of
// ============================================================

function sumarPrecios(lista) {
    let total = 0
    for (const precio of lista) {
        total += precio
    }
    return total
}

console.log("8:", sumarPrecios(precios)) // 750


// ============================================================
// 9) while
// ============================================================

function contarHastaDiez() {
    let contador = 0
    while (contador < 10) {
        contador++
    }
    return contador
}

console.log("9:", contarHastaDiez()) // 10

// Sin el contador++ la condicion nunca se vuelve falsa: bucle infinito.


// ============================================================
// 10) Callback
// ============================================================

function aplicarATodos(lista, queHacer) {
    for (const elemento of lista) {
        console.log(queHacer(elemento))
    }
}

const gritar = (texto) => texto + "!"

console.log("10:")
aplicarATodos(nombres, gritar) // Sofia! Mateo! Valentina! Lucas!

// Se pasa gritar, sin parentesis. Con parentesis lo estariamos ejecutando
// nosotros y le pasariamos el RESULTADO, no la funcion.
