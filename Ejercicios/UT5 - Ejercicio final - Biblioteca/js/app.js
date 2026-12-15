import * as data from './data.js';
import { Libro } from './Libro.js';
import * as ui from './ui.js';
import * as validaciones from './validaciones.js';

ui.mostarDatos(data.iniciarBiblioteca());

document.getElementById("btn-restablecer").addEventListener("click", function () {
    if (confirm("¿Quieres borrar la biblioteca y dejarla con los datos iniciales?")){
        data.restablecerBiblioteca();
    }
});

let titulo = document.getElementById("titulo");
let autor = document.getElementById("autor");
let isbn = document.getElementById("isbn");
let anio = document.getElementById("anio-forma");
let genero = document.getElementById("genero");
let leido = document.getElementById("leido");



titulo.addEventListener("input", function (){
    validaciones.validarTitulo(this.value);
});

