export class Participante {
    constructor(nombre, apellido, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad
    }
    getNombre() {
        return this.nombre;
    }
    getApellido() {
        return this.apellido;
    }   
    getEdad() {
        return this.edad;
    }
}