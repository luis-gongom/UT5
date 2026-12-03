document.getElementById("texto").addEventListener("input", () => {
    document.getElementById("parrafo").innerHTML = document.getElementById("texto").value.toUpperCase();
});