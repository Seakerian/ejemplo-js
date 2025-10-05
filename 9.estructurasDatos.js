/* 
Esctructuras de datos
1.array -> coleccion ordenada, indexada, se puede duplicar, listar, iterar, manipular
2.set -> coleccion no ordenada, no indexada, no se puede duplicar, no se puede listar, iterar, manipular
3.map -> colecciones no ordenadas, permiten almacenar datos a partir de claves y valores. Listas, iterar y maniplar

*/

console.log("Estructuras de datos en JavaScript");

//arrays
let numeros = [1, 2, 3, 4, 5];
console.log(numeros); //array de numeros

let letras = ["a", "b", "c", "d", "e"];
console.log(letras); //array de letras

let mezcla = [1, "a", 2, "b", 3, "c"];
console.log(mezcla); //array mezcla

//iterar un array
for (let i = 0; i < numeros.length; i++) {
  console.log(numeros[i]);
}
//metodos para manipular arrays
//forEach -> recorer un array
letras.forEach((letra) => {
  console.log(`letra${letra}`);
});
//map -> crear un nuevo array a partir de otro array
let dobles = numeros.map((numero) => {
  return numero * 2;
});
console.log(numeros);

console.log(dobles);

//filter -> recorrer array y devuelve uno nuevo con filtro

let pares = numeros.filter((numero) => {
  return numero % 2 === 0;
});
console.log(pares);

//find -> recorre y busca un valor

let buscar = numeros.find((numero) => {
  return numero === 4;
});
console.log(buscar);

//push -> agregar un elemento al final del array
console.log(numeros);
numeros.push(6);
console.log(numeros);
//pop -> elimina el ultimo elemento del array
numeros.pop();
console.log(numeros);
//shift -> elimina el primer elemento del array
numeros.shift();
console.log(numeros);
//unshift -> agrega un elemento al inicio del array
numeros.unshift(0);
console.log(numeros);

//sets
let conjunto = new Set([1, 2, 3, 4, 5, 6]);
console.log(conjunto);
//metodos para manipular sets
//add -> agregar un elemento al set
conjunto.add(7);
console.log(conjunto);
//delete -> elimina un elemento del set
conjunto.delete(7);
console.log(conjunto);
//has -> verifica si un elemento existe en el set
console.log(conjunto.has(5));
console.log(conjunto.has(10));
//recorrer un set
conjunto.forEach((num) => {
  console.log(num);
});
//size -> devuelve el tamaño del set
console.log(conjunto.size);

//maps
let mapa = new Map();
//set -> agregar un elemento al map
mapa.set("nombre", "Marvin");
mapa.set("apellido", "Dominguez");
mapa.set("edad", 27);
mapa.set("Edad", 30);
console.log(mapa);
//obtener un valor del map
console.log(mapa.get("nombre"));
//verificar si un elemento existe en el map
console.log(mapa.has("edad"));
//delete -> elimina un elemento del map
mapa.delete("Edad");
console.log(mapa);
//recorrer un map
mapa.forEach((valor, llave) => {
  console.log(`llave: ${llave}, valor:${valor}`);
});
//size -> devuelve el tamaño del map
console.log(mapa.size);
