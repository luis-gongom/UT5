document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    if(document.getElementById("edad").value >= 18) 
        document.getElementById("parrafo").innerHTML = "SI eres mayor de edad.";
    else
        document.getElementById("parrafo").innerHTML = "NO eres mayor de edad.";
});