document.getElementById("formulario").addEventListener("submit", () => {
    event.preventDefault();
    if(es_primo(document.getElementById("numero").value)) 
        alert("Gracias por rellenar el formulario.");
    else
        alert("El número introducido no es primo.");
});
let es_primo = (num) => {
if(num < 2) 
    return false;
for(let i = 2; i <= Math.sqrt(num); i++) {
    if(num % i === 0) 
        return false;
}
return true;
}