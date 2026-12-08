// Clase exportada por defecto para administrar el puntaje del jugador
class GestorPuntajes {
  constructor() {
    this.puntuacionTotal = 0;
    this.aciertos = 0;
    this.totalPreguntas = 0;
  }

  reiniciar(totalPreguntas) {
    this.puntuacionTotal = 0;
    this.aciertos = 0;
    this.totalPreguntas = totalPreguntas;
  }

  registrarRespuesta(esCorrecta, puntosPregunta) {
    if (esCorrecta) {
      this.puntuacionTotal += puntosPregunta;
      this.aciertos += 1;
    }
    return this.puntuacionTotal;
  }

  obtenerResumen() {
    return {
      puntuacionTotal: this.puntuacionTotal,
      aciertos: this.aciertos,
      totalPreguntas: this.totalPreguntas
    };
  }
}

export default GestorPuntajes;