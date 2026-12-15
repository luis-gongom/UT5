export class Libro {
  static cont = 0;
  constructor(titulo, autor, isbn, anio, genero, leido) {
    this.id = Libro.cont++;
    this.titulo = titulo;
    this.autor = autor;
    this.isbn = isbn;
    this.anio = Number(anio);
    this.genero = genero;
    this.leido = leido;
  }
}