/**
 * 03 — PARÁMETROS vs ARGUMENTOS: la trampa de los novatos
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Son la misma "cosa" en dos momentos distintos. Confundirlos en una
 * entrevista técnica queda mal, y acá cuesta 30 segundos aprenderlo.
 *
 *   PARÁMETRO  → el hueco vacío. Existe cuando DEFINÍS la función.
 *   ARGUMENTO  → el dato real. Existe cuando la EJECUTÁS.
 */

// numeroA y numeroB son PARÁMETROS (huecos, moldes vacíos).
// Todavía no valen nada: son etiquetas esperando un dato.
function sumar(numeroA, numeroB) {
    return numeroA + numeroB;
}

// El 10 y el 5 son ARGUMENTOS (datos reales que entran en los huecos).
console.log(sumar(10, 5));   // 15

// La misma función, otros argumentos. Los huecos son los mismos.
console.log(sumar(100, 3));  // 103

/*
 * 🧠 REGLA MNEMOTÉCNICA:
 *    Parámetro = Plano  (los dos con P: definición)
 *    Argumento = Acción (los dos con A: ejecución)
 */

console.log("\n--- ¿Qué pasa si mando de MENOS? ---");
// Falta el segundo argumento: numeroB queda en undefined.
console.log(sumar(10));      // NaN  ← 10 + undefined = NaN

/*
 * ⚠️ NaN = "Not a Number". Es el resultado típico de operar con undefined.
 *    Cuando veas NaN en pantalla, la primera sospecha es SIEMPRE:
 *    "me faltó mandar un argumento".
 *    La solución es el parámetro por defecto → ver archivo 08.
 */

console.log("\n--- ¿Y si mando de MÁS? ---");
// JavaScript NO se queja: ignora los sobrantes.
console.log(sumar(10, 5, 999, 1000));   // 15

/*
 * ⚠️ Esto sorprende a quien viene de otros lenguajes: JS no valida
 *    la cantidad de argumentos. Ni error, ni warning. Silencio.
 *    Si querés capturar los sobrantes, existe el operador rest → archivo 08.
 */
