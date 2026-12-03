document.getElementById("colores").addEventListener("change", () => {
   let els = document.getElementsByTagName("body");
   els[0].style.backgroundColor = document.getElementById("colores").value;
});