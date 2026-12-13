const { generarFichaLibro } = require("../../../src/matchers/06_objetos/fichaLibro");

describe('Prueba generar ficha libro', () => {

    test('Contiene la propiedad codigo', () => {
        const resultado = generarFichaLibro('LIB-85', 99);
        console.log(resultado);
        expect(resultado).toHaveProperty('codigo');
    });

    test('Comprobar los servicios por valores de las propiedades', () => {
        const resultado = generarFichaLibro('LIB-85', 90);
        console.log(resultado);
        expect(resultado).toMatchObject({
            estado: 'DISPONIBLE',
            servicios: {
                prestamoDomicilio: true
            }
        });
    });

});