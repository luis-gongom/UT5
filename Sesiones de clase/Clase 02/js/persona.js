export class Persona {
    constructor (nombre, edad, email, pais, apto){
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.pais = pais;
        this. apto = apto
    }
    mostrar () {
        return this.nombre+" - "+this.edad+" - "+this.email+" - "+this.pais+" - "+this.apto;
    }

}