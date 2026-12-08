const { registrarMisiones } = 
require('../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones');
describe('registrarMisiones', () => {
    test('Registrar una misión con los datos proporcionados', () => {
        const nombre = 'mision de prueba';
        const dificultad = 5;
        const descripcion = 'Descripción de la misión de prueba';
        const resultado = registrarMisiones(nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: "mision de prueba",
            dificultad: 5,
            descripcion: "descripción de la misión de prueba",
            completada: false,
            recompensa: 500
        });
    });
}); 