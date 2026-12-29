/**
 * 07 — SCOPE: ¿dónde vive mi variable?
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Scope = la frontera de vida de una variable. Tres niveles:
 *   GLOBAL  → fuera de cualquier función o bloque {}
 *   LOCAL   → dentro de una función
 *   BLOQUE  → dentro de un bloque {} (if, for, etc)
 */

console.log("\n===== 1. GLOBAL SCOPE =====");
// Variables declaradas fuera de cualquier función o bloque {}.
// Accesibles desde cualquier punto del programa.

var globalVar = "Soy global (var)";
let globalLet = "Soy global (let)";
const globalConst = "Soy global (const)";

function probarGlobal() {
  console.log(globalVar);   // Imprime: Soy global (var)
  console.log(globalLet);   // Imprime: Soy global (let)
  console.log(globalConst); // Imprime: Soy global (const)
}

probarGlobal();


console.log("\n===== 2. LOCAL SCOPE (Function Scope) =====");
// Variables declaradas dentro de una función.
// Solo se pueden usar dentro de ella; fuera tiran error de referencia.

function miFuncion() {
  var funcionVar = "Solo existo dentro de la función (var)";
  let funcionLet = "Solo existo dentro de la función (let)";
  const funcionConst = "Solo existo dentro de la función (const)";

  console.log(funcionVar); // Accesible acá
  console.log(funcionLet); // Accesible acá
  console.log(funcionConst); // Accesible acá
}

miFuncion();

// 🎯 DEMO EN VIVO — descomentá para ver los errores:
// console.log(funcionVar);   // ReferenceError: funcionVar is not defined
// console.log(funcionLet);   // ReferenceError: funcionLet is not defined
// console.log(funcionConst); // ReferenceError: funcionConst is not defined


console.log("\n===== 3. BLOCK SCOPE =====");
// Variables declaradas dentro de un bloque de código {}
// - let y const respetan el bloque.
// - var no respeta el bloque (se escapa al scope de la función o global).

if (true) {
  var varEnBloque = "Puedo salir del bloque";
  let letEnBloque = "Atrapado en el bloque";
  const constEnBloque = "Atrapado en el bloque";
}

console.log(varEnBloque);   // Imprime: Puedo salir del bloque

// 🎯 DEMO EN VIVO — descomentá para ver los errores:
// console.log(letEnBloque);   // ReferenceError: letEnBloque is not defined
// console.log(constEnBloque); // ReferenceError: constEnBloque is not defined
