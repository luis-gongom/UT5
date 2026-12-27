import { Mascota } from './Mascota.js';

let mascotas = [];

let actualizarLS = () => {
    localStorage.setItem("mascotasProtectora", JSON.stringify(mascotas));
}

let id_activo=null;

export let activar_id =(id) => {
    id_activo = id;
}

export let iniciarProtectora = () => {
    let mascotasGuardadas = localStorage.getItem("mascotasProtectora");

    if (mascotasGuardadas == null){
        mascotas.push(new Mascota('Luna', 'Perro', 'Labrador', 3, '2026-01-15', 'En acogida', true));
        mascotas.push(new Mascota('Milo', 'Gato', 'Europeo común', 1, '2026-02-10', 'En proceso de adopción', true));
        mascotas.push(new Mascota('Nala', 'Perro', 'Pastor alemán', 5, '2025-11-20', 'Adoptada', true));
        mascotas.push(new Mascota('Coco', 'Conejo', 'Enano', 2, '2026-03-05', 'En acogida', false));
        actualizarLS();
    }else{
        JSON.parse(mascotasGuardadas).forEach(mascota => {
            mascotas.push(new Mascota(
                mascota.nombre,
                mascota.especie,
                mascota.raza,
                mascota.edad,
                mascota.fechaIngreso,
                mascota.estado,
                mascota.vacunada
            ));
        });
    }
    return mascotas;
}

export let restablecerProtectora = () => {
    localStorage.removeItem("mascotasProtectora");
    mascotas = [];
    Mascota.cont = 0;
    return iniciarProtectora();
}

export let registrarMascota = (mascota) => {
    mascotas.push(mascota);
    actualizarLS();
    return mascotas;
}

export let recuperarMascota = (id) => {
    return mascotas.filter(mascota => mascota.id == id)[0];
}

export let borrarMascota = () => {
    let indice = 0;
    for (let i=0; i<mascotas.length;i++){
        if (mascotas[i].id != id_activo){
            indice++;
        }else{
            mascotas.splice(indice, 1);
            actualizarLS();
            return mascotas;
        }
    }
}

export let modificarMascota = (mascota) => {
    borrarMascota(id_activo);
    return registrarMascota(mascota);
}

export let filtrarNombreRaza = (texto) => {
    let busqueda = texto.toLowerCase();
    return mascotas.filter(mascota =>
        mascota.nombre.toLowerCase().includes(busqueda) ||
        mascota.raza.toLowerCase().includes(busqueda)
    );
}

export let filtrarEspecie = (especie) => {
    if (especie == ""){
        return mascotas;
    }
    return mascotas.filter(mascota => mascota.especie == especie);
}

export let filtrarEstado = (estado) => {
    if (estado == ""){
        return mascotas;
    }
    return mascotas.filter(mascota => mascota.estado == estado);
}

export let filtrarVacunacion = (vacunacion) => {
    if (vacunacion == "todos"){
        return mascotas;
    }
    let valor = vacunacion=="true" ? true : false;
    return mascotas.filter(mascota => mascota.vacunada == valor);
}

export let OrdenarNombre = () => {
    return mascotas.sort((a, b)=> a.nombre.localeCompare(b.nombre, "es"));
}
export let OrdenarEspecie = () => {
    return mascotas.sort((a, b)=> a.especie.localeCompare(b.especie, "es"));
}
export let OrdenarEdad = () => {
    return mascotas.sort((a, b)=> a.edad - b.edad);
}
export let OrdenarFechaIngreso = () => {
    return mascotas.sort((a, b)=> a.fechaIngreso.localeCompare(b.fechaIngreso));
}
export let OrdenarEstado = () => {
    return mascotas.sort((a, b)=> a.estado.localeCompare(b.estado, "es"));
}

export let EstadisticasGeneral = () => {
    if (mascotas.length == 0){
        return { total: 0, media: 0, mayores: [], menores: [] };
    }

    let edadMayor = Math.max(...mascotas.map(mascota => mascota.edad));
    let edadMenor = Math.min(...mascotas.map(mascota => mascota.edad));

    return {
        total: mascotas.length,
        media: (mascotas.reduce((acc, mascota) => acc+mascota.edad, 0)/mascotas.length).toFixed(2),
        mayores: mascotas.filter(mascota => mascota.edad == edadMayor),
        menores: mascotas.filter(mascota => mascota.edad == edadMenor)
    }
}

export let EstadisticasEspecie = () => {
    return {
        perros: mascotas.filter(mascota=> mascota.especie=="Perro").length,
        gatos: mascotas.filter(mascota=> mascota.especie=="Gato").length,
        conejos: mascotas.filter(mascota=> mascota.especie=="Conejo").length,
        aves: mascotas.filter(mascota=> mascota.especie=="Ave").length,
        otros: mascotas.filter(mascota=> mascota.especie=="Otros").length
    }
}

export let EstadisticasEstado = () => {
    return {
        acogida: mascotas.filter(mascota=> mascota.estado=="En acogida").length,
        adopcion: mascotas.filter(mascota=> mascota.estado=="En proceso de adopción").length,
        adoptadas: mascotas.filter(mascota=> mascota.estado=="Adoptada").length
    }
}

export let EstadisticasVacunacion = () => {
    let vacunadas = mascotas.filter(mascota=> mascota.vacunada).length;

    return {
        vacunadas: vacunadas,
        sinVacunar: mascotas.filter(mascota=> !mascota.vacunada).length,
        pctaje: mascotas.length == 0 ? 0 : (vacunadas/mascotas.length)*100,
    }
}
