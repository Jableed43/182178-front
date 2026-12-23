// Live Coding — Tipos, memoria y template literals
// Ejecutar: node fundamentos.js

// typeof: le pregunta a JS qué tipo de dato hay en la caja
let misterio = 50;
console.log(typeof misterio); // number
misterio = "ahora soy texto"; // el tipado es dinámico: la caja cambia de forma
console.log(typeof misterio); // string

// NaN, undefined y null: tres formas de "no hay dato"
console.log("manzana" / 2); // NaN: la cuenta fracasó
let sinValor;
console.log(sinValor); // undefined: nadie guardó nada
let vacio = null;
console.log(vacio); // null: vaciada a propósito

// Por VALOR (primitivos): cada variable tiene su copia independiente
// TODO (Live Coding): Copiá un número a otra variable, cambiá la copia y mostrá las dos

// Por REFERENCIA (objetos y arrays): las dos variables apuntan al mismo lugar
// TODO (Live Coding): Copiá un objeto a otra variable, cambiá una propiedad de la copia y mostrá el original

// const no impide cambiar el CONTENIDO de un objeto o array, solo reasignar la variable
const frutas = ["manzana"];
frutas.push("pera");
console.log(frutas); // [ 'manzana', 'pera' ]

// Template literals: backticks y ${ } en lugar de concatenar con +
const nombre = "Ana";
const edad = 30;
// TODO (Live Coding): Imprimí "Mi nombre es ... y el próximo año tendré ... años" con un template literal y una suma dentro de ${ }
