document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    let regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if(regex.test(document.getElementById("email").value))
        document.getElementById("parrafo").innerHTML = "El email es correcto.";
    else
        document.getElementById("parrafo").innerHTML = "El email es incorrecto.";
});