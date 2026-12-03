document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    let regex = /^[^ ]+$/;
    if(regex.test(document.getElementById("texto").value))
        document.getElementById("parrafo").innerHTML = "El texto NO tiene espacios";
    else
         document.getElementById("parrafo").innerHTML = "El texto SI tiene espacios";
});