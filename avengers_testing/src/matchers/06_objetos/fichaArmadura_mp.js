function generarFichaLibro(codigo, ejemplares) {
    return {
        codigo,
        ejemplares,
        servicios: {
            prestamoDomicilio: ejemplares >= 10,
            consultaSala: ejemplares >= 20,
            prestamoInterbibliotecario: ejemplares > 40
        },
        estado: ejemplares >= 50 ? 'DISPONIBLE' : 'REPOSICION'
    };
}

module.exports = {
    generarFichaLibro
};