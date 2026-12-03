document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    let correcto = "2px solid green";
    let incorrecto = "2px solid red";
    
    let regexnombre = /^[a-zA-Z]+$/;
    let regexedad = /^\d+$/;
    let regexemail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
 
    if(regexemail.test(document.getElementById("email").value))
        document.getElementById("email").style.border = correcto;
    else
        document.getElementById("email").style.border= incorrecto;
    
    if(regexedad.test(document.getElementById("edad").value))
        document.getElementById("edad").style.border = correcto;
    else
        document.getElementById("edad").style.border= incorrecto;
    
    if (regexnombre.test(document.getElementById("nombre").value))
         document.getElementById("nombre").style.border = correcto;
    else
         document.getElementById("nombre").style.border= incorrecto;
});