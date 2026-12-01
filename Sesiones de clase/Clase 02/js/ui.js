export let mostar_personas = (mensaje, personas) => {
    let div = document.getElementById("listados");
    div.innerHTML="<h2>"+mensaje+"<h2>";
    div.innerHTML+="<ul>";
    personas.forEach(per => {
        div.innerHTML+="<li>"+per.mostrar()+"</li>";
    });
    div.innerHTML+="</ul>";
}