const { obtenerEjemplares } = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEjemplares');

describe('Prueba de buscar libro en catálogo', () => {
    test('Buscar y mostrar ejemplares undefined cuando el código no existe', () => {
        const catalogo = [
            { titulo: "Fundamentos de Bases de Datos", codigo: 'X35', ejemplares: 80 },
            { titulo: "Arquitectura de Software", codigo: 'z54', ejemplares: 70 },
            { titulo: "Algoritmos y Estructuras", codigo: 'X75', ejemplares: 80 }
        ];

        const codigoBuscado = 'X99';
        const resultado = obtenerEjemplares(catalogo, codigoBuscado);
        expect(resultado).toBeUndefined();
    });

    test('Buscar y mostrar ejemplares defined cuando el código existe', () => {
        const catalogo = [
            { titulo: "Fundamentos de Bases de Datos", codigo: 'X35', ejemplares: 80 },
            { titulo: "Arquitectura de Software", codigo: 'z54', ejemplares: 70 },
            { titulo: "Algoritmos y Estructuras", codigo: 'X75', ejemplares: 80 }
        ];

        const codigoBuscado = 'X35';
        const resultado = obtenerEjemplares(catalogo, codigoBuscado);
        expect(resultado).toBeDefined();
    });
});