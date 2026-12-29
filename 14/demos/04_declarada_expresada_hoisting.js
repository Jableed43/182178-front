/**
 * 04 — DECLARADA vs EXPRESADA: el Hoisting
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Hoisting ("elevación") = antes de ejecutar, JavaScript hace una pasada
 * de lectura y sube las funciones DECLARADAS al techo del archivo.
 * Por eso podés llamarlas antes de escribirlas.
 */

console.log("===== 1. FUNCIÓN DECLARADA (tiene hoisting) =====");

// 👇 La llamamos ANTES de declararla... y funciona.
console.log(saludarUsuario("Ana"));

function saludarUsuario(nombre) {
    return `Hola, ${nombre}!`;
}

/*
 * ✅ Funcionó porque JS "subió" la declaración completa al techo.
 *    Es como si el archivo empezara con la función ya escrita.
 */

console.log("\n===== 2. FUNCIÓN EXPRESADA (NO tiene hoisting) =====");

// Una función guardada dentro de una variable.
// Fijate que es una función ANÓNIMA: no tiene nombre propio,
// el nombre lo aporta la variable.
const saludarExpresado = function (nombre) {
    return `Hola desde una expresión, ${nombre}!`;
};

console.log(saludarExpresado("Lucas"));   // ✅ Acá sí: ya está declarada

/*
 * 🎯 DEMO EN VIVO — descomentá el bloque de abajo y corré.
 *    Es el error que hay que ver una vez para no sufrirlo después.
 */
// console.log(saludarAntesDeTiempo("Sofía"));
// const saludarAntesDeTiempo = function (nombre) {
//     return `Hola, ${nombre}`;
// };

/*
 * 💥 ReferenceError: Cannot access 'saludarAntesDeTiempo' before initialization
 *
 * 📌 PRECISIÓN QUE VALE ORO (para responder si alguien pregunta):
 *    la variable const SÍ se "eleva", pero queda en un limbo llamado
 *    Temporal Dead Zone hasta la línea donde se le asigna el valor.
 *    Por eso el mensaje dice "cannot access before initialization"
 *    y NO "is not defined". Son dos errores distintos:
 *      - "is not defined"                  → esa variable no existe en ningún lado
 *      - "cannot access before init..."    → existe, pero todavía no le tocó nacer
 */

console.log("\n===== ¿CUÁL USAR? =====");
console.log("Declarada  → clásica, con hoisting, se lee fácil.");
console.log("Expresada  → sin hoisting: te OBLIGA a ordenar el código de arriba abajo.");
console.log("Arrow      → la moderna, la que vas a ver en React. Ver archivo 05.");

/*
 * 💡 CRITERIO PRÁCTICO PARA EL CURSO:
 *    "Sin hoisting" suena a limitación, pero es una VENTAJA:
 *    el código que se lee de arriba hacia abajo es más fácil de seguir.
 *    Por eso el estándar moderno prefiere expresadas y arrow.
 */
