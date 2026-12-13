const {
    obtenerLibrosDisponibles,
    obtenerObjetosLibrosDisponibles
} = require("../../../src/matchers/05_arreglos/catalogo");

describe('Prueba obtener libro disponible', () => {

    test('Incluye Ingeniería de Software entre los libros disponibles', () => {
        const catalogo = [
            { titulo: "Ingeniería de Software", ejemplares: 90, prestado: false },
            { titulo: "Redes de Computadoras", ejemplares: 80, prestado: true },
            { titulo: "Sistemas Operativos", ejemplares: 70, prestado: false }
        ];
        const resultado = obtenerLibrosDisponibles(catalogo);
        console.log(resultado);
        expect(resultado).toContain('Ingeniería de Software');
    });

    test('Incluye el objeto de Ingeniería de Software entre los libros disponibles', () => {
        const catalogo = [
            { titulo: "Ingeniería de Software", ejemplares: 90, prestado: false },
            { titulo: "Redes de Computadoras", ejemplares: 80, prestado: true },
            { titulo: "Sistemas Operativos", ejemplares: 70, prestado: false }
        ];
        const resultado = obtenerObjetosLibrosDisponibles(catalogo);
        console.log(resultado);
        expect(resultado).toContainEqual({
            titulo: 'Ingeniería de Software',
            ejemplares: 90,
            prestado: false
        });
    });

    test('Determinar el tamaño del arreglo de libros disponibles', () => {
        const catalogo = [
            { titulo: "Ingeniería de Software", ejemplares: 90, prestado: false },
            { titulo: "Redes de Computadoras", ejemplares: 80, prestado: true },
            { titulo: "Sistemas Operativos", ejemplares: 70, prestado: false }
        ];
        const resultado = obtenerObjetosLibrosDisponibles(catalogo);
        console.log(resultado);
        expect(resultado).toHaveLength(2);
    });

});