// Ejercicio de clase — Tu primer programa en JavaScript
// Abrí index.html con Live Server y mirá la consola (F12).

// 1. Una constante: el nombre no va a cambiar en todo el programa.
const nombre = "Ana";

// 2. Una variable con let: la edad sí podría cambiar.
let edad = 30;

// 3. Esta línea era para ver el error y después borrarla:
//    nombre = "Otro";
//    TypeError: Assignment to constant variable.
//    const no deja reasignar la etiqueta. Si tiene que cambiar, era let.

// 4. Template literal: backticks, y la cuenta adentro del ${ }.
console.log(`Mi nombre es ${nombre} y el próximo año tendré ${edad + 1} años`);
