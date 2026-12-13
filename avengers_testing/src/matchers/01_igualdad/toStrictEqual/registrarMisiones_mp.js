function registrarGestionBiblioteca(titulo, complejidad, descripcion) {
    return {
        titulo: titulo,
        complejidad: complejidad,
        descripcion: descripcion,
        completada: false,
        puntosGestion: complejidad * 100,
    };
}

module.exports = { registrarGestionBiblioteca };