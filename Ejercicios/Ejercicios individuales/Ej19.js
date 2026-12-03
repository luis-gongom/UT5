let nombre ="";
let apellido ="";
document.getElementById("nombre").addEventListener("input", () => {
    saludar()
});
document.getElementById("apellido").addEventListener("input", () => {
    saludar()
});

let saludar = () =>{
nombre= document.getElementById("nombre").value;
apellido= document.getElementById("apellido").value;
document.getElementById("parrafo").innerHTML="Bienvenido "+nombre+" "+apellido;
}