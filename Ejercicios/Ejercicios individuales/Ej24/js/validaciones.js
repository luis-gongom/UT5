export const validar_entrada_texto = (texto) => {
    let regex = /^\p{Script=Latin}+(?:[ '\-]\p{Script=Latin}+)*$/u;
    if (regex.test(texto)) {
        return true;
    } else {
        return false;
    }

}