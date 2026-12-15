import { Libro } from './Libro.js';

const libros = [];

export let iniciarBiblioteca = () => {
    if (localStorage.getItem("biblioteca") == null){
        libros.push(new Libro('El nombre del viento', 'Patrick Rothfuss', '9788401352836', 2007, 'Fantasía', true));
        libros.push(new Libro('1984', 'George Orwell', '9788499890944', 1949, 'Ciencia ficción', true));
        libros.push(new Libro('El código Da Vinci','Dan Brown','9788408172179', 2003, 'Misterio', false));
        libros.push(new Libro('Clean Code', 'Robert C. Martin', '9780132350884', 2008, 'Tecnología', false));
        localStorage.setItem("biblioteca", JSON.stringify(libros));
    }else{
        JSON.parse(localStorage.getItem("biblioteca")).forEach(libro => {
            libros.push(new Libro(libro.titulo, libro.autor, libro.isbn, libro.anio, libro.genero, libro.leido));    
        });
    }
    return libros;
}

export let restablecerBiblioteca = () => {
    localStorage.removeItem("biblioteca");
    iniciarBiblioteca();
}