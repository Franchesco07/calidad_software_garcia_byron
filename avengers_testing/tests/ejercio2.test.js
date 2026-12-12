const calcularEdad = requiere ("../src/ejercicio2")

test('calcularEdad', () => {
    const edad =
    calcularEdad(1998,2026);
    expect(edad).toBe(28)
});