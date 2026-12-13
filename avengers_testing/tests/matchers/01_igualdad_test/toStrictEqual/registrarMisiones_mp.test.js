const { registrarGestionBiblioteca } =
    require('../../../src/matchers/01_igualdad/toStrictEqual/registrarGestionBiblioteca');

describe('registrarGestionBiblioteca', () => {
    test('Registrar una gestión con los datos proporcionados', () => {
        const titulo = 'gestion de prueba';
        const complejidad = 5;
        const descripcion = 'Descripción de la gestión de prueba';
        const resultado = registrarGestionBiblioteca(titulo, complejidad, descripcion);
        expect(resultado).toStrictEqual({
            titulo: 'gestion de prueba',
            complejidad: 5,
            descripcion: 'Descripción de la gestión de prueba',
            completada: false,
            puntosGestion: 500
        });
    });
});