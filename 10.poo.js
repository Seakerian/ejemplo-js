/* 
Programación Orientada a Objetos (POO) en JavaScript
Parte de la creacion de objetos

*/

console.log("Progamación orientada a objetos");

//crear un objeto literal
let usuario = {
  correo: "melvin@gmail.com",
  contraseña: "12345",
  saludar: function () {
    console.log(`Hola soy ${this.correo}`);
  },
};
console.log(usuario);

usuario.nombre = "Melvin"; //agregar propiedad
console.log(usuario);

console.log(usuario.correo); //acceder a una propiedad
usuario.saludar(); //acceder al comportamiento de un objeto

//crear un objeto apartir de la clase Object
const persona = new Object();
persona.nombre = "Melvin";
persona.apellido = "Dominguez";
persona.edad = 27;
persona.saludar = () => {
  console.log(`Hola soy ${persona.nombre}`);
};
console.log(persona);
persona.saludar();

//crear objeto apartir de clase constructor
function Animal(nombre, edad) {
  this.nombre = nombre;
  this.edad = edad;
  this.saludar = () => {
    console.log(`Hola soy ${this.nombre}`);
  };
}

let perro = new Animal("Firulais", 3);
console.log(perro);
perro.saludar();

//crear objetos apartir de clases

class Persona {
  constructor(nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
  }
  saludar() {
    console.log(`Hola soy ${this.nombre} y tengo ${this.edad} años`);
  }
}

let persona1 = new Persona("Melvin", "Dominguez", 27);
console.log(persona1);
persona1.saludar();

class Profesor extends Persona {
  constructor(nombre, apellido, edad, salario) {
    super(nombre, apellido, edad);
    this.salario = salario;
  }
  mostrarSalario() {
    console.log(
      `Mi nombre es ${this.nombre} y mi salario es ${this.salario} pesos`
    );
  }
}

let profesor1 = new Profesor("Juan", "Perez", 40);
profesor1.salario = 100000;
console.log(profesor1);
profesor1.saludar();
profesor1.mostrarSalario();

//encapsular atributos de un objeto

class Cuenta {
  #saldo;
  constructor(saldo) {
    this.#saldo = saldo;
  }
  setSaldo(saldo) {
    if (saldo < 0) {
      console.error("El saldo no puede ser negativo");
    } else {
      this.#saldo = saldo;
    }
  }
  getSaldo() {
    return this.#saldo;
  }
}

let cuenta_ahorros = new Cuenta(1000);
console.log(cuenta_ahorros);
//cuenta_ahorros.#saldo = -1000: no se puede hacert porque el atributo es privado
cuenta_ahorros.setSaldo(2000);
console.log(cuenta_ahorros);
console.log(cuenta_ahorros.getSaldo());

//closures - se usan para proteger datos

function crearCuenta(saldo_inicial) {
  let saldo = saldo_inicial;
  return {
    mostrarSaldo: () => {
      console.log(saldo);
    },
    depositar: (cantidad) => {
      saldo = saldo + cantidad;
    },
  };
}

const cuenta = crearCuenta(1000);
cuenta.mostrarSaldo();
cuenta.depositar(500);
cuenta.mostrarSaldo();
