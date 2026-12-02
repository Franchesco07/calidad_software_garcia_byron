function autorizarMision(energia,controlEmocional, lesionado) {
    return energia >= 50 && controlEmocional >= 50 && !lesionado;
}

module.exports = {autorizarMision};