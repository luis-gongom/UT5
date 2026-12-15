const regExNombres = /^(?!\s*$)[a-zA-Z\s]+$/;


let validacion_Nombres = (texto) => {
    return regExNombres.test(texto);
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



