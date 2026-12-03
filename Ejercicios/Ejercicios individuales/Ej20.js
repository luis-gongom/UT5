document.getElementById("sum").addEventListener("click", () => {
    document.getElementById("resultado").innerHTML=Number(document.getElementById("num1").value)+Number(document.getElementById("num2").value);
});
document.getElementById("res").addEventListener("click", () => {
    document.getElementById("resultado").innerHTML=Number(document.getElementById("num1").value)-Number(document.getElementById("num2").value);
});
document.getElementById("mul").addEventListener("click", () => {
    document.getElementById("resultado").innerHTML=Number(document.getElementById("num1").value)*Number(document.getElementById("num2").value);
});
document.getElementById("div").addEventListener("click", () => {
    document.getElementById("resultado").innerHTML=Number(document.getElementById("num1").value)/Number(document.getElementById("num2").value);
});