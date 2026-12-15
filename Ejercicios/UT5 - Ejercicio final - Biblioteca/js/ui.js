import * as data from './data.js';

let titulo = document.getElementById("titulo");
let autor = document.getElementById("autor");
let isbn = document.getElementById("isbn");
let anio = document.getElementById("anio");
let genero = document.getElementById("genero");
let leido = document.getElementById("leido");

let botones_modifcar = () => {
    let botones = document.getElementsByClassName("modificar");
    for (let i=0; i<botones.length; i++){
        botones[i].addEventListener("click", function(){
            let datos= data.recuperarLibro(this.value);
            titulo.value=datos.titulo;
            autor.value=datos.autor;
            isbn.value=datos.isbn;
            anio.value=datos.anio;
            genero.value=datos.genero;
            leido.checked=datos.leido;
            data.activar_id(this.value);
            document.getElementById("btn-guardar").textContent="Modificar libro";
        });
    }
}

let botones_eliminar = () => {
    let botones = document.getElementsByClassName("eliminar");
    for (let i=0; i<botones.length; i++){
        botones[i].addEventListener("click", function(){
            if(confirm("¿Confirmar eliminar linbro?")){
                data.activar_id(this.value);
                mostarDatos(data.borrarLibro());
            }
        });
    }
}

export let mostarDatos = (libros) =>{
    let tabla_libros = document.getElementById("cuerpo-tabla-libros");
    tabla_libros.innerHTML="";
    libros.forEach(libro => {
        let leido = libro.leido ? "SI" : "NO";
        tabla_libros.innerHTML+="<tr>"
        +"<td>"+libro.titulo+"</td>"+"<td>"+libro.autor+"</td>"+"<td>"+libro.isbn+"</td>"+"<td>"+libro.anio+"</td>"+"<td>"+libro.genero+"</td>"+"<td>"+leido+"</td>"
        +"<td><button class='modificar' value='"+libro.id+"'>Modificar</button><button class='eliminar' value='"+libro.id+"'>Eliminar</button></td>";
        +"</tr>";
    });
    botones_modifcar();
    botones_eliminar();
    mostrarEstadisiticas();
}

export let limpiarForm = () => {
    titulo.value="";
    titulo.style.border="";
    document.getElementById("error-titulo").innerHTML="";
    autor.value="";
    autor.style.border="";
    document.getElementById("error-autor").innerHTML="";
    isbn.value="";
    isbn.style.border="";
    document.getElementById("error-isbn").innerHTML="";
    anio.value="";
    anio.style.border="";
    document.getElementById("error-anio").innerHTML="";
    anio.value="";
    anio.style.border="";
    document.getElementById("error-genero").innerHTML="";
    leido.checked=false;
    document.getElementById("btn-guardar").textContent="Registar libro";
}

let mostrarEstadisiticas = () => {
    let general = data.EstadisticasGeneral();
    document.getElementById("total-libros").innerHTML=general.total;
    document.getElementById("anio-medio").innerHTML=general.media;
    document.getElementById("libro-mas-antiguo").innerHTML=general.viejo.titulo;
    document.getElementById("libro-mas-reciente").innerHTML=general.nuevo.titulo;
    let genero = data.EstadisticasGenero();
    document.getElementById("total-novela").innerHTML=genero.novela;
    document.getElementById("total-ciencia-ficcion").innerHTML=genero.sifi;
    document.getElementById("total-misterio").innerHTML=genero.misterio;
    document.getElementById("total-otros").innerHTML=genero.otros;
    document.getElementById("total-fantasia").innerHTML=genero.fantasia;
    document.getElementById("total-tecnologia").innerHTML=genero.tech;
    let lectura = data.EstadisticasLectura();
    document.getElementById("libros-leidos").innerHTML=lectura.leidos;
    document.getElementById("libros-pendientes").innerHTML=lectura.pdte;
    document.getElementById("porcentaje-leidos").innerHTML=lectura.pctaje+" %";
}