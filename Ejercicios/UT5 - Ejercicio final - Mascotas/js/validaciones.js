const regExNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
const regExRaza = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ -][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;

let validacion_Nombre = (nombre) => {
    return regExNombre.test(nombre.trim());
}

let validacion_Raza = (raza) => {
    return regExRaza.test(raza.trim());
}

let validacion_Edad = (edad) => {
    return /^\d+$/.test(edad) && Number(edad) >= 0 && Number(edad) <= 30;
}

let validacion_FechaIngreso = (fecha) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)){
        return false;
    }

    let partes = fecha.split("-");
    let fechaComprobar = new Date(Number(partes[0]), Number(partes[1])-1, Number(partes[2]));
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    return fechaComprobar.getFullYear() == Number(partes[0]) &&
        fechaComprobar.getMonth() == Number(partes[1])-1 &&
        fechaComprobar.getDate() == Number(partes[2]) &&
        fechaComprobar <= hoy;
}

export let validarNombre = (nombre) => {
    if (!validacion_Nombre(nombre)){
        document.getElementById("error-nombre").innerHTML="El nombre no es correcto";
        document.getElementById("nombre").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-nombre").innerHTML="";
        document.getElementById("nombre").style.border="1px solid green";
        return true;
    }
}

export let validarEspecie = (especie) => {
    if (especie == ""){
        document.getElementById("error-especie").innerHTML="La especie no puede quedar vacía";
        document.getElementById("especie").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-especie").innerHTML="";
        document.getElementById("especie").style.border="1px solid green";
        return true;
    }
}

export let validarRaza = (raza) => {
    if (!validacion_Raza(raza)){
        document.getElementById("error-raza").innerHTML="La raza no es correcta";
        document.getElementById("raza").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-raza").innerHTML="";
        document.getElementById("raza").style.border="1px solid green";
        return true;
    }
}

export let validarEdad = (edad) => {
    if (!validacion_Edad(edad)){
        document.getElementById("error-edad").innerHTML="La edad debe estar entre 0 y 30 años";
        document.getElementById("edad").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-edad").innerHTML="";
        document.getElementById("edad").style.border="1px solid green";
        return true;
    }
}

export let validarFechaIngreso = (fecha) => {
    if (!validacion_FechaIngreso(fecha)){
        document.getElementById("error-fecha-ingreso").innerHTML="La fecha de ingreso no es correcta";
        document.getElementById("fecha-ingreso").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-fecha-ingreso").innerHTML="";
        document.getElementById("fecha-ingreso").style.border="1px solid green";
        return true;
    }
}

export let validarEstado = (estado) => {
    if (estado == ""){
        document.getElementById("error-estado").innerHTML="El estado no puede quedar vacío";
        document.getElementById("estado").style.border="1px solid red";
        return false;
    }else{
        document.getElementById("error-estado").innerHTML="";
        document.getElementById("estado").style.border="1px solid green";
        return true;
    }
}
