const regExNombres = /^(?!\s*$)[a-zA-Z\s]+$/;
const regExISBN = /^97[89]\d{10}$/;

let validacion_Nombres = (texto) => {
    return regExNombres.test(texto);
}
let validacion_ISBN= (isbn) => {
    return regExISBN.test(isbn);
}
let validacion_anio = (anio) => {
    const anioActual = new Date().getFullYear();
    return /^\d+$/.test(anio) && anio <= anioActual;
} 

export let validarTitulo = (titulo) => {
    if (!validacion_Nombres(titulo)){
        document.getElementById("error-titulo").innerHTML="El título no es correcto";
        document.getElementById("titulo").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-titulo").innerHTML="";
        document.getElementById("titulo").style.border="1px solid green";
        return true;
    }
}

export let validarAutor = (autor) => {
    if (!validacion_Nombres(autor)){
        document.getElementById("error-autor").innerHTML="El autor no es correcto";
        document.getElementById("autor").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-autor").innerHTML="";
        document.getElementById("autor").style.border="1px solid green";
        return true;
    }
}
export let validarISBN = (isbn) => {
    if (!validacion_ISBN(isbn)){
        document.getElementById("error-isbn").innerHTML="El isbn no es correcto";
        document.getElementById("isbn").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-isbn").innerHTML="";
        document.getElementById("isbn").style.border="1px solid green";
        return true;
    }
}
export let validarAnio = (anio) => {
    if (!validacion_anio(anio)){
        document.getElementById("error-anio").innerHTML="El año no es correcto";
        document.getElementById("anio").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-anio").innerHTML="";
        document.getElementById("anio").style.border="1px solid green";
        return true;
    }
}
export let validarGenero = (genero) => {
    if (genero == ""){
        document.getElementById("error-genero").innerHTML="El genero no puede quedar vacio";
        document.getElementById("genero").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-genero").innerHTML="";
        document.getElementById("genero").style.border="1px solid green";
        return true;
    }
}