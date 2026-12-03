import { validar_entrada_texto } from './validaciones.js';
import { Participante } from './participante.js';
let participantes = [];
document.getElementById("boton").addEventListener("click", () => {
    event.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let edad = parseInt(document.getElementById("edad").value);
    if (validar_entrada_texto(nombre) && validar_entrada_texto(apellido) && !isNaN(edad)) {
        const participante = new Participante(nombre, apellido, edad);
        participantes.push(participante);
        document.getElementById("tabla").innerHTML += "<tr><td>"+participante.getNombre()+"</td><td>"+participante.getApellido()+"</td><td>"+participante.getEdad()+"</td></tr>";
    }else{
        alert("Entrada no válida. Por favor, nombre y/o apellido deben contener solo letras.");
    }
});
document.getElementById("mayores").addEventListener("click", () => {
    document.getElementById("resultados").innerHTML ="<h2>Participantes mayores de edad:</h2>";
    document.getElementById("resultados").innerHTML += "<table id='resultados_table' border='1'>";
    let mayores = participantes.filter(participante => participante.getEdad() >= 18);
    document.getElementById("resultados_table").innerHTML += "<tr><th>Nombre</th><th>Apellido</th><th>Edad</th></tr>";
    mayores.forEach(participante => {
        document.getElementById("resultados_table").innerHTML += "<tr><td>"+participante.getNombre()+"</td><td>"+participante.getApellido()+"</td><td>"+participante.getEdad()+"</td></tr>";
    });
    document.getElementById("resultados").innerHTML += "</table>";
});
document.getElementById("menores").addEventListener("click", () => {
    document.getElementById("resultados").innerHTML ="<h2>Participantes menores de edad:</h2>";
    document.getElementById("resultados").innerHTML += "<table id='resultados_table' border='1'>";
    let menores = participantes.filter(participante => participante.getEdad() < 18);
    document.getElementById("resultados_table").innerHTML += "<tr><th>Nombre</th><th>Apellido</th><th>Edad</th></tr>";
    menores.forEach(participante => {
        document.getElementById("resultados_table").innerHTML += "<tr><td>"+participante.getNombre()+"</td><td>"+participante.getApellido()+"</td><td>"+participante.getEdad()+"</td></tr>";
    });
    document.getElementById("resultados").innerHTML += "</table>";
});