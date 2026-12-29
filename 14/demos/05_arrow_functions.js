/**
 * 05 — ARROW FUNCTIONS: la evolución de la sintaxis
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * Estándar desde ES6 (2015). En React vas a ver esto el 99% del tiempo.
 * NO es una función distinta: es la MISMA idea escrita más corta.
 *
 * Mapeo:   const nombre = (parametros) => { código }
 *                          ↑ los huecos    ↑ el cuerpo
 */

console.log("===== LA MISMA FUNCIÓN, 4 NIVELES DE COMPRESIÓN =====");

// Nivel 0 — Declarada clásica (el punto de partida)
function duplicarV0(numero) {
    return numero * 2;
}

// Nivel 1 — Expresada: la guardamos en una variable
const duplicarV1 = function (numero) {
    return numero * 2;
};

// Nivel 2 — Arrow: sacamos la palabra "function" y ponemos la flecha =>
const duplicarV2 = (numero) => {
    return numero * 2;
};

// Nivel 3 — Arrow con RETORNO IMPLÍCITO: si el cuerpo es una sola
// expresión, se van las llaves {} Y la palabra return.
const duplicarV3 = (numero) => numero * 2;

// Nivel 4 — Un solo parámetro: hasta los paréntesis son opcionales.
const duplicarV4 = numero => numero * 2;

console.log(duplicarV0(5), duplicarV1(5), duplicarV2(5), duplicarV3(5), duplicarV4(5));
// 10 10 10 10 10  ← las cinco hacen exactamente lo mismo

/*
 * ⚠️ EL ERROR CLÁSICO: mezclar los dos modos.
 *    const mal = (n) => { n * 2 };        ← llaves SIN return → devuelve undefined
 *    const bien = (n) => n * 2;           ← sin llaves, return implícito
 *    const bien2 = (n) => { return n*2 }; ← con llaves Y return explícito
 *
 *    Regla: llaves {} y return van SIEMPRE juntos. O los dos, o ninguno.
 */
const duplicarMal = (n) => { n * 2 };
console.log("\nCon llaves pero sin return:", duplicarMal(5));   // undefined 💥

console.log("\n===== CUÁNDO NECESITÁS LLAVES =====");

// Si hay lógica de varias líneas (un if, varias operaciones), van llaves + return.
const validarEdad = (edad) => {
    if (edad >= 18) {
        return "Acceso Concedido";
    } else {
        return "Acceso Denegado";
    }
};

console.log(validarEdad(22));   // Acceso Concedido
console.log(validarEdad(15));   // Acceso Denegado

console.log("\n===== CASOS DE PARÁMETROS =====");

// Sin parámetros: los paréntesis vacíos son OBLIGATORIOS
const saludar = () => "¡Hola!";
console.log(saludar());

// Dos o más parámetros: paréntesis OBLIGATORIOS
const sumar = (a, b) => a + b;
console.log(sumar(3, 4));

// Un solo parámetro: paréntesis OPCIONALES (pero recomendable ponerlos igual)
const alCuadrado = n => n * n;
console.log(alCuadrado(6));

/*
 * ⚠️ LAS ARROW NO TIENEN HOISTING (igual que las expresadas).
 *    Hay que declararlas antes de usarlas. Ver archivo 04.
 */
