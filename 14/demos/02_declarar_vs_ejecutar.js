/**
 * 02 — IMPLEMENTAR vs EJECUTAR: el plano y la casa
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * El error más común de quien arranca: creer que con ESCRIBIR la función
 * ya pasa algo. No pasa nada. Escribir la función es dibujar el plano;
 * no podés vivir adentro de un plano.
 */

console.log("--- Empieza el programa ---");

// 1️⃣ IMPLEMENTACIÓN (el plano)
// El programa lee esto, lo guarda en memoria... y sigue de largo.
// NO imprime nada todavía.
function cocinarPizza() {
    console.log("🍕 Cocinando pizza...");
}

console.log("--- Ya declaré cocinarPizza y NO pasó nada ---");

// 2️⃣ EJECUCIÓN / INVOCACIÓN / LLAMADO (construir y habitar la casa)
// Los PARÉNTESIS () son el botón de encendido.
cocinarPizza();

console.log("--- Ahora sí se cocinó ---");

/*
 * 🎯 DEMO EN VIVO — el error del paréntesis olvidado.
 *    Descomentá la línea de abajo y corré de nuevo.
 */
// console.log(cocinarPizza);

/*
 * Sin () NO se ejecuta: JavaScript te muestra la función misma
 * (imprime "[Function: cocinarPizza]"), como si te mostrara el plano
 * en vez de construir la casa. NO da error, y por eso es tan traicionero:
 * el programa sigue andando y vos no entendés por qué "no hace nada".
 *
 * 📌 Los tres nombres de lo mismo: LLAMAR = EJECUTAR = INVOCAR.
 *    Los vas a escuchar mezclados toda la cursada.
 */
