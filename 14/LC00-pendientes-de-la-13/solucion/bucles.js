// BUCLES - RESUELTO

const nombres = ["Sofia", "Mateo", "Valentina", "Lucas"]

const usuarios = ["Sofia", "Mateo", "BLOQUEADO", "Valentina", "Lucas"]


// ============================================================
// 1) FOR - las tres partes
// ============================================================

// for (inicio ; condicion ; paso)
//      |         |           |
//      |         |           +-- al final de CADA vuelta
//      |         +-- mientras sea true, sigue
//      +-- UNA sola vez, al principio

for (let i = 0; i < 3; i++) {
    console.log("vuelta", i) // 0, 1, 2
}
// Arranca en 0 y la condicion es < 3: 3 vueltas, la ultima es la 2.
// Con <= 3 son 4 vueltas. Ese es el error de "una vuelta de mas".

// El ultimo indice es length - 1: por eso va con <, no con <=
for (let i = 0; i < nombres.length; i++) {
    console.log(i, nombres[i])
}

for (let i = nombres.length - 1; i >= 0; i--) {
    console.log("al reves:", nombres[i])
}


// ============================================================
// 2) WHILE - mientras se cumpla, segui
// ============================================================

// El for se usa cuando sabes CUANTAS vueltas son.
// El while, cuando depende de algo que cambia adentro.

let intentos = 0
let accesoConcedido = false

while (!accesoConcedido) {
    intentos++
    console.log("Intento numero:", intentos)
    if (intentos >= 3) {
        accesoConcedido = true // sin esta linea, bucle infinito
    }
}
console.log("Acceso concedido en el intento", intentos)


// ============================================================
// 3) DO...WHILE - corre al menos una vez
// ============================================================

// La diferencia es DONDE esta la condicion.
// while: arriba. Si arranca falsa, no entra nunca.
// do...while: abajo. El cuerpo ya se ejecuto.

let numero = 100

while (numero < 10) {
    console.log("while: esto no se imprime nunca")
}

do {
    console.log("do...while: esto se imprime UNA vez, aunque 100 no sea menor que 10")
} while (numero < 10)


// ============================================================
// 4) BREAK - salir del bucle
// ============================================================

for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i] === "BLOQUEADO") {
        console.log("Sistema detenido en el indice:", i)
        break // corta el bucle entero
    }
    console.log("Procesando:", usuarios[i])
}


// ============================================================
// 5) CONTINUE - saltear una vuelta
// ============================================================

// break corta el bucle entero. continue solo saltea esta vuelta.
// Un numero es par si el resto de dividirlo por 2 es 0.

for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        continue // saltea SOLO esta vuelta y sigue
    }
    console.log("impar:", n)
}


// ============================================================
// 6) FOR...OF - el atajo cuando no te importa el indice
// ============================================================

// El mismo for, sin i, sin length y sin [i].
for (const nombre of nombres) {
    console.log("for...of:", nombre)
}
// Si necesitas el indice, volves al for clasico.
