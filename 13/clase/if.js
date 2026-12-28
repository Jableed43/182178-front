// Generalmente el if se usa cuando tengo 1 caso o hasta 3 casos

let horaDelDia = 14;

if (horaDelDia < 12) {
 console.log("Buenos días");
} else { // fallback
 console.log("Buenas noches");
}

// else if permite añadir condiciones extra
// podes añadir todas las que quieras
if (horaDelDia < 12) {
 console.log("Buenos días");
} else if (horaDelDia < 19) {
 console.log("Buenas tardes"); // 14 < 19: entra acá y se detiene
} else {
 console.log("Buenas noches");
}

// if ternario - if de bolsillo
const clima = "soleado"
 // if tradicional
if(clima === "soleado"){
    "Vamos a la playa"
} else {
    "Lleva paraguas"
}
// if ternario
const mensaje = clima === "soleado" ? "Vamos a la playa" : "Lleva paraguas"
