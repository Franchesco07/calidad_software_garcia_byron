const { autorizarCapitanAmerica } = require('../../../../src/matchers/02_booleano/toBeFalsy/autorizarCapitanAmerica');
const {autorizarMision} =
 require('../../../src/matchers/02_booleano/toBeFalsy/autorizarCapitanAmerica');
describe('Autorizar de misión de Capitán America', () => {

    test('Esperar negativa de Autorizacion Capitan America', () => {
        const energia = 60;
        const escudo = 40;

        const resultado = autorizarCapitanAmerica (energia, escudo)
        expect(resultado).toBeFalsy();
    });
});    

