document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    let regexnombre = /^[a-zA-Z]+$/;
    let regexedad = /^\d+$/;
    let regexemail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if(regexemail.test(document.getElementById("email").value) && regexedad.test(document.getElementById("edad").value) && regexnombre.test(document.getElementById("nombre").value))
        document.getElementById("parrafo").innerHTML = "Los datos son válidos";
    else
         document.getElementById("parrafo").innerHTML = "Los datos no son válidos";
});