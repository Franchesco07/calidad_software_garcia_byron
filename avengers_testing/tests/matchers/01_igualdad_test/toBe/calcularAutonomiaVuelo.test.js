const { calcularAutonomiaVuelo } =
    require('../../../src/matchers/01_igualdad/toBe/calcularAutonomiaVuelo');
describe('Autonomia de Vuelo', () => {
    test('Calcular Vuelo', () => {
        const energia = 100;
        const consumo = 5;
        const resultado = calcularAutonomiaVuelo(energia, consumo);
        expect(resultado).toBe(17);
    })

    test('Calcular los minutos de vuelo', () => {
        const resultado = calcularAutonomiaVuelo(20, 5);
        expect(resultado).toBe(1);
    })

    test('Calcular los minutos de vuelo con reserva', () => {
        const resultado = calcularAutonomiaVuelo(100, 5);
        expect(resultado).toBe(17);
    })
})