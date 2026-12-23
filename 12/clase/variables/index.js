// declaracion
var numero
console.log(numero)
// asignacion
numero = 30
console.log(numero)
// redeclaracion
var numero = 50
console.log(numero)

// let
let texto
texto = "buen dia"
// reasignacion
texto = "buenas noches"
// redeclaracion
// let texto

const nombre = "Pedro"
// nombre = "javier"
// const nombre

// SCOPE
// scope global
// let fruta = "manzana"
// console.log(fruta)

// scope local
function ejemplo() {
    let fruta = "mandarina"
    console.log(fruta)
}

// function ejemplo() {
//     console.log("dentro de la funcion ejemplo", fruta)
// }

ejemplo()
console.log(fruta)