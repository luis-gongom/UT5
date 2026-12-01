import {Persona} from './persona.js';
import * as data from './data.js';
import * as ui from './ui.js';

document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault();
    let mensajes = document.getElementById("mensajes");
    mensajes.innerHTML="";
    let valido = true;
    let nombre = document.getElementById("nombre");
    let edad = document.getElementById("edad");
    let pais = document.getElementById("pais");
    let apto = document.getElementById("apto");
    let email = document.getElementById("email");
    
    if (nombre.value.length==0){
        mensajes.innerHTML+="El nombre debe completarse.<br>";
        nombre.style.border="1px solid red";
        valido=false;
    }
    
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value)) {
        mensajes.innerHTML+="El email debe tener formato correcto.<br>";
        email.style.border="1px solid red";
        valido=false;
    }
    
    if (valido){
        let persona= new Persona(nombre.value, edad.value, email.value, pais.value, apto.checked);
        ui.mostar_personas("Listado de personas", data.cargarPersona(persona));
        nombre.value="";
        edad.value="";
        email.value="";
        pais.value="";
        apto.checked=false;
        mensajes.innerHTML="";
        nombre.style=""; 
        email.style=""; 
    }
});
