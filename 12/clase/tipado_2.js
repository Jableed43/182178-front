// Tipos de datos primitivos

//string
"hola";

// number
(10, 0.05);

// boolean - booleanos
(true, false);

// undefined -> sin valor asignado
undefined;

// null -> nulo / ausencia intencional de valor
null;

// Tipo no primitivo
// OBJECT - objeto literal
// Posee determinadas caracteristicas concretas y estas caracteristicas definen al objeto

// colorPelo es clave/key
// "negro" es valor/value

// Los objetos sirven para representar cosas
// representamos para poder operar - realizar computo

// datos individuales
let perro_1 = {
  colorPelo: "negro",
  peso: 16,
  nombre: "firulais",
};

let perro_2 = {
  colorPelo: "blanco",
  peso: 7,
  nombre: "toby",
};

// 17 personas
let estudiante = {
  nombre: "francisco",
  apellido: "Souza",
};

// array es un conjunto de datos - empaquetado
// suele tener datos del mismo tipo relacionado
let estudiantes = [
  {
    nombre: "francisco",
    apellido: "Souza",
  },
  {
    nombre: "javier",
    apellido: "lopez",
  },
  {
    nombre: "sandra",
    apellido: "firpo",
  }
];

let celular = {
    marca: "motorola",
    modelo: "g1",
    anio: 2015,
    color: "negro"
}

// arrays sirven para transportar valores relacionados o similares
let numeros = [0,1,2,3,4,5,6,7,10]
let letras = ["a", "b", "c", "d"]
let booleanos = [false, true, false, false]
let arrays = [[0,1,2,3,4,5,6,7,10], [0,1,2,3,4,5,6,7,10]]