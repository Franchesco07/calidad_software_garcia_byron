const {recargarEnergia} = require('../src/recargarEnergia')

test('recargar Energía', () => {
    const resultado = recargarEnergia(15,5)
    expect(resultado).toBe(20)
})

test('recargar energia baja', () => {
    const resultado = recargarEnergia(20,10)
    expect(resultado).toBe(30)
})