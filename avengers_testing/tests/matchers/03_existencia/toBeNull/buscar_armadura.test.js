const { buscarArmadura } = require("../../../../src/matchers/03_existencia/toBeNull/buscar_armadura")
describe('Prueba de Buscar armadura', () => {

    test('Buscar armadura que devuelva null', () => {
        const armadurasAEvaluar = [
            {nombre: "Ironman", modelo: 'X35', energia: 40},
            {nombre: "Thor", modelo: 'Z46', energia: 70},
            {nombre: "Loky", modelo: '122x', energia: 60}
        ]
        const modeloABuscar ='X31';
        const resultado = buscarArmadura(armadurasAEvaluar, modeloABuscar)
        expect (resultado).toBeNull();
    });
});