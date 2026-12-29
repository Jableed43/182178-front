/**
 * 06 — EL RETURN: el paquete de regalo y el freno de mano
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Dos ideas, las dos críticas:
 *   1) return SACA el dato al exterior para que puedas guardarlo/usarlo.
 *   2) return MATA la función en el acto. Nada debajo se ejecuta.
 */

console.log("===== 1. return vs console.log =====");

// ❌ Esta función MUESTRA pero no DEVUELVE nada.
function sumarMostrando(a, b) {
    console.log(a + b);      // imprime en pantalla... y ya está
}

// ✅ Esta función DEVUELVE el dato para que hagas lo que quieras con él.
function sumarDevolviendo(a, b) {
    return a + b;
}

const resultadoMalo = sumarMostrando(5, 5);   // imprime 10
const resultadoBueno = sumarDevolviendo(5, 5); // no imprime nada

console.log("Guardado de la que sólo muestra:", resultadoMalo);  // undefined 💥
console.log("Guardado de la que retorna:     ", resultadoBueno); // 10 ✅

// Y por eso el dato que retorna se puede seguir operando:
console.log("Se puede seguir usando:", sumarDevolviendo(5, 5) * 3);   // 30

/*
 * 🧠 LA ANALOGÍA: la máquina de café procesó el agua, pero si no te
 *    entrega la taza (return), el café se queda adentro. Lo viste hacer
 *    ruido (console.log) pero no te llevás nada.
 *
 * 📌 REGLA: console.log es para VOS (mirar qué pasa).
 *           return es para EL PROGRAMA (seguir trabajando con el dato).
 */

console.log("\n===== 2. El freno de mano mortal =====");

function calcularConCodigoMuerto(precio) {
    return precio * 1.21;
    // 👇 Todo esto es CÓDIGO MUERTO. Jamás se ejecuta.
    console.log("Esto NUNCA se imprime");
    return 999;
}

console.log(calcularConCodigoMuerto(100));   // 121

/*
 * ✅ Si borrás las dos líneas de abajo del return, el resultado es IDÉNTICO.
 *    Ese es el punto: ese código no existe para el programa.
 *    Los editores modernos lo marcan en gris ("unreachable code").
 */

console.log("\n===== 3. Return sin valor / función sin return =====");

function sinReturn(nombre) {
    const saludo = `Hola ${nombre}`;
    // no hay return
}

console.log(sinReturn("Ana"));   // undefined

/*
 * 📌 TODA función en JavaScript devuelve algo. Si no ponés return,
 *    devuelve undefined automáticamente. Por eso ver "undefined" en
 *    consola casi siempre significa: "me olvidé el return".
 */

console.log("\n===== 4. Return como salida temprana (early return) =====");

// Uso legítimo y muy común: cortar la función apenas sabés la respuesta.
const obtenerDescuento = (esSocio, monto) => {
    if (!esSocio) {
        return 0;              // ← salgo ya, no tiene sentido seguir
    }
    if (monto < 1000) {
        return 0;
    }
    return monto * 0.15;
};

console.log("No socio:        ", obtenerDescuento(false, 5000));  // 0
console.log("Socio, compra chica:", obtenerDescuento(true, 500)); // 0
console.log("Socio, compra grande:", obtenerDescuento(true, 5000)); // 750
