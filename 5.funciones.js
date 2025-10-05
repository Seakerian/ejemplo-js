//funciones

//funciones declarativas

function suma(numero1, numero2) {
  return numero1 + numero2;
}

function resta(numero1, numero2) {
  return numero1 - numero2;
}
//funciones propias
console.log(suma(10, 2));
console.log(resta(10, 2));
//funciones nativas
console.log(Math.sqrt(16));
console.log(Math.pow(2, 3));

function saludar(nombre) {
  console.log("Hola " + nombre);
}
saludar("Marvin");

//funciones anonimas

const multiplicacion = (numero1, numero2) => {
  return numero1 * numero2;
};

console.log(multiplicacion(10, 2));

//funciones autoinvocadas

(() => {
  console.log("Funcion autoinvocada");
})();

console.log("Fin del programa");
