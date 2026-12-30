let contador = 0
let frenar = false
let continuar = true

// while (continuar) {
//     contador++
//     console.log(contador)
//     if(contador > 10){
//         continuar = false
//     }
// }

// while (true) {
//     contador++
//     console.log(contador)
//     if(contador === 10){
//         break
//     }
// }

// comentar ctrl + k , ctrl + c
// descomentar ctrl + k , ctrl + u
// atajo unico shift + alt + a
/* palabra */

// do while
let numero = 100
// do{
//     console.log("Al menos se ejecuta una vez")
// } while (numero < 10)


const nombres = ["Sofia", "Mateo", "Valentina", "Lucas"]

// for of - es similar al for clasico pero no te importa el indice
// lo que importa en el for of es el valor directo de cada elemento de un array
// para cada uno del conjunto haré lo siguiente...
for (const nombre of nombres) {
    console.log("for of", nombre)
}
