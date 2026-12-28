// Pago google drive
// segun el plan de pago tengo mas espacio

const planElegido = "mandarina"
// la key va a ser el valor que voy a observar en mi condicion

// dos tipos de planes, "Basico" y "Premium"
switch (planElegido) {
    case "Basico":
        console.log("Tenes 10gb de espacio")
        break;
    case "Premium":
        console.log("Tenes espacio ilimitado")
        break;
    // fallback
    default:
        console.log(`El plan ${planElegido} no es reconocido, los planes disponibles son 'basico' y 'premium' `)
        break;
}