// 1. Control de flujo
let edad = 20;
if (edad >= 18) {
    document.getElementById("flujo").textContent = "Eres mayor de edad";
} else {
    document.getElementById("flujo").textContent = "Eres menor de edad";
}

// 2. Bucles
let numeros = "";
for (let i = 1; i <= 5; i++) {
    numeros += i + " ";
}
document.getElementById("bucles").textContent = "Números del 1 al 5: " + numeros;

// 3. Funciones
function saludar(nombre) {
    return "Hola " + nombre + ", bienvenido a JavaScript!";
}
document.getElementById("funcion").textContent = saludar("Andrés");

// 4. Operadores
let a = 5, b = 10;
let suma = a + b;
document.getElementById("operadores").textContent = `La suma de ${a} + ${b} es ${suma}`;

// 5. Fechas y números
let fecha = new Date();
document.getElementById("fecha").textContent = "Fecha actual: " + fecha.toLocaleDateString();

// 6. Arreglos
let frutas = ["Manzana", "Banano", "Fresa"];
document.getElementById("arreglo").textContent = "Frutas: " + frutas.join(", ");

// 7. DOM
function cambiarColor() {
    document.body.style.background = "#d9fdd3";
}
