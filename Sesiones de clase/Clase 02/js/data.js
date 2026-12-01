let personas = [];

export let cargarPersona =(persona) => {
    personas.push(persona);
    return personas;
}
export let obeterPersonas = () => {
    return personas;
}

export let filtarPorNacionalidad = (pais) => {
    return personas.filter(persona => persona.pais == pais);
}