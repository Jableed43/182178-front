// BUCLES, completo
// En la clase 13 vimos el for por arriba. Lo repasamos y seguimos con el resto.

// ============================================================
// 0) FOR - repaso: las tres partes
// ============================================================

// for (inicio ; condicion ; paso)
//      |         |           |
//      |         |           +-- que pasa al final de CADA vuelta
//      |         +-- mientras sea true, sigue
//      +-- se ejecuta UNA sola vez, al principio

for (let i = 0; i < 3; i++) {
    console.log("vuelta", i) // 0, 1, 2
}

// Arranca en 0 y la condicion es < 3: por eso son 3 vueltas y la ultima es la 2.
// Si usas <= 3 son 4 vueltas. Ese es el error de "una vuelta de mas".

const nombres = ["Sofia", "Mateo", "Valentina", "Lucas"]

// Para recorrer un array, el limite es .length
// El ultimo indice es length - 1: por eso la condicion va con <, no con <=
for (let i = 0; i < nombres.length; i++) {
    console.log(i, nombres[i])
}

// TODO (Live Coding): escribir un for que recorra nombres AL REVES,
// del ultimo al primero


// ============================================================
// 1) WHILE - "mientras se cumpla, segui"
// ============================================================

// El for se usa cuando sabes CUANTAS vueltas son.
// El while, cuando no lo sabes: depende de algo que cambia adentro.

let intentos = 0
let accesoConcedido = false

// TODO (Live Coding): escribir el while que suma un intento por vuelta
// y concede el acceso recien en el tercero


// OJO: si adentro no cambia nada, la condicion nunca se vuelve falsa
// y se cuelga la pestaña. Eso es un bucle infinito.


// ============================================================
// 2) DO...WHILE - igual, pero corre al menos una vez
// ============================================================

// La diferencia es DONDE esta la condicion.
// En el while esta arriba: si arranca falsa, no entra nunca.
// En el do...while esta abajo: el cuerpo ya se ejecuto.

let numero = 100

while (numero < 10) {
    console.log("while: esto no se imprime nunca")
}

// TODO (Live Coding): escribir el mismo caso con do...while y ver que si imprime


// ============================================================
// 3) BREAK - salir del bucle
// ============================================================

const usuarios = ["Sofia", "Mateo", "BLOQUEADO", "Valentina", "Lucas"]

// Recorremos hasta encontrar un usuario bloqueado. Cuando aparece, se corta:
// no tiene sentido seguir procesando.
// TODO (Live Coding): escribir el for que imprime cada usuario y corta con break en BLOQUEADO


// ============================================================
// 4) CONTINUE - saltear UNA vuelta y seguir
// ============================================================

// break corta el bucle entero. continue solo saltea esta vuelta.
// Clasico: imprimir solo los impares del 1 al 10.
// Un numero es par si el resto de dividirlo por 2 es 0.
// TODO (Live Coding): escribir el for del 1 al 10 que saltea los pares con continue


// ============================================================
// 5) EL BUCLE QUE MAS VAS A USAR: for...of
// ============================================================

// Cuando NO te importa el indice y solo queres los valores, hay un atajo.
// Es el mismo for de arriba, sin i, sin length y sin [i].
for (const nombre of nombres) {
    console.log("for...of:", nombre)
}

// Si necesitas el indice, volves al for clasico.
