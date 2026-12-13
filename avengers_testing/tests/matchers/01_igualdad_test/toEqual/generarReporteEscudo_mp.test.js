const { generarReporteCobertura } = require('../../../src/matchers/01_igualdad/toEqual/generarReporteCobertura');

describe('generarReporteCobertura', () => {
    test('Calculo el monto cubierto y restante', () => {
        const montoInicial = 100;
        const porcentajeCobertura = 30;

        const resultado = generarReporteCobertura(montoInicial, porcentajeCobertura);
        expect(resultado).toEqual({
            montoInicial,
            porcentajeCobertura,
            montoCubierto: 30,
            montoFinal: 70
        });
    });
});