document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    if(document.getElementById("elemento").value === "") {
        alert("No has introducido ningún elemento.");
    } else {
       alert("Gracias por rellenar el formulario.");
    }
});