const { generarFichaArmadura } = require("../../../src/matchers/06_objetos/fichaArmadura")
describe('Prueba generar ficha armadura', () => {

    test('Contiene la propiedad anterior', () => {
        const resultado = generarFichaArmadura('Mark-85', 99);
        // resultado
        console.log(resultado)
        expect(resultado).toHaveProperty('modelo');
    })

    test('Comprobar los sistemas por valores de las prtopiedades', () => {
        const resultado = generarFichaArmadura('Mark-85', 90)
        console.log(resultado)
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                sistemas: {
                    vuelo: true
                }
            }
        )

    })


})