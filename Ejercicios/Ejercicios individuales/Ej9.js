document.getElementById("texto").addEventListener("input", () => {
    let longitud = document.getElementById("texto").value.length;
    if (longitud <5) {
        document.getElementById("parrafo").innerHTML = "Texto corto";
    } else if (longitud <=10) {
        document.getElementById("parrafo").innerHTML = "Texto medio";
    } else {
        document.getElementById("parrafo").innerHTML = "Texto largo";
    }
});