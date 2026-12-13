const { autorizarCirculacionEspecial } =
    require('../../../src/matchers/02_booleano/toBeTruthy/autorizarCirculacionEspecial');

describe('Autorizar circulación especial en biblioteca', () => {
    test('Debería autorizar la circulación si los ejemplares disponibles y el nivel de cumplimiento son mayores o iguales a 50 y no está bloqueado', () => {
        const ejemplaresDisponibles = 60;
        const nivelCumplimiento = 60;
        const bloqueado = false;
        const resultado = autorizarCirculacionEspecial(ejemplaresDisponibles, nivelCumplimiento, bloqueado);
        expect(resultado).toBeTruthy();
    });
});