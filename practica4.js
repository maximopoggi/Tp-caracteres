let letra = `En Argentina nací
Tierra de Diego y Lionel
De los pibes de Malvinas
Que jamás olvidaré
No te lo puedo explicar
Porque no vas a entender
Las finales que perdimos
Cuántos años la lloré
Pero eso se terminó
Porque en el Maracaná
La final con los brazucas
La volvió a ganar papá
Muchachos
Ahora nos volvimo' a ilusionar
Quiero ganar la tercera
Quiero ser campeón mundial
Y al Diego
En el cielo lo podemos ver
Con Don Diego y con La Tota
Alentándolo a Lionel`;
 
let original = prompt("Ingrese la palabra que desea reemplazar en la canción:");
let nuevo = prompt("Ingrese la nueva palabra:");

let modificada = letra.replaceAll(original, nuevo);
 
console.log("=== Canción modificada ===");
console.log(modificada);