let elementos = ["Programación", "Base de datos", "Sistemas Informáticos", "Entornos de Desarrollo", "Lenguaje de marcas", "Acceso a datos", "Desarrollo web en entorno cliente", "Desarrollo web en entorno servidor", "Inglés", "Empresa e iniciativa emprendedora"];
document.getElementById("boton").addEventListener("click", () => {
    event.preventDefault();
    let valor = document.getElementById("elemento").value;
    if (elementos.includes(valor)) {
        document.getElementById("lista").innerHTML+="<li>"+document.getElementById("elemento").value+"</li>";
    }else{
        alert("El elemento introducido no se encuentra en el array");
    }
    document.getElementById("elemento").value="";   
});
   