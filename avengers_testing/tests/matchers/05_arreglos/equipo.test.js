const {obtenerHeroeDisponibles, obtenerObjetoHeroesDisponibles} = require("../../../src/matchers/05_arreglos/equipo")
describe('Prueba obtener heroe disponible', () => {

    test('Incluye Thor entre los heroes dispoibles', () => {
        const heroes = [
            {nombre: "Thor", energia: 90, ocupado: false},
            {nombre: "Hulk", energia: 80, ocupado: true},
            {nombre: "Iron man", energia: 70, ocupado: false}
        ]
        const resultado = obtenerHeroeDisponibles(heroes);
        // resultado
        console.log(resultado)
        expect(resultado).toContain('Thor')
    })

    test('Incluye Thor entre los heroes dispoibles', () => {
        const heroes = [
            {nombre: "Thor", energia: 90, ocupado: false},
            {nombre: "Hulk", energia: 80, ocupado: true},
            {nombre: "Iron man", energia: 70, ocupado: false}
        ]
        const resultado =obtenerObjetoHeroesDisponibles(heroes);
        // resultado
        console.log(resultado)
        expect(resultado).toContainEqual({nombre: 'Thor', energia: 90, ocupado: false});
    })

    test('Determinar el tamaño del arreglo', () => {
        const heroes = [
            {nombre: "Thor", energia: 90, ocupado: false},
            {nombre: "Hulk", energia: 80, ocupado: true},
            {nombre: "Iron man", energia: 70, ocupado: false}
        ]
        const resultado =obtenerObjetoHeroesDisponibles(heroes);
        // resultado
        console.log(resultado)
        expect(resultado).toHaveLength(2);
    })
})