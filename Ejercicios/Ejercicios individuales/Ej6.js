document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    document.getElementById("parrafo").innerHTML="Eres "+document.getElementById("nombre").value+" y tienes "+document.getElementById("edad").value+" años";
});