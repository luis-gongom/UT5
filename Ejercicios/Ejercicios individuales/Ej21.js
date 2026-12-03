document.getElementById("boton").addEventListener("click", () => {
    event.preventDefault();
    document.getElementById("lista").innerHTML+="<li>"+document.getElementById("elemento").value+"</li>";
    document.getElementById("elemento").value="";   
});
   