/* JS es un lenguaje de tipado dinamico 

tipos de datos:
number
string
boolean
object
function
undefined
symbol

*/

console.log("Tipos de datos en JavaScript");
//number
let edad = 15;
console.log(typeof edad);

//string
//los strings tienen acceso único y son inmutables
let nombre = "Marvin";
console.log(typeof nombre);

for (let i = 0; i < nombre.length; i++) {
  console.log(nombre[i]);
}

//tildes o backticks

let apellido = "Dominguez";

let saludo = `Hola ${nombre} ${apellido}`;
console.log(saludo);

//boolean
let sesion = false;

if (sesion) {
  console.log("Sesion iniciada");
} else {
  console.log("Sesion no iniciada");
}

//undefined
let color;
console.log(color);

//null
let ciudad = null; // ausencia intencional de valor
console.log(ciudad);

//symbol
let id = Symbol("Identificador");
//representa un valor unico de una variable

//tipos de datos referciales (objetos, arrays, date, regexp, map...)

const usuario = {
  nombre: "Marvin",
  apellido: "Dominguez",
  [id]: 12345,
};

console.log(usuario);
