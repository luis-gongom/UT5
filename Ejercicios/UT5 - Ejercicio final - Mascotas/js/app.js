import * as data from './data.js';
import { Mascota } from './Mascota.js';
import * as ui from './ui.js';
import * as validaciones from './validaciones.js';

ui.mostarDatos(data.iniciarProtectora());

document.getElementById("btn-restablecer").addEventListener("click", function () {
    if (confirm("¿Quieres borrar la protectora y dejarla con los datos iniciales?")){
        ui.mostarDatos(data.restablecerProtectora());
    }
});
document.getElementById("btn-limpiar").addEventListener("click", function(){
    ui.limpiarForm();
});

let nombre = document.getElementById("nombre");
let especie = document.getElementById("especie");
let raza = document.getElementById("raza");
let edad = document.getElementById("edad");
let fechaIngreso = document.getElementById("fecha-ingreso");
let estado = document.getElementById("estado");
let vacunada = document.getElementById("vacunada");

let validaForm = () =>{
    return validaciones.validarNombre(nombre.value) &&
        validaciones.validarEspecie(especie.value) &&
        validaciones.validarRaza(raza.value) &&
        validaciones.validarEdad(edad.value) &&
        validaciones.validarFechaIngreso(fechaIngreso.value) &&
        validaciones.validarEstado(estado.value);
}

nombre.addEventListener("input", function (){
    validaciones.validarNombre(this.value);
});
especie.addEventListener("input", function (){
    validaciones.validarEspecie(this.value);
});
raza.addEventListener("input", function (){
    validaciones.validarRaza(this.value);
});
edad.addEventListener("input", function (){
    validaciones.validarEdad(this.value);
});
fechaIngreso.addEventListener("input", function (){
    validaciones.validarFechaIngreso(this.value);
});
estado.addEventListener("input", function (){
    validaciones.validarEstado(this.value);
});

document.getElementById("form-mascota").addEventListener("submit", function(event){
    event.preventDefault();
    if(validaForm()){
        if(document.getElementById("btn-guardar").textContent.includes("Registrar")){
            ui.mostarDatos(data.registrarMascota(new Mascota(
                nombre.value.trim(),
                especie.value,
                raza.value.trim(),
                edad.value,
                fechaIngreso.value,
                estado.value,
                vacunada.checked
            )));
        }else{
            ui.mostarDatos(data.modificarMascota(new Mascota(
                nombre.value.trim(),
                especie.value,
                raza.value.trim(),
                edad.value,
                fechaIngreso.value,
                estado.value,
                vacunada.checked
            )));
        }
        ui.limpiarForm();
    }
});

document.getElementById("buscar-mascota").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarNombreRaza(this.value));
});

document.getElementById("filtro-especie").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarEspecie(this.value));
});

document.getElementById("filtro-estado").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarEstado(this.value));
});

document.getElementById("filtro-vacunacion").addEventListener("input", function(){
    ui.mostarDatos(data.filtrarVacunacion(this.value));
});

document.getElementById("orden-campo").addEventListener("input", function(){
    if (this.value=="nombre"){
        ui.mostarDatos(data.OrdenarNombre());
    }else if (this.value=="especie"){
        ui.mostarDatos(data.OrdenarEspecie());
    }else if (this.value=="edad"){
        ui.mostarDatos(data.OrdenarEdad());
    }else if (this.value=="fechaIngreso"){
        ui.mostarDatos(data.OrdenarFechaIngreso());
    }else{
        ui.mostarDatos(data.OrdenarEstado());
    }
});
