// Tipos de datos primitivos

//string
// comilla doble, simple y backtick (alt + 96)
"hola", 'hola', `hola`

// number (operables)
10, 0.05

// boolean - booleanos
true, false

// undefined -> sin valor asignado
undefined

// null -> nulo / ausencia intencional de valor
null


// Tipado dinamico - duck typing
// a medida que le cambias el valor por otro tipo su tipado cambia
let fruta = 20
fruta = "mango"
// console.log(fruta + 10)

let booleano = null

console.log(typeof booleano)
// typeof se usa para validaciones
