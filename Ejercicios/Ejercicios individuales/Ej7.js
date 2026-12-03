document.getElementById("checkbox").addEventListener("change", () => {
    if(document.getElementById("checkbox").checked){
        document.getElementById("marcado").innerHTML="Si marcado";
    }else{
        document.getElementById("marcado").innerHTML="No marcado";
    }
});