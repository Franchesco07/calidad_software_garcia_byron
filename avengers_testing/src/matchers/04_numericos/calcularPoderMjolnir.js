function obtenerEnergia(heroes, nombre) {
    const heroe = heroes.find(heroe => heroe.modelo === nombre)

    return heroe?.energia;
    
}

module.exports = {obtenerEnergia};