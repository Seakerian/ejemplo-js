//Alcance-scope de las variables
/* 
Global (ambito global)
Funcion (ambito local o de funcion)
Block (ambito de bloque)
*/

//global

let globalVar = "global";

function mostrarGlobal() {
  console.log(globalVar);
}

mostrarGlobal();
console.log(globalVar);

//funcion scope

function miFuncion() {
  let funcionVar = "local";
  console.log(funcionVar);
}

miFuncion();

//block scope

if (true) {
  let blockVar = "block";
  console.log(blockVar);
}

for (let i = 0; i < 5; i++) {
  console.log(i);
}

/* 
var x -> tiene un alcance de funcion
let x -> tiene un alcance de bloque
const x -> tiene un alcance de bloque
*/
