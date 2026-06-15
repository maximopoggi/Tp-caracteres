let texto = prompt("Ingrese una cadena de texto:");
let opciones = prompt("Seleccione una opción:\n1 - Mayúsculas\n2 - Minúsculas\n3 - Como fue ingresada");
 
if (opciones === "1") {
    console.log("Cadena en MAYÚSCULAS: " + texto.toUpperCase());
} else if (opciones === "2") {
    console.log("Cadena en minúsculas: " + texto.toLowerCase());
} else if (opciones === "3") {
    console.log("Cadena como fue ingresada: " + texto);
} else {
    console.log("Opción no válida.");
}