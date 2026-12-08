import { PREGUNTAS_TRIVIA } from "./preguntas.js";
import GestorPuntajes from "./puntajes.js";

export class JuegoTrivia {
  constructor(listaPreguntas = PREGUNTAS_TRIVIA) {
    this.preguntas = listaPreguntas;
    this.gestorPuntajes = new GestorPuntajes();
    this.indiceActual = 0;
    this.finalizado = false;
  }

  iniciar() {
    this.indiceActual = 0;
    this.finalizado = false;
    this.gestorPuntajes.reiniciar(this.preguntas.length);
    return this.obtenerPreguntaActual();
  }

  obtenerPreguntaActual() {
    if (this.finalizado || this.indiceActual >= this.preguntas.length) {
      return null;
    }
    return {
      ...this.preguntas[this.indiceActual],
      numero: this.indiceActual + 1,
      total: this.preguntas.length,
      puntuacionTotal: this.gestorPuntajes.puntuacionTotal
    };
  }

  responder(indiceSeleccionado) {
    const pregunta = this.preguntas[this.indiceActual];
    if (!pregunta || this.finalizado) {
      return null;
    }

    const esCorrecta = indiceSeleccionado === pregunta.respuestaCorrecta;
    const puntuacionTotal = this.gestorPuntajes.registrarRespuesta(
      esCorrecta,
      pregunta.puntos
    );

    return {
      esCorrecta,
      respuestaCorrecta: pregunta.respuestaCorrecta,
      puntosGanados: esCorrecta ? pregunta.puntos : 0,
      puntuacionTotal
    };
  }

  avanzar() {
    this.indiceActual += 1;
    if (this.indiceActual >= this.preguntas.length) {
      this.finalizado = true;
      return {
        finalizado: true,
        resumen: this.gestorPuntajes.obtenerResumen()
      };
    }

    return {
      finalizado: false,
      pregunta: this.obtenerPreguntaActual()
    };
  }
}