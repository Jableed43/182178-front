
// declaracion, implementacion
function saludar() {
    console.log("Hola comision")
}
// llamado, ejecucion, invocacion
saludar()

// Parametros y argumentos
// parametro es un dato de entrada con el que opera la funcion
function saludarA(nombre) {
    console.log("hola " + nombre)
}

// validaciones -> validacion por tipo y validacion por existencia
function saludarValidado(nombre) {
    // validacion por tipo + por existencia
    if(typeof nombre !== "string" || !nombre){
        console.log("¡¡Debes ingresar un string!!")
    } else {
        console.log("hola " + nombre)
    }
}

// el argumento es el valor que se le da al parametro
saludarA("Francisco")
saludarA("Sandra")
// saludarValidado(false)
saludarValidado()

// return tiene tres utilidades
// 1- Devuelve el valor, da salida al resultado de la funcion
// 2- Finaliza la ejecucion de una funcion
// 3- Poder utilizar el valor del retorno en otro lugar
const saludarExpresado = function (nombre) {
 return `Hola desde una expresión, ${nombre}!`;
};
console.log(saludarExpresado("Lucas"));

function suma(a, b) {
    return a + b
}
let resultado = suma(2, 2)
console.log(resultado * 2)

function duplicarV1(numero) {
    return numero * 2
}

// funcion flecha con return explicito
const duplicarV2 = (numero) => {
    return numero * 2
}
// No tiene llave, ni return
// puede no tener parentesis si tiene un solo parametro
// si tiene mas de un parametro el parentesis es obligatorio
const duplicarV3 = numero => numero * 2

// scope
let nombreTienda = "SuperMercado JS"; // global

function calcularDescuento() {
 let descuentoSecreto = 50; // local
 console.log(`Bienvenidos a ${nombreTienda}: ${descuentoSecreto}`);
}

calcularDescuento();
//console.log(descuentoSecreto); // ReferenceError: ya murió

// parametros por defecto
function area(base, altura = 4) {
    return base * altura
}

// const result = area(10, 4)
// si no tenes un parametro te retorna not a number
const result_2 = area(10, 8)
console.log(result_2)

// rest
function sumarTicket_forOf(...precios) {
    let total = 0
    for(const precio of precios){
        total += precio
    }
    return total
}

function sumarTicket_for(...precios) {
    let total = 0
    for (let index = 0; index < precios.length; index++) {
        total += precios[index]
    }
    return total
}

function sumarTicket_while(...precios) {
    let total = 0;
    let i = 0;
    while (i < precios.length) {
        total += precios[i]
        i++
    }
    return total
}

console.log("sumarTicket_forOf",sumarTicket_forOf(2,10,22,34,55,5,71))
console.log("sumarTicket_for",sumarTicket_for(2,10,22,34,55,5,71))
console.log("sumarTicket_while",sumarTicket_while(2,10,22,34,55,5,71))


// callback
function saludar(nombre) {
    return "hola " + nombre
}

function usarCallback(dato, callback) {
    console.log("Procesando...")
    
      if (Array.isArray(dato)) {
        return callback(...dato);
    }
    return callback(dato)
}

console.log(usarCallback("javier", saludar))
console.log(usarCallback([2,3,4,5,6,7,8,9,1,0], sumarTicket_forOf))