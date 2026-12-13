function obtenerLibrosDisponibles(catalogo) {
    return catalogo
        .filter(libro => libro.ejemplares >= 50 && !libro.prestado)
        .map(libro => libro.titulo);
}

function obtenerObjetosLibrosDisponibles(catalogo) {
    return catalogo.filter(
        libro => libro.ejemplares >= 50 && !libro.prestado
    );
}

module.exports = {
    obtenerLibrosDisponibles,
    obtenerObjetosLibrosDisponibles
};