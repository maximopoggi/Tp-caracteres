console.log("=== Longitud de la canción ===");
console.log("La canción tiene " + cancion.length + " caracteres.");
 
let inicio = parseInt(prompt("Ingrese el índice de inicio para extraer el fragmento:"));
let final = parseInt(prompt("Ingrese el índice final para extraer el fragmento:"));
 
let fragmento = cancion.slice(inicio, final);
console.log("=== Fragmento extraído ===");
console.log(fragmento);
 
let caracterEnInicio = cancion.charAt(inicio);
console.log("El carácter en el índice " + inicio + " es: " + caracterEnInicio);