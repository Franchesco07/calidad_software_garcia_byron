const {autorizarMision} =
 require('../../../src/matchers/02_booleano/toBetruthy/autorizarMision');
describe('Autorizar Mision', () => {
    test('Debería autorizar la misión si la energía y el control emocional son mayores o iguales a 50 y no está lesionado', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMision(energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});    

