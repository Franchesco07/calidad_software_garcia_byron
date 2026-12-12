const calcularAntiguedadLibro = require("../src/calcularAntiguedadLibro");

test("calcularAntiguedadLibro", () => {
    const antiguedad = calcularAntiguedadLibro(1998, 2026);
    expect(antiguedad).toBe(28);
});