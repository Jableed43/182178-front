/**
 * 01 — ¿POR QUÉ FUNCIONES? El principio DRY
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Antes de mostrar sintaxis, hay que mostrar EL DOLOR.
 * Este archivo tiene el mismo problema resuelto de dos formas.
 */

console.log("===== SIN FUNCIONES (el desastre) =====");

// Validamos la edad de 3 usuarios... copiando y pegando el mismo if
const edadAna = 22;
if (edadAna >= 18) {
    console.log("Ana: Acceso Concedido");
} else {
    console.log("Ana: Acceso Denegado");
}

const edadLucas = 15;
if (edadLucas >= 18) {
    console.log("Lucas: Acceso Concedido");
} else {
    console.log("Lucas: Acceso Denegado");
}

const edadSofia = 30;
if (edadSofia >= 18) {
    console.log("Sofía: Acceso Concedido");
} else {
    console.log("Sofía: Acceso Denegado");
}

/*
 * 🔴 PREGUNTA PARA EL CURSO:
 *    Si mañana la edad mínima pasa a 21... ¿cuántos lugares hay que tocar?
 *    Respuesta: TRES. Y con 50 usuarios, cincuenta.
 *    ¿Y si te olvidás de uno? Bug silencioso: el sistema deja pasar a un menor.
 */

console.log("\n===== CON FUNCIÓN (DRY) =====");

// DRY = Don't Repeat Yourself. La regla la escribimos UNA sola vez.
function validarEdad(nombre, edad) {
    if (edad >= 18) {
        return `${nombre}: Acceso Concedido`;
    } else {
        return `${nombre}: Acceso Denegado`;
    }
}

console.log(validarEdad("Ana", 22));
console.log(validarEdad("Lucas", 15));
console.log(validarEdad("Sofía", 30));

/*
 * ✅ Ahora la edad mínima está en UN SOLO LUGAR.
 *    Cambiás el 18 por 21 en la línea del if y cambia para todos.
 *    A eso se le llama "única fuente de la verdad".
 *
 * 💡 REGLA PRÁCTICA: si escribís el mismo bloque más de dos veces,
 *    ese bloque quiere ser una función.
 */
