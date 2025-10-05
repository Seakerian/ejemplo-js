//hoisting

/* 
1. declaracion de funciones
2. declaracion de variables con va
3. declaracion de variables con let y const
4. declaracion de funciones por medio de variables
*/

//hoistimg a nivel de variables

console.log(x);
var x = 5;

//hoisting a nivel de funciones

saludar();

function saludar() {
  console.log("Hola");
}

/* 
Buenas practicas:
1. declarar variables al inicio del programa
2. declarar funciones al inicio del programa
3. usar const y let en lugar de var
4. usar funciones declarativas
*/
