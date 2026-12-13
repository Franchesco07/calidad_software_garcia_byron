const { buscarLibro } = require("../../../../src/matchers/03_existencia/toBeNull/buscar_libro");

describe('Prueba de buscar libro', () => {
    test('Buscar libro que devuelva null', () => {
        const librosAEvaluar = [
            { titulo: "Fundamentos de Bases de Datos", codigo: 'X35', ejemplares: 40 },
            { titulo: "Arquitectura de Software", codigo: 'Z46', ejemplares: 70 },
            { titulo: "Algoritmos y Estructuras", codigo: '122x', ejemplares: 60 }
        ];
        const codigoABuscar = 'X31';
        const resultado = buscarLibro(librosAEvaluar, codigoABuscar);
        expect(resultado).toBeNull();
    });
});