const { generarReporteEscudo } = require('../../../src/matchers/toEqual/generarReporteEscudo');
describe('generarReporteEscudo', () => {
    test('Calculo el daño absorbido y restante', () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 30;

        const resultado = generarReporteEscudo(danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido: 30,
            danioFinal: 70
        });
    });
});