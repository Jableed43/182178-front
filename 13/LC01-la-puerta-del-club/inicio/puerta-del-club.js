// Live Coding — La puerta del club
// Abri index.html con Live Server y mira la consola (F12).

// 1) if / else if / else: la puerta del club
let edadUsuario = 15;
let tienePaseVIP = true;

// TODO (Live Coding): Escribí el if/else: pasa si edadUsuario >= 18 O si tienePaseVIP es true; si no, acceso denegado

// 2) switch: una variable contra varios valores fijos
const planElegido = "Premium";

// TODO (Live Coding): Escribí un switch sobre planElegido con los casos Basico y Premium, sus break y un default

// 3) Operador ternario: un if de bolsillo
const clima = "soleado";
const mensaje = clima === "soleado" ? "Vamos a la playa" : "Lleva paraguas";
console.log(mensaje);

// 4) for con continue: solo los números impares
// TODO (Live Coding): Escribí un for del 1 al 10 que salte los pares con continue e imprima los impares

// 5) while: repetir hasta que algo cambie
let intentos = 0;
let accesoConcedido = false;

// TODO (Live Coding): Escribí un while que sume un intento por vuelta y conceda el acceso al tercer intento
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
