// FUNCIONES - RESUELTO


// ============================================================
// 1) DECLARAR no es EJECUTAR
// ============================================================

// Esto es el plano de la casa. Escribirlo no construye nada.
function saludar() {
    console.log("Hola comision")
}

// Hasta que no la llamamos con los parentesis, no pasa nada.
saludar()


// ============================================================
// 2) PARAMETROS y ARGUMENTOS
// ============================================================

// Parametro: el nombre que usa la funcion adentro.
// Argumento: el valor concreto que le pasamos al llamarla.

function saludarA(nombre) {
    console.log("Hola " + nombre)
}

saludarA("Sofia")
saludarA("Mateo")


// ============================================================
// 3) RETURN - devolver un valor
// ============================================================

// console.log MUESTRA. return DEVUELVE, para poder usarlo despues.

function sumarMal(a, b) {
    console.log(a + b) // muestra, pero no devuelve nada
}

const resultadoMal = sumarMal(2, 3)
console.log("sin return:", resultadoMal) // undefined

function sumar(a, b) {
    return a + b
}

const resultado = sumar(2, 3)
console.log("con return:", resultado)           // 5
console.log("y lo puedo usar:", resultado * 10) // 50

// Despues de un return no se ejecuta nada mas. Es el freno de mano.
function conFreno() {
    return "primero"
    console.log("esto no se ejecuta nunca")
}
console.log(conFreno())


// ============================================================
// 4) SCOPE - donde vive cada variable
// ============================================================

let fruta = "manzana" // global: la ve todo el archivo

function mostrarFruta() {
    let fruta = "mandarina" // local: vive solo adentro
    console.log("adentro:", fruta)
}

mostrarFruta()
console.log("afuera:", fruta) // manzana: la de adentro no existe aca


// ============================================================
// 5) PARAMETROS POR DEFECTO
// ============================================================

// Si no se pasa el argumento, el parametro queda undefined.

function saludarCon(nombre = "invitado") {
    console.log("Bienvenido, " + nombre)
}

saludarCon("Valentina") // Bienvenido, Valentina
saludarCon()            // Bienvenido, invitado


// ============================================================
// 6) ARROW FUNCTIONS
// ============================================================

// La forma tradicional
function doblarTradicional(numero) {
    return numero * 2
}

// La misma, guardada en una constante y con flecha
const doblarFlecha = (numero) => {
    return numero * 2
}

// Y con return implicito: sin llaves, devuelve sola
const doblarCorta = (numero) => numero * 2

console.log(doblarTradicional(5), doblarFlecha(5), doblarCorta(5)) // 10 10 10

// La trampa: si pones llaves, el return es OBLIGATORIO
const doblarRota = (numero) => { numero * 2 }
console.log("con llaves y sin return:", doblarRota(5)) // undefined


// ============================================================
// 7) CALLBACKS - pasar una funcion como dato
// ============================================================

// Una funcion puede recibir OTRA funcion como argumento.
// Se pasa SIN parentesis: con parentesis la estariamos ejecutando.

function procesar(numero, queHacer) {
    const resultado = queHacer(numero)
    console.log("resultado:", resultado)
}

procesar(21, doblarCorta) // 42
