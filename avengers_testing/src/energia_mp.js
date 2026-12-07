function calcularEjemplaresRestantes(
    ejemplaresIniciales,
    cantidadPrestamos,
    ejemplaresPorPrestamo
) {
    const ejemplaresPrestados = cantidadPrestamos * ejemplaresPorPrestamo;
    const ejemplaresRestantes = ejemplaresIniciales - ejemplaresPrestados;
    return ejemplaresRestantes;
}

module.exports = calcularEjemplaresRestantes;