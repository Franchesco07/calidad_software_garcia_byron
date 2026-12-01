function calcularEnergiaRestante(
    energiaInicial,
    cantidadDisparos,
    consumoPorDisparo) {
        const energiaComsumida = cantidadDisparos * consumoPorDisparo
        const energiaRestante = energiaInicial - energiaComsumida
        return energiaRestante;

}
module.exports = (calcularEnergiaRestante);