// BUCLES, completo - RESUELTO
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

for (let i = nombres.length - 1; i >= 0; i--) {
    console.log("al reves:", nombres[i])
}
// Arranca en length - 1 (el ultimo indice), baja con i-- y para en 0.


// ============================================================
// 1) WHILE - "mientras se cumpla, segui"
// ============================================================

// El for se usa cuando sabes CUANTAS vueltas son.
// El while, cuando no lo sabes: depende de algo que cambia adentro.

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

do {
    console.log("do...while: esto se imprime UNA vez, aunque 100 no sea menor que 10")
} while (numero < 10)


// ============================================================
// 3) BREAK - salir del bucle
// ============================================================

const usuarios = ["Sofia", "Mateo", "BLOQUEADO", "Valentina", "Lucas"]

// Recorremos hasta encontrar un usuario bloqueado. Cuando aparece, se corta:
// no tiene sentido seguir procesando.
for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i] === "BLOQUEADO") {
        console.log("Sistema detenido en el indice:", i)
        break // corta el bucle entero
    }
    console.log("Procesando:", usuarios[i])
}


// ============================================================
// 4) CONTINUE - saltear UNA vuelta y seguir
// ============================================================

// break corta el bucle entero. continue solo saltea esta vuelta.
// Clasico: imprimir solo los impares del 1 al 10.
// Un numero es par si el resto de dividirlo por 2 es 0.
for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        continue // saltea SOLO esta vuelta y sigue con la siguiente
    }
    console.log("impar:", n)
}


// ============================================================
// 5) EL BUCLE QUE MAS VAS A USAR: for...of
// ============================================================

// Cuando NO te importa el indice y solo queres los valores, hay un atajo.
// Es el mismo for de arriba, sin i, sin length y sin [i].
for (const nombre of nombres) {
    console.log("for...of:", nombre)
}

// Si necesitas el indice, volves al for clasico.
