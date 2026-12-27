export class Mascota {
    static cont = 0;

    constructor(nombre, especie, raza, edad, fechaIngreso, estado, vacunada) {
        this.id = Mascota.cont++;
        this.nombre = nombre;
        this.especie = especie;
        this.raza = raza;
        this.edad = Number(edad);
        this.fechaIngreso = fechaIngreso;
        this.estado = estado;
        this.vacunada = vacunada;
    }
}
