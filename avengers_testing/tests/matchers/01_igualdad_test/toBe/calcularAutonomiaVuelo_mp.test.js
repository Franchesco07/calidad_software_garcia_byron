const { calcularCiclosPrestamoDisponibles } =
    require('../../../src/matchers/01_igualdad/toBe/calcularCiclosPrestamoDisponibles');

describe('Ciclos de préstamo disponibles', () => {
    test('Calcular ciclos estándar', () => {
        const ejemplares = 100;
        const porCiclo = 5;
        const resultado = calcularCiclosPrestamoDisponibles(ejemplares, porCiclo);
        expect(resultado).toBe(17);
    });

    test('Calcular ciclos con inventario ajustado', () => {
        const resultado = calcularCiclosPrestamoDisponibles(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calcular ciclos respetando reserva mínima', () => {
        const resultado = calcularCiclosPrestamoDisponibles(100, 5);
        expect(resultado).toBe(17);
    });
});