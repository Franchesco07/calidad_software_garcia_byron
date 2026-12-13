function calcularCiclosPrestamoDisponibles(ejemplaresDisponibles, ejemplaresPorCiclo) {
    const reservaMinima = 15;
    if (reservaMinima >= ejemplaresDisponibles) {
        return 0;
    }
    const ejemplaresUtilizables = ejemplaresDisponibles - reservaMinima;
    return Math.floor(ejemplaresUtilizables / ejemplaresPorCiclo);
}

module.exports = { calcularCiclosPrestamoDisponibles };