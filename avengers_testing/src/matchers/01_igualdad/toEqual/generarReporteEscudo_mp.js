function generarReporteCobertura(montoInicial, porcentajeCobertura) {
    const montoCubierto = montoInicial * (porcentajeCobertura / 100);
    const montoFinal = montoInicial - montoCubierto;

    return {
        montoInicial,
        porcentajeCobertura,
        montoCubierto,
        montoFinal
    };
}

module.exports = { generarReporteCobertura };