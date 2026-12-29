/**
 * 11 — MÉTODOS DE NUMBERS: la calculadora de oficina
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * El problema real que resuelven: TODO lo que el usuario escribe en
 * un formulario llega como TEXTO, aunque haya tecleado números.
 * Hay que convertirlo antes de hacer cuentas.
 */

console.log("===== 0. EL PROBLEMA =====");
const precioDelFormulario = "100";   // ← así llega SIEMPRE desde un input
console.log("Sumar sin convertir:", precioDelFormulario + 50);   // "10050" 💥

/*
 * 💥 Con strings, el + CONCATENA en vez de sumar. Este es uno de los
 *    bugs más comunes del curso entero. Por eso hay que convertir.
 */
console.log("Sumar convirtiendo:", Number(precioDelFormulario) + 50);   // 150 ✅

console.log("\n===== 1. parseInt() — enteros, ignora el texto del final =====");
console.log(parseInt("42px"));      // 42   ← lee de izq. a der. y frena en la 'p'
console.log(parseInt("3.14"));      // 3    ← corta los decimales
console.log(parseInt("100"));       // 100
console.log(parseInt("px42"));      // NaN  ← ⚠️ si arranca con letra, no lee nada

console.log("\n===== 2. parseFloat() — mantiene los decimales =====");
console.log(parseFloat("12.50€"));  // 12.5
console.log(parseFloat("3.14"));    // 3.14
console.log(parseFloat("19.99 USD"));// 19.99

console.log("\n===== 3. Number() — conversión pura y estricta =====");
console.log(Number("100"));         // 100
console.log(Number("3.14"));        // 3.14
console.log(Number("100px"));       // NaN  ← ⚠️ no perdona NADA
console.log(Number(""));            // 0    ← ⚠️ string vacío da CERO, no NaN
console.log(Number("  50  "));      // 50   ← los espacios sí los tolera

/*
 * 📌 ¿CUÁL USAR?
 *    Number()    → cuando el dato DEBE ser un número limpio y querés
 *                  que falle si viene basura. Ideal para validar.
 *    parseInt()  → cuando venís de CSS o de texto con unidades: "42px".
 *    parseFloat()→ lo mismo pero con decimales: precios, medidas.
 */

console.log("\n===== 4. .toFixed(decimales) — formateo =====");
const precioOriginal = 19.9876;
console.log(precioOriginal.toFixed(2));   // "19.99"
console.log(precioOriginal.toFixed(0));   // "20"

/*
 * ⚠️⚠️ LA TRAMPA MÁS IMPORTANTE DEL TEMA: toFixed DEVUELVE UN STRING.
 */
console.log("\nTipo de dato:", typeof precioOriginal.toFixed(2));   // string 💥
console.log("Sumarle 5:", precioOriginal.toFixed(2) + 5);           // "19.995" 💥

// ✅ Dos soluciones según lo que quieras:
console.log("Para MOSTRAR (string está bien):", `$${precioOriginal.toFixed(2)}`);
console.log("Para SEGUIR CALCULANDO:", Number(precioOriginal.toFixed(2)) + 5);  // 24.99

/*
 * 📌 REGLA: .toFixed() se usa AL FINAL, sólo para mostrar en pantalla.
 *    Nunca en el medio de una cadena de cálculos.
 */

console.log("\n===== 5. Por qué existe toFixed: los decimales mienten =====");
console.log("0.1 + 0.2 =", 0.1 + 0.2);          // 0.30000000000000004 😱
console.log("¿Es igual a 0.3?", 0.1 + 0.2 === 0.3);   // false 😱
console.log("Con toFixed(2):", (0.1 + 0.2).toFixed(2));  // "0.30" ✅

/*
 * 🧠 NO ES UN BUG DE JAVASCRIPT: pasa en Python, Java, C# y Excel.
 *    Las computadoras guardan los decimales en binario y algunos
 *    números (como 0.1) no tienen representación exacta.
 *    Por eso el dinero se muestra SIEMPRE con .toFixed(2).
 */

console.log("\n===== 6. Number.isNaN() — ¿la operación falló? =====");
console.log(Number.isNaN(0 / 0));        // true  ← 0/0 no existe: es NaN
console.log(Number.isNaN(Number("abc")));// true  ← la conversión falló
console.log(Number.isNaN("hola"));       // false ← es un texto común, NO un NaN
console.log(Number.isNaN(100));          // false

/*
 * ⚠️ EL DATO MÁS RARO DE JAVASCRIPT: NaN no es igual a sí mismo.
 */
console.log("\nNaN === NaN →", NaN === NaN);   // false 😱

/*
 * Por eso NO se puede validar con ===  y existe Number.isNaN().
 * Uso típico en un formulario:
 */
const validarPrecio = (entrada) => {
    const numero = Number(entrada);
    if (Number.isNaN(numero)) {
        return "❌ Eso no es un número válido";
    }
    return `✅ Precio recibido: $${numero.toFixed(2)}`;
};

console.log("\n" + validarPrecio("199.5"));
console.log(validarPrecio("cien pesos"));
