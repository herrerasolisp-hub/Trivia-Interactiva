import { JuegoTrivia } from "./juego.js";

const juego = new JuegoTrivia();

const pantallaInicio = document.getElementById("pantalla-inicio");
const pantallaJuego = document.getElementById("pantalla-juego");
const pantallaResultados = document.getElementById("pantalla-resultados");

const btnIniciar = document.getElementById("btn-iniciar");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");

const contadorPregunta = document.getElementById("contador-pregunta");
const valorPregunta = document.getElementById("valor-pregunta");
const puntajeAcumulado = document.getElementById("puntaje-acumulado");
const textoPregunta = document.getElementById("texto-pregunta");
const contenedorOpciones = document.getElementById("contenedor-opciones");
const retroalimentacion = document.getElementById("retroalimentacion");

const puntajeFinal = document.getElementById("puntaje-final");
const aciertosFinal = document.getElementById("aciertos-final");

function mostrarPantalla(pantallaActiva) {
  [pantallaInicio, pantallaJuego, pantallaResultados].forEach((pantalla) => {
    pantalla.classList.add("oculta");
  });
  pantallaActiva.classList.remove("oculta");
}

function renderizarPregunta(datosPregunta) {
  retroalimentacion.textContent = "";
  retroalimentacion.className = "retroalimentacion";
  btnSiguiente.classList.add("oculta");
  contenedorOpciones.innerHTML = "";

  contadorPregunta.textContent = `Pregunta ${datosPregunta.numero} de ${datosPregunta.total}`;
  valorPregunta.textContent = `Valor: ${datosPregunta.puntos} pts`;
  puntajeAcumulado.textContent = `Puntaje total: ${datosPregunta.puntuacionTotal} pts`;
  textoPregunta.textContent = datosPregunta.pregunta;

  datosPregunta.opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn-opcion";
    boton.textContent = opcion;
    boton.addEventListener("click", () => manejarSeleccion(indice, boton));
    contenedorOpciones.appendChild(boton);
  });
}

function manejarSeleccion(indiceSeleccionado, botonClickeado) {
  const botones = contenedorOpciones.querySelectorAll(".btn-opcion");
  botones.forEach((btn) => {
    btn.disabled = true;
  });

  const resultado = juego.responder(indiceSeleccionado);
  if (!resultado) return;

  puntajeAcumulado.textContent = `Puntaje total: ${resultado.puntuacionTotal} pts`;

  if (resultado.esCorrecta) {
    botonClickeado.classList.add("correcta");
    retroalimentacion.textContent = `¡Correcto! Sumaste ${resultado.puntosGanados} puntos.`;
    retroalimentacion.classList.add("exito");
  } else {
    botonClickeado.classList.add("incorrecta");
    botones[resultado.respuestaCorrecta].classList.add("correcta");
    retroalimentacion.textContent = "Respuesta incorrecta. Revisa la opción marcada en verde.";
    retroalimentacion.classList.add("error");
  }

  btnSiguiente.classList.remove("oculta");
}

btnIniciar.addEventListener("click", () => {
  const primeraPregunta = juego.iniciar();
  mostrarPantalla(pantallaJuego);
  renderizarPregunta(primeraPregunta);
});

btnSiguiente.addEventListener("click", () => {
  const estado = juego.avanzar();
  if (estado.finalizado) {
    puntajeFinal.textContent = `${estado.resumen.puntuacionTotal} puntos`;
    aciertosFinal.textContent = `Respondiste correctamente ${estado.resumen.aciertos} de ${estado.resumen.totalPreguntas} preguntas.`;
    mostrarPantalla(pantallaResultados);
  } else {
    renderizarPregunta(estado.pregunta);
  }
});

btnReiniciar.addEventListener("click", () => {
  const primeraPregunta = juego.iniciar();
  mostrarPantalla(pantallaJuego);
  renderizarPregunta(primeraPregunta);
});