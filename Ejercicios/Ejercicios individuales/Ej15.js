document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    let regex = /^.{6,}$/;
    if(regex.test(document.getElementById("texto").value))
        document.getElementById("parrafo").innerHTML = "El texto tiene longitud de al menos 6 carácteres";
    else
         document.getElementById("parrafo").innerHTML = "El texto no tiene longitud de al menos 6 carácteres";
});