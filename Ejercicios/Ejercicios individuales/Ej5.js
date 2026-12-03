let color_aleatorio = () => {
let r = Math.floor(Math.random() * 256);
let g = Math.floor(Math.random() * 256);
let b = Math.floor(Math.random() * 256);
return `rgb(${r},${g},${b})`;
}   

document.getElementById("boton").addEventListener("click", () => {
    let els = document.getElementsByTagName("body");
    els[0].style.backgroundColor = color_aleatorio();

});

