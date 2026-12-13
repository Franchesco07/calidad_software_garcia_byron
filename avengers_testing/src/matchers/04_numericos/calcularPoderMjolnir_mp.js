function calcularPuntajeCirculacion(ejemplaresBase, cantidadPrestamos, hayAltaDemanda) {
    let puntaje = ejemplaresBase + cantidadPrestamos * 25;
    if (hayAltaDemanda) {
        puntaje *= 1.5;
    }
    return puntaje;
}

function calcularTotalEjemplaresSecciones(
    seccionPrincipal,
    seccionSecundaria,
    seccionAuxiliar
) {
    return seccionPrincipal +
        seccionSecundaria +
        seccionAuxiliar;
}

function procesarLecturaInventario(lectura) {
    return Number(lectura);
}

module.exports = {
    calcularPuntajeCirculacion,
    calcularTotalEjemplaresSecciones,
    procesarLecturaInventario
};