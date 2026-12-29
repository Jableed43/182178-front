// FUNCIONES
// Una funcion es un bloque de codigo con nombre, que se escribe UNA vez
// y se puede ejecutar todas las que haga falta.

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

// El parametro es el nombre que usa la funcion adentro: es una variable vacia.
// El argumento es el valor concreto que le pasamos al llamarla.

// TODO (Live Coding): escribir saludarA(nombre) y llamarla con dos nombres distintos


// ============================================================
// 3) RETURN - la funcion devuelve un valor
// ============================================================

// console.log MUESTRA. return DEVUELVE, para poder usarlo despues.

function sumarMal(a, b) {
    console.log(a + b) // muestra, pero no devuelve nada
}

const resultadoMal = sumarMal(2, 3)
console.log("sin return:", resultadoMal) // undefined

// TODO (Live Coding): escribir sumar(a, b) con return, guardar el resultado y usarlo en una cuenta


// Ojo: despues de un return no se ejecuta nada mas. Es el freno de mano.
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
// 5) PARAMETROS POR DEFECTO - el plan B
// ============================================================

// Si no se pasa el argumento, el parametro queda undefined.
// Se le puede dar un valor por defecto con un =.
// TODO (Live Coding): escribir saludarCon(nombre = "invitado") y llamarla sin argumentos


// ============================================================
// 6) ARROW FUNCTIONS - la misma funcion, mas corta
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

// La trampa: si ponés llaves, el return es OBLIGATORIO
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

// TODO (Live Coding): llamar a procesar pasandole doblarCorta como callback

