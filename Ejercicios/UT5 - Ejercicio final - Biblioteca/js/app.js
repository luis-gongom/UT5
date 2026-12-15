import * as data from './data.js';
import { Libro } from './Libro.js';
import * as ui from './ui.js';
import * as validaciones from './validaciones.js';

ui.mostarDatos(data.iniciarBiblioteca());

document.getElementById("btn-restablecer").addEventListener("click", function () {
    if (confirm("¿Quieres borrar la biblioteca y dejarla con los datos iniciales?")){
        ui.mostarDatos(data.restablecerBiblioteca());
    }
});
document.getElementById("btn-limpiar").addEventListener("click", function(){
    ui.limpiarForm();
});

let titulo = document.getElementById("titulo");
let autor = document.getElementById("autor");
let isbn = document.getElementById("isbn");
let anio = document.getElementById("anio");
let genero = document.getElementById("genero");
let leido = document.getElementById("leido");

let validaForm = () =>{
    return validaciones.validarTitulo(titulo.value) && validaciones.validarAutor(autor.value) && validaciones.validarISBN(isbn.value) && validaciones.validarAnio(anio.value) && validaciones.validarGenero(genero.value);
}

titulo.addEventListener("input", function (){
    validaciones.validarTitulo(this.value);
});
autor.addEventListener("input", function (){
    validaciones.validarAutor(this.value);
});
isbn.addEventListener("input", function (){
    validaciones.validarISBN(this.value);
});
anio.addEventListener("input", function (){
    validaciones.validarAnio(this.value);
});
genero.addEventListener("input", function (){
    validaciones.validarGenero(this.value);
});

document.getElementById("form-libro").addEventListener("submit", function(event){
    event.preventDefault();
    if(validaForm()){
        if(document.getElementById("btn-guardar").textContent.includes("Registrar")){
            ui.mostarDatos(data.registrarlibro(new Libro (titulo.value, autor.value, isbn.value, anio.value, genero.value, leido.checked)));
        }else{//Modificar
            ui.mostarDatos(data.modificarLibro(new Libro (titulo.value, autor.value, isbn.value, anio.value, genero.value, leido.checked)));
        }
        ui.limpiarForm();
    }
});
document.getElementById("buscar-libro").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarNombreAutor(this.value));
});

document.getElementById("filtro-genero").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarGenero(this.value));
});

document.getElementById("filtro-lectura").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarEstado(this.value));
});

document.getElementById("orden-campo").addEventListener("input", function(){

    if (this.value=="titulo"){
        ui.mostarDatos(data.OrdenarTitulo());
    }else if (this.value=="autor"){
        ui.mostarDatos(data.OrdenarAutor());
    }else if (this.value=="anio"){ 
        ui.mostarDatos(data.OrdenarAnio());
    }else{
        ui.mostarDatos(data.OrdenarGenero());
    }
});