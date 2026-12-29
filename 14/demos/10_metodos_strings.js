/**
 * 10 — MÉTODOS DE STRINGS: la cinta de texto
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Analogía: un string es una tira de papel con letras impresas.
 *
 * ⚠️ LOS STRINGS SON INMUTABLES: ningún método cambia el original.
 *    TODOS devuelven un string NUEVO. Si no lo guardás, se pierde.
 */

const frase = "Aprender JavaScript es genial";

console.log("===== 1. BÚSQUEDA: .includes() =====");
// Es un "buscador". Te responde con un simple SÍ (true) o NO (false) si el texto contiene esa palabra.
console.log(frase.includes("JavaScript"));   // true
console.log(frase.includes("Python"));       // false
console.log(frase.includes("javascript"));   // false ← ⚠️ distingue mayúsculas

// Por eso para buscar de verdad, primero se normaliza:
console.log(frase.toLowerCase().includes("javascript"));   // true ✅

console.log("\n===== 2. LIMPIEZA: .trim() =====");
// Es la "escoba". Barre y limpia los espacios vacíos que sobran al principio o al final de un texto.
const emailSucio = "   usuario@correo.com \n";
console.log(`Sucio:  "${emailSucio}"`);
console.log(`Limpio: "${emailSucio.trim()}"`);

// El caso de uso real: validar formularios.
// Un campo con solo espacios PARECE lleno pero está vacío.
const nombreUsuario = "     ";
console.log("\n¿'     ' está vacío?", nombreUsuario === "");            // false 💥
console.log("¿'     '.trim() está vacío?", nombreUsuario.trim() === ""); // true ✅

/*
 * 📌 REGLA DE ORO DE FORMULARIOS: SIEMPRE .trim() antes de validar.
 *    Si no, un usuario que apretó la barra espaciadora pasa el control.
 */

console.log("\n===== 3. MODIFICACIÓN: .toUpperCase() / .toLowerCase() =====");
// Son los "gritones / susurradores". Convierten todo tu texto a MAYÚSCULAS o a minúsculas.
console.log("hola".toUpperCase());   // HOLA
console.log("HOLA".toLowerCase());   // hola

// 🎯 LA DEMOSTRACIÓN DE INMUTABILIDAD (hacerla en vivo):
let saludo = "hola";
saludo.toUpperCase();                        // ← se calcula y se TIRA a la basura
console.log("\nDespués de saludo.toUpperCase():", saludo);   // "hola" 💥 no cambió

saludo = saludo.toUpperCase();               // ← hay que GUARDAR el resultado
console.log("Después de guardarlo:", saludo);                // "HOLA" ✅

console.log("\n===== 4. EXTRACCIÓN: .slice(inicio, fin) =====");
// Es la "tijera". Corta un pedazo específico de tu texto desde una posición hasta otra.
console.log(frase.slice(9, 19));   // "JavaScript"

/*
 * Cómo se cuenta: las posiciones arrancan en 0.
 *   A(0) p(1) r(2) e(3) n(4) d(5) e(6) r(7) espacio(8) J(9) ...
 * El primer número SÍ entra, el segundo NO ("hasta ahí, sin incluirlo").
 */
console.log(frase.slice(0, 8));    // "Aprender"
console.log(frase.slice(9));       // "JavaScript es genial"  ← sin fin: hasta el final
console.log(frase.slice(-6));      // "genial"  ← negativo: cuenta desde atrás

console.log("\n===== 5. DIVISIÓN: .split(separador) =====");
// Es el "hacha". Rompe tu texto cada vez que encuentra el separador (ej. una coma) y lo convierte en un Array.
const frutasTexto = "uva,manzana,pera";
const arrayFrutas = frutasTexto.split(",");
console.log(arrayFrutas);              // [ 'uva', 'manzana', 'pera' ]
console.log(arrayFrutas.length);       // 3  ← ya es un array de verdad

// Separar por espacios: contar palabras
console.log(frase.split(" "));         // [ 'Aprender', 'JavaScript', 'es', 'genial' ]
console.log("Palabras:", frase.split(" ").length);   // 4

// Separar letra por letra: split("")
console.log("hola".split(""));         // [ 'h', 'o', 'l', 'a' ]

console.log("\n===== 6. REEMPLAZO: .replace() y .replaceAll() =====");
// Es el "corrector". Busca una palabra y la reemplaza por otra.
// .replace() solo cambia la PRIMERA vez que encuentra la palabra.
const fraseRepetida = "El perro juega con otro perro";
console.log(fraseRepetida.replace("perro", "gato")); 
// "El gato juega con otro perro" (el segundo perro quedó intacto)

// .replaceAll() cambia TODAS las veces que aparece.
console.log(fraseRepetida.replaceAll("perro", "gato")); 
// "El gato juega con otro gato"

console.log("\n===== 7. BONUS: .length =====");
// .length te dice cuántos caracteres tiene en total tu string (no es un método, es una propiedad).
console.log("Largo de la frase:", frase.length);            // 29
console.log("Validar contraseña:", "abc".length >= 8);      // false

console.log("\n===== 8. LOS MÉTODOS SE ENCADENAN =====");
const entradaDelUsuario = "   Ana MARÍA  ";
const limpio = entradaDelUsuario.trim().toLowerCase();
console.log(`"${entradaDelUsuario}" → "${limpio}"`);

/*
 * 💡 Se lee de izquierda a derecha: primero trim, al resultado
 *    se le aplica toLowerCase. Cada método devuelve un string nuevo
 *    sobre el que se puede aplicar el siguiente.
 */
