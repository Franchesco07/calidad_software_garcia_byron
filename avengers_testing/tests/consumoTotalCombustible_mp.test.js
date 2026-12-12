const { costoTotalLibros } = require('../src/costoTotalLibros');

test('Costo total de libros', () => {
    const resultado = costoTotalLibros(1, 1, 1);
    expect(resultado).toBe(2);
});