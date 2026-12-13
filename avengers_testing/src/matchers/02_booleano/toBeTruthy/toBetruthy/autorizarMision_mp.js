function autorizarCirculacionEspecial(ejemplaresDisponibles, nivelCumplimiento, bloqueado) {
    return ejemplaresDisponibles >= 50 && nivelCumplimiento >= 50 && !bloqueado;
}

module.exports = { autorizarCirculacionEspecial };