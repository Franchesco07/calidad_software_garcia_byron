const {
    obtenerEjemplares,
    calcularPuntajeCirculacion,
    calcularTotalEjemplaresSecciones,
    procesarLecturaInventario
} = require('../../../src/matchers/04_numericos/calcularPuntajeCirculacion');

describe('Prueba de mayor del puntaje de circulación', () => {

    test('Prueba mayor que', () => {
        const resultado = calcularPuntajeCirculacion(100, 4, true);

        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(300);
    });

    test('Prueba menor que', () => {
        const resultado = calcularPuntajeCirculacion(20, 4, true);

        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);
    });

});

describe('Total de ejemplares en secciones', () => {

    test('Prueba de valor cercano', () => {
        const resultado = calcularTotalEjemplaresSecciones(0.1, 0.2, 0.3);

        expect(resultado).toBeCloseTo(0.6, 5);
    });

});

describe('Procesar lectura de inventario', () => {

    test('Recibir número', () => {
        const resultado = procesarLecturaInventario("20.5");

        expect(resultado).toBe(20.5);
    });

    test('Recibir NaN', () => {
        const resultado = procesarLecturaInventario("Error_Lector");

        expect(resultado).toBeNaN();
    });

});