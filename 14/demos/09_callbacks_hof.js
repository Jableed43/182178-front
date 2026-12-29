/**
 * 09 — CALLBACKS y FUNCIONES DE ORDEN SUPERIOR (HOF)
 *
 * Correr:  abri index.html con Live Server (F12 -> Console)
 *
 * En JS las funciones son "ciudadanos de primera clase": se pueden
 * guardar en variables y PASAR COMO ARGUMENTO a otra función,
 * igual que un número o un string.
 *
 *   CALLBACK → la función que se pasa como ingrediente
 *   HOF      → la función grande que la recibe (Higher-Order Function)
 */

console.log("===== 1. Una función es un dato como cualquier otro =====");

const saludarAmigo = (nombre) => `¡Qué tal, ${nombre}!`;

console.log(typeof 42);            // number
console.log(typeof "hola");        // string
console.log(typeof saludarAmigo);  // function  ← es un tipo de dato más

console.log("\n===== 2. El callback en acción =====");

// HOF: recibe una función como parámetro
function procesarUsuario(nombreUsuario, funcionIntrusa) {
    console.log("Procesando en base de datos...");
    // Al terminar, ejecuta la función que le pasaron
    console.log(funcionIntrusa(nombreUsuario));
}

// 🔑 SE PASA SIN PARÉNTESIS: le entregamos la función, no su resultado.
procesarUsuario("Lucas", saludarAmigo);

/*
 * ⚠️ EL ERROR MÁS COMÚN DE TODO ESTE TEMA:
 *    procesarUsuario("Lucas", saludarAmigo());   ← ❌ con paréntesis
 *
 *    Con () la ejecutás AHORA y le pasás el RESULTADO (un string),
 *    no la función. Después, adentro, JS intenta ejecutar un string
 *    y muere con "funcionIntrusa is not a function".
 *
 *    CON paréntesis  = "acá tenés el café ya servido"
 *    SIN paréntesis  = "acá tenés la cafetera, servite cuando quieras"
 */

console.log("\n===== 3. Callback anónimo (escrito en el momento) =====");

// No hace falta que el callback exista antes: se puede escribir ahí mismo.
const procesarEntrada = (callback) => {
    console.log("Procesando...");
    callback();
};

procesarEntrada(() => console.log("¡Terminado!"));

console.log("\n===== 4. Para qué sirve de verdad =====");

// La HOF define el ESQUELETO; el callback define el DETALLE que cambia.
const aplicarATodos = (numeros, operacion) => {
    const resultado = [];
    for (const numero of numeros) {
        resultado.push(operacion(numero));
    }
    return resultado;
};

const numeros = [1, 2, 3, 4];

console.log("Duplicados:", aplicarATodos(numeros, n => n * 2));
console.log("Al cuadrado:", aplicarATodos(numeros, n => n * n));
console.log("Como texto:", aplicarATodos(numeros, n => `#${n}`));

/*
 * 👆 Una sola función 'aplicarATodos' y tres comportamientos distintos.
 *    Eso es reutilización de verdad: el "recorrer la lista" se escribe
 *    una vez, y lo que cambia se inyecta desde afuera.
 *
 * 🔮 SPOILER: JavaScript ya trae esto hecho y se llama .map().
 *    aplicarATodos(numeros, n => n*2)  ≡  numeros.map(n => n*2)
 *    Lo mismo pasa con .filter(), .forEach() y los eventos de clic
 *    (addEventListener recibe un callback). Todo lo que viene de acá
 *    en adelante en el curso usa este concepto.
 */

console.log("\nCon el .map() nativo:", numeros.map(n => n * 2));
