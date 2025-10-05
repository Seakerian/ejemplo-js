//DOM - Document Object Model

//consulta por id
const titulo_id = document.getElementById("titulo");
console.log(titulo_id);

//consulta por tagname
const titulo_element = document.getElementsByTagName("h1");
console.log(titulo_element);

//consulta por query
const titulo_query = document.querySelector("#titulo");
console.log(titulo_query);

//consulta por clase
const parrafos = document.getElementsByClassName("parrafos");
console.log(parrafos);

//modificar el DOM

titulo_id.innerHTML = "Nuevo Titulo desde JS";

//agregar estilos
titulo_query.style.color = "purple";
titulo_query.style.sizwe = "50px";
//agregar elementos a clases
let mi_parrafo = document.querySelector("#mi_parrafo");
mi_parrafo.classList.add("parrafos");
//crear nuevos elementos
let nuevo_parrafo = document.createElement("p");
nuevo_parrafo.innerHTML = "Nuevo nuevo parrafo";
document.body.appendChild(nuevo_parrafo);

//eventos

const boton = document.querySelector("#click");

boton.addEventListener("click", () => {
  parrafos[0].remove();
  titulo_element[0].style.color = "red";
});
