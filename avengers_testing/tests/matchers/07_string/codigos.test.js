const { generarCodigoMision, transferirEnergia } = require("../../../src/matchers/07_string/codigos")
describe('Prueba Generar Codigo Mision', () => {

    test('El codigo comienza con hield', () => {
        const resultado = generarCodigoMision('alta', 25)
        console.log(resultado)
        expect(resultado).toMatch(/^shield/);

    })

})
describe('Transferir Energia', () => {

    test('transferir energia correctamente', () => {
        const resultado = transferirEnergia(80,40,20)
        console.log(resultado)
        expect(resultado).toEqual({
            energiaOrigen: 60,
            energiaDestino: 60
        });
    })

    test('Rechaza una transferencia de cero unidades', () => {
        expect(() => {
            transferirEnergia(20,40,30)
        }).toThrow("Energia insuficiente");
    })

    test('Impide susperar la capacidad maxima', () => {
        expect(() =>{
            transferirEnergia(50,90,20)
        }).toThrow("Capacidad maxima superada")
    })

    test('Compruebe el tipo de excepcion', () => {
        expect(() => {
            transferirEnergia(60,90,20)
        }).toThrow(Error)
    })
})