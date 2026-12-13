function buscarLibro(catalogo, codigo) {
    const libro = catalogo.find(elemento => elemento.codigo === codigo);

    return libro || null;
}

module.exports = { buscarLibro };