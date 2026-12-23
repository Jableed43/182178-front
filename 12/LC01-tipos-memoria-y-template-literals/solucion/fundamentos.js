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
let a = 10;
let b = a;
b = 99;
console.log(a, b); // 10 99

// Por REFERENCIA (objetos y arrays): las dos variables apuntan al mismo lugar
const usuario = { nombre: "Ana" };
const copia = usuario;
copia.nombre = "Luis";
console.log(usuario.nombre); // Luis: ¡cambió el original!

// const no impide cambiar el CONTENIDO de un objeto o array, solo reasignar la variable
const frutas = ["manzana"];
frutas.push("pera");
console.log(frutas); // [ 'manzana', 'pera' ]

// Template literals: backticks y ${ } en lugar de concatenar con +
const nombre = "Ana";
const edad = 30;
console.log(`Mi nombre es ${nombre} y el próximo año tendré ${edad + 1} años`);
