/**
 * 08 — PARÁMETROS AVANZADOS: por defecto y operador rest
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Dos herramientas para que tu función no explote cuando el que la usa
 * no manda exactamente lo que esperabas.
 */

console.log("===== 1. PARÁMETRO POR DEFECTO (el plan B) =====");

// Sin plan B: si falta 'altura', multiplicamos por undefined → NaN
function areaSinDefault(base, altura) {
    return base * altura;
}
console.log("Sin default, faltando un dato:", areaSinDefault(5));   // NaN 💥

// Con plan B: "si no me mandás altura, asumo 10"
function area(base, altura = 10) {
    return base * altura;
}
console.log("area(5, 2) →", area(5, 2));   // 10  (usa el 2 que mandaron)
console.log("area(5)    →", area(5));      // 50  (usa el 10 por defecto)

/*
 * ⚠️ EL DEFAULT SOLO SE ACTIVA CON undefined, no con cualquier valor "vacío":
 */
console.log("\nCuidado con los valores 'falsos':");
console.log("area(5, 0)         →", area(5, 0));          // 0   ← el 0 SÍ se usa
console.log("area(5, undefined) →", area(5, undefined));  // 50  ← acá sí entra el default
console.log("area(5, null)      →", area(5, null));       // 0   ← null NO activa el default

/*
 * 📌 Regla: el default entra únicamente si el argumento es undefined
 *    (o sea: si no lo mandaste). null, 0 y "" son valores válidos y se usan.
 */

// Con arrow functions es igual:
const bienvenida = (usuario = "Invitado") => `Hola ${usuario}`;
console.log("\n" + bienvenida());          // Hola Invitado
console.log(bienvenida("Ana"));            // Hola Ana

/*
 * ⚠️ Los parámetros con default van SIEMPRE AL FINAL de la lista.
 *    function mal(a = 1, b) {...}  → si querés pasar b, igual tenés que
 *    mandar a. No tiene sentido; ponelos últimos.
 */

console.log("\n===== 2. OPERADOR REST (...) : la bolsa de las sobras =====");

// ¿Y si no sabés cuántos argumentos te van a mandar?
// Un carrito puede tener 1 producto o 100.
function verTicket(...precios) {
    // 'precios' ya NO es un número suelto: es un ARRAY con todo lo que llegó
    console.log("Llegaron estos precios:", precios);
    console.log("Cantidad de items:", precios.length);
}

verTicket(10, 50, 99, 120);   // [ 10, 50, 99, 120 ]
verTicket(25);                // [ 25 ]
verTicket();                  // []  ← array vacío, no undefined

// Y como es un array, se puede recorrer y sumar:
function sumarTicket(...precios) {
    let total = 0;
    for (const precio of precios) {
        total = total + precio;
    }
    return total;
}

console.log("\nTotal de 10+50+99+120 =", sumarTicket(10, 50, 99, 120));  // 279

// Se puede combinar con parámetros normales, pero el rest va SIEMPRE ÚLTIMO
function facturar(cliente, ...precios) {
    return `${cliente} compró ${precios.length} productos por $${sumarTicket(...precios)}`;
}

console.log(facturar("Ana", 100, 200, 50));

/*
 * 💡 Fijate el sumarTicket(...precios) de la última línea: ahí los tres
 *    puntitos hacen lo CONTRARIO (spread): desarman el array en argumentos
 *    sueltos. Mismo símbolo, dos usos:
 *      - en la DEFINICIÓN de la función → rest  (junta)
 *      - en el LLAMADO de la función    → spread (desparrama)
 */
