function autorizarPrestamoLote(ejemplaresDisponibles, reservaSeguridad) {
    return ejemplaresDisponibles >= 50 && reservaSeguridad >= 50;
}

module.exports = { autorizarPrestamoLote };