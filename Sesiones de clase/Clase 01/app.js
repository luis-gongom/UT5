let saludar = (nombre) => {
    alert("HOLA "+nombre);
}
document.getElementById("ejercicio-contenedor").addEventListener("click", function (){
    console.log("Has pulsado el div");

});
document.getElementById("boton").addEventListener("click", function() {
    alert("HAS HECHO CLICK");
    saludar(document.getElementById("texto").value);
});

document.getElementById("texto").addEventListener("input", function(){
    console.log(this.value);
});
document.getElementById("texto").addEventListener("focusout", function(){
    if(this.value.length ==0 ){
        alert("HAS DEJADO EL TEXTO VACIO");
    }
});

document.getElementById("texto2").addEventListener("change", function(){
    console.log(this.value);
});
    document.getElementById("apto").addEventListener("change", function(){
    console.log(this.checked);
});

document.getElementById("pais").addEventListener("change", function () {
    console.log(this.value);
});
document.getElementById("pais").addEventListener("focusout", function () {
    console.log(this.value);
});

document.getElementById("formulario").addEventListener("submit", function (event) {
    if (document.getElementById("nombre").value.length != 0){
        alert("Enviado");
    }else{
        event.preventDefault();
        alert("NO SE DEBE ENVIAR");
    }
});
