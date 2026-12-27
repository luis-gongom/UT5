import * as data from './data.js';

let nombre = document.getElementById("nombre");
let especie = document.getElementById("especie");
let raza = document.getElementById("raza");
let edad = document.getElementById("edad");
let fechaIngreso = document.getElementById("fecha-ingreso");
let estado = document.getElementById("estado");
let vacunada = document.getElementById("vacunada");

let botones_modifcar = () => {
    let botones = document.getElementsByClassName("modificar");
    for (let i=0; i<botones.length; i++){
        botones[i].addEventListener("click", function(){
            let datos= data.recuperarMascota(this.value);
            nombre.value=datos.nombre;
            especie.value=datos.especie;
            raza.value=datos.raza;
            edad.value=datos.edad;
            fechaIngreso.value=datos.fechaIngreso;
            estado.value=datos.estado;
            vacunada.checked=datos.vacunada;
            data.activar_id(this.value);
            document.getElementById("btn-guardar").textContent="Modificar mascota";
        });
    }
}

let botones_eliminar = () => {
    let botones = document.getElementsByClassName("eliminar");
    for (let i=0; i<botones.length; i++){
        botones[i].addEventListener("click", function(){
            if(confirm("¿Confirmar eliminar mascota?")){
                data.activar_id(this.value);
                mostarDatos(data.borrarMascota());
            }
        });
    }
}

export let mostarDatos = (mascotas) =>{
    let tabla_mascotas = document.getElementById("cuerpo-tabla-mascotas");
    tabla_mascotas.innerHTML="";
    mascotas.forEach(mascota => {
        let vacunada = mascota.vacunada ? "SI" : "NO";
        tabla_mascotas.innerHTML+="<tr>"
        +"<td>"+mascota.nombre+"</td>"+"<td>"+mascota.especie+"</td>"+"<td>"+mascota.raza+"</td>"+"<td>"+mascota.edad+"</td>"+"<td>"+mascota.fechaIngreso+"</td>"+"<td>"+mascota.estado+"</td>"+"<td>"+vacunada+"</td>"
        +"<td><button class='modificar' value='"+mascota.id+"'>Modificar</button><button class='eliminar' value='"+mascota.id+"'>Eliminar</button></td>";
        +"</tr>";
    });
    botones_modifcar();
    botones_eliminar();
    mostrarEstadisiticas();
}

export let limpiarForm = () => {
    nombre.value="";
    nombre.style.border="";
    document.getElementById("error-nombre").innerHTML="";
    especie.value="";
    especie.style.border="";
    document.getElementById("error-especie").innerHTML="";
    raza.value="";
    raza.style.border="";
    document.getElementById("error-raza").innerHTML="";
    edad.value="";
    edad.style.border="";
    document.getElementById("error-edad").innerHTML="";
    fechaIngreso.value="";
    fechaIngreso.style.border="";
    document.getElementById("error-fecha-ingreso").innerHTML="";
    estado.value="";
    estado.style.border="";
    document.getElementById("error-estado").innerHTML="";
    vacunada.checked=false;
    document.getElementById("btn-guardar").textContent="Registrar mascota";
}

let mostrarMascotas = (mascotas) => {
    return mascotas.map(mascota => mascota.nombre+" ("+mascota.edad+" años)").join(", ");
}

let mostrarEstadisiticas = () => {
    let general = data.EstadisticasGeneral();
    document.getElementById("total-mascotas").innerHTML=general.total;
    document.getElementById("edad-media").innerHTML=general.media;
    document.getElementById("mascotas-mayores").innerHTML=general.mayores.length ? mostrarMascotas(general.mayores) : "—";
    document.getElementById("mascotas-menores").innerHTML=general.menores.length ? mostrarMascotas(general.menores) : "—";

    let especies = data.EstadisticasEspecie();
    document.getElementById("total-perros").innerHTML=especies.perros;
    document.getElementById("total-gatos").innerHTML=especies.gatos;
    document.getElementById("total-conejos").innerHTML=especies.conejos;
    document.getElementById("total-aves").innerHTML=especies.aves;
    document.getElementById("total-otros").innerHTML=especies.otros;

    let estados = data.EstadisticasEstado();
    document.getElementById("total-acogida").innerHTML=estados.acogida;
    document.getElementById("total-proceso-adopcion").innerHTML=estados.adopcion;
    document.getElementById("total-adoptadas").innerHTML=estados.adoptadas;

    let vacunacion = data.EstadisticasVacunacion();
    document.getElementById("total-vacunadas").innerHTML=vacunacion.vacunadas;
    document.getElementById("total-sin-vacunar").innerHTML=vacunacion.sinVacunar;
    document.getElementById("porcentaje-vacunadas").innerHTML=vacunacion.pctaje+" %";
}
