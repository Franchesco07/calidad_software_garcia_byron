function calcularAntiguedadLibro(
    anioPublicacion,
    anioActual
) {
    const antiguedad = anioActual - anioPublicacion;
    return antiguedad;
}

module.exports = calcularAntiguedadLibro;