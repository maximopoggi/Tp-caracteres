let texto1 = prompt("Ingrese la primera cadena:");
let texto2 = prompt("Ingrese la segunda cadena:");
 
if (texto1.length > texto2.length) {
    document.write("La cadena mayor es: <b>" + texto1 + "</b><br>");
    document.write("Cantidad de caracteres: " + texto1.length);
} else if (texto2.length > texto1.length) {
    document.write("La cadena mayor es: <b>" + texto2 + "</b><br>");
    document.write("Cantidad de caracteres: " + texto2.length);
} else {
    document.write("Ambas cadenas tienen la misma longitud: " + texto1.length + " caracteres.");
}