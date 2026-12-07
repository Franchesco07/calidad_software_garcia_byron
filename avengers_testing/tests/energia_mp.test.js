const calcularEjemplaresRestantes = require("../src/calcularEjemplaresRestantes");

test("calcularEjemplaresRestantes", () => {
    const resultado = calcularEjemplaresRestantes(100, 5, 15);
    expect(resultado).toBe(25);
});

test("Calcula los ejemplares tras una jornada normal de préstamos: ", () => {
    const resultado = calcularEjemplaresRestantes(100, 3, 15);
    expect(resultado).toBe(55);
});

test("Calcula los ejemplares tras una jornada de alta demanda", () => {
    const resultado = calcularEjemplaresRestantes(100, 5, 10);
    expect(resultado).toBe(50);
});