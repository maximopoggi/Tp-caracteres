let email = prompt("Ingrese su dirección de correo electrónico:");
 
// trim() elimina espacios accidentales, toLowerCase() para comparar sin importar mayúsculas
let emailcompleto = email.trim().toLowerCase();
 
if (emailcompleto.includes("@gmail.com")) {
    console.log("bien el correo " + emailcompleto + " SÍ pertenece a una cuenta Gmail.");
} else {
    console.log("mal el correo " + emailcompleto + " NO pertenece a una cuenta Gmail.");
}