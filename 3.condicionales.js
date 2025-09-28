// condicionales:

//if, else

let edad = 18;

if (edad >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}
console.log("Fin del programa");

let precio_naranja = 6;
let descuento = 0.2;

if (precio_naranja > 10) {
  let precio_final = precio_naranja - precio_naranja * descuento;
  console.log("El precio final es: " + precio_final);
} else {
  if (precio_naranja > 5) {
    let precio_final = precio_naranja - precio_naranja * (descuento / 2);
    console.log("El precio final es: " + precio_final);
  } else {
    console.log(precio_naranja);
  }
}

//switch

let dia_de_semana = "lunes";

switch (dia_de_semana) {
  case "lunes":
    console.log("Hoy es lunes");
    break;
  case "martes":
    console.log("Hoy es martes");
    break;
  case "miercoles":
    console.log("Hoy es miercoles");
    break;
  case "jueves":
    console.log("Hoy es jueves");
    break;
  case "viernes":
    console.log("Hoy es viernes");
    break;
  default:
    console.log("Es fin de semana");
    break;
}

//operador ternario

let pensionado = true;

let es_pensionado = pensionado ? "es pensionado" : "no es pensionado";
console.log(es_pensionado);
