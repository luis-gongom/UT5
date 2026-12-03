import { validar_entrada_texto } from './validaciones.js';
document.getElementById("boton").addEventListener("click", () => {
    event.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    if (validar_entrada_texto(nombre) && validar_entrada_texto(apellido)) {
        document.getElementById("lista").innerHTML += "<li>"+nombre+" "+apellido+"</li>";
    }else{
        alert("Entrada no válida. Por favor, nombre y/o apellido deben contener solo letras.");
    }
});
   