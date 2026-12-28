// Live Coding — La puerta del club
// Abri index.html con Live Server y mira la consola (F12).

// 1) if / else if / else: la puerta del club
let edadUsuario = 15;
let tienePaseVIP = true;

if (edadUsuario >= 18 || tienePaseVIP) {
  console.log("Puedes pasar al bar");
} else {
  console.log("Acceso denegado, ve a casa");
}

// 2) switch: una variable contra varios valores fijos
const planElegido = "Premium";

switch (planElegido) {
  case "Basico":
    console.log("Tienes 10GB de espacio");
    break; // el break corta: sin él, seguiría con el caso de abajo
  case "Premium":
    console.log("Tienes espacio ilimitado");
    break;
  default:
    console.log("Plan no reconocido");
}

// 3) Operador ternario: un if de bolsillo
const clima = "soleado";
const mensaje = clima === "soleado" ? "Vamos a la playa" : "Lleva paraguas";
console.log(mensaje);

// 4) for con continue: solo los números impares
for (let numero = 1; numero <= 10; numero++) {
  if (numero % 2 === 0) {
    continue; // salta el resto de esta vuelta
  }
  console.log("Número impar:", numero);
}

// 5) while: repetir hasta que algo cambie
let intentos = 0;
let accesoConcedido = false;

while (!accesoConcedido) {
  intentos++;
  console.log("Intento número:", intentos);
  if (intentos >= 3) {
    accesoConcedido = true; // sin esto, el bucle sería infinito
  }
}
console.log("Acceso concedido después de", intentos, "intentos");

// 6) break: salir al encontrar lo que buscamos
const usuarios = ["Ana", "BLOQUEADO", "Luis", "María"];
for (let i = 0; i < usuarios.length; i++) {
  if (usuarios[i] === "BLOQUEADO") {
    console.log("Sistema detenido en el índice:", i);
    break;
  }
  console.log("Procesando:", usuarios[i]);
}
