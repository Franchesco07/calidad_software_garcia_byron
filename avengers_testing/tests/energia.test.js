const calcularEnergiaRestante = require("../src/energia")

test('calcularEnergiaRestante', () => {
    const resultado = 
    calcularEnergiaRestante(100,5,15);
    expect(resultado).toBe(50);
});

test('Calcula la energia de una mision normal: ', () => {
    const resultado = calcularEnergiaRestante (100,3,15);
    expect(resultado).toBe(55);
});

test('Calcula la energia mision dificil', () => {
    const resultado = calcularEnergiaRestante(100,5,10);
    expect(resultado).toBe(56);
});