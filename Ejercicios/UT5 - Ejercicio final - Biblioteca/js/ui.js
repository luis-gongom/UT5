import * as data from './data.js';
import { validarTitulo } from './validaciones.js';

let titulo = document.getElementById("titulo");
let autor = document.getElementById("autor");
let isbn = document.getElementById("isbn");
let anio = document.getElementById("anio-forma");
let genero = document.getElementById("genero");
let leido = document.getElementById("leido");

let campos= [titulo, autor, isbn, anio, genero, leido];

export let mostarDatos = (libros) =>{
    let tabla_libros = document.getElementById("cuerpo-tabla-libros");
    tabla_libros.innerHTML="";
    libros.forEach(libro => {
        tabla_libros.innerHTML+="<tr>"
        +"<td>"+libro.titulo+"</td>"+"<td>"+libro.autor+"</td>"+"<td>"+libro.isbn+"</td>"+"<td>"+libro.anio+"</td>"+"<td>"+libro.genero+"</td>"+"<td>"+libro.leido+"</td>"
        +"<td><button class='modificar' value='"+libro.id+"'>Modificar</button><button class='eliminar' value='"+libro.id+"'>Eliminar</button></td>";
        +"</tr>";
    });
}
