import { Libro } from './Libro.js';

let libros = [];

let actualizarLS = () => {
    localStorage.setItem("biblioteca", JSON.stringify(libros));
}

let id_activo=null;

export let activar_id =(id) => {
    id_activo = id;
}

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
    libros = [];
    return iniciarBiblioteca();
}

export let registrarlibro = (libro) => {
    libros.push(libro);
    actualizarLS();
    return libros;
}

export let recuperarLibro = (id) => {
    return libros.filter(libro => libro.id == id)[0];
}

export let borrarLibro = () => {
    let indice =0;
    for (let i=0; i<libros.length;i++){
        if (libros[i].id != id_activo){
            indice++;
        }else{
            libros.splice(indice, 1);
            actualizarLS();
            return libros;
        }
    }  
}

export let modificarLibro = (libro) => {
    borrarLibro(id_activo);
    return registrarlibro(libro);
}

export let filtrarNombreAutor = (texto) => {
    return libros.filter(libro => libro.titulo.indexOf(texto) != -1 || libro.autor.indexOf(texto) != -1);
}

export let filtrarGenero = (genero) => {
    if (genero == ""){
        return libros;
    }
    return libros.filter(libro => libro.genero == genero);
}
export let filtrarEstado = (estado) => {
    if (estado == "todos"){
        return libros;
    }
    let valor = estado=="SI" ? true : false;
    return libros.filter(libro => libro.leido == valor);
}

export let OrdenarTitulo = () => {
    return libros.sort((a, b)=> a.titulo.localeCompare(b.titulo, "es"));
}
export let OrdenarAutor = () => {
    return libros.sort((a, b)=> a.autor.localeCompare(b.autor, "es"));
}
export let OrdenarAnio = () => {
    return libros.sort((a, b)=> a.anio - b.anio);
}
export let OrdenarGenero = () => {
    return libros.sort((a, b)=> a.genero.localeCompare(b.genero, "es"));
}

export let EstadisticasGeneral = () => {
    return {
        total: libros.length,
        media: libros.reduce((acc, libro) => acc+libro.anio, 0)/libros.length,
        viejo: libros.reduce((acc, libro) => libro.anio > acc.anio ? libro : acc),
        nuevo: libros.reduce((acc, libro) => libro.anio < acc.anio ? libro : acc)
    }
}
export let EstadisticasGenero = () => {
    return {
        novela: libros.filter(libro=> libro.genero=="Novela").length,
        sifi: libros.filter(libro=> libro.genero=="Ciencia ficción").length,
        misterio: libros.filter(libro=> libro.genero=="Misterio").length,
        otros: libros.filter(libro=> libro.genero=="Otros").length,
        fantasia: libros.filter(libro=> libro.genero=="Fantasía").length,
        tech: libros.filter(libro=> libro.genero=="Tecnología").length
    }
}

export let EstadisticasLectura = () => {
    return {
        leidos: libros.filter(libro=> libro.leido).length,
        pdte: libros.filter(libro=> !libro.leido).length,
        pctaje: (libros.filter(libro=> libro.leido).length/libros.length)*100,
    }
}