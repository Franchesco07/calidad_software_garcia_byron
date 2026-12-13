function obtenerEjemplares(catalogo, codigo) {
    const libro = catalogo.find(item => item.codigo === codigo);

    return libro?.ejemplares;
}

module.exports = { obtenerEjemplares };