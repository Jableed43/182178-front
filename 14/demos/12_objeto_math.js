/**
 * 12 — EL OBJETO Math
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Math es una caja de herramientas matemáticas que JavaScript ya trae.
 * No se instancia ni se importa: está siempre disponible.
 */

console.log("===== 1. LOS CUATRO REDONDEOS =====");
console.log("Math.round(4.5) →", Math.round(4.5));   // 5  al entero más cercano
console.log("Math.round(4.4) →", Math.round(4.4));   // 4
console.log("Math.floor(4.9) →", Math.floor(4.9));   // 4  fuerza hacia ABAJO
console.log("Math.ceil(4.1)  →", Math.ceil(4.1));    // 5  fuerza hacia ARRIBA
console.log("Math.trunc(4.9) →", Math.trunc(4.9));   // 4  mutila los decimales

/*
 * ⚠️ floor y trunc PARECEN lo mismo... hasta que llegan los negativos:
 */
console.log("\nCon números negativos:");
console.log("Math.floor(-4.5) →", Math.floor(-4.5));  // -5  ← hacia abajo = más negativo
console.log("Math.trunc(-4.5) →", Math.trunc(-4.5));  // -4  ← sólo borra decimales
console.log("Math.round(-4.5) →", Math.round(-4.5));  // -4  ← ⚠️ redondea hacia arriba

/*
 * 📌 Math.round(-4.5) da -4 y no -5 porque redondea hacia +Infinito
 *    en el empate. Es una pregunta clásica de examen.
 */

console.log("\n===== 2. CUÁNDO USAR CADA UNO (casos reales) =====");

// floor → paginación: 47 productos de a 10 por página → 4 páginas completas
console.log("Páginas completas de 47 items:", Math.floor(47 / 10));   // 4

// ceil → cuántas cajas necesito: 47 items de a 10 → 5 cajas (una a medio llenar)
console.log("Cajas necesarias para 47 items:", Math.ceil(47 / 10));   // 5

// round → promedios y porcentajes presentables
console.log("Promedio redondeado:", Math.round((7 + 8 + 10) / 3));    // 8

console.log("\n===== 3. NÚMERO ALEATORIO =====");

// Math.random() devuelve un decimal entre 0 (incluido) y 1 (excluido)
console.log("Math.random() crudo:", Math.random());

// 🔑 LA FÓRMULA (vale la pena que la copien tal cual):
const min = 1;
const max = 10;
const numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`Tu número de la suerte es: ${numeroAleatorio}`);

/*
 * Cómo se lee la fórmula, de adentro hacia afuera:
 *   1. Math.random()            → 0.0000... a 0.9999...
 *   2. * (max - min + 1)        → lo estira al rango que querés (acá: 0 a 9.99)
 *   3. Math.floor(...)          → lo corta a entero (0 a 9)
 *   4. + min                    → lo desplaza al inicio real (1 a 10)
 *
 * ⚠️ El "+1" es lo que hace que el máximo pueda salir. Si lo sacás,
 *    el 10 NUNCA aparece. Es el error clásico de esta fórmula.
 */

// Envuelta en una función reutilizable (que es de lo que va esta clase):
const numeroAlAzar = (min = 1, max = 100) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

console.log("\nCinco tiradas de dado:");
for (let i = 0; i < 5; i++) {
    console.log("  🎲", numeroAlAzar(1, 6));
}

console.log("\n===== 4. OTROS ÚTILES =====");
console.log("Math.max(3, 9, 1) →", Math.max(3, 9, 1));      // 9
console.log("Math.min(3, 9, 1) →", Math.min(3, 9, 1));      // 1
console.log("Math.abs(-7)      →", Math.abs(-7));           // 7  valor absoluto
console.log("Math.pow(2, 10)   →", Math.pow(2, 10));        // 1024
console.log("2 ** 10           →", 2 ** 10);                // 1024 (forma moderna)
console.log("Math.sqrt(144)    →", Math.sqrt(144));         // 12

// Con un array hay que "desparramarlo" con spread:
const precios = [1500, 890, 2300, 450];
console.log("\nEl más caro:", Math.max(...precios));        // 2300
console.log("El más barato:", Math.min(...precios));        // 450
