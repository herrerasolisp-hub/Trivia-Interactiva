// Exportación nombrada con el banco de preguntas de la trivia
export const PREGUNTAS_TRIVIA = [
  {
    id: 1,
    categoria: "Módulos JS",
    pregunta: "¿Qué palabra clave se utiliza para traer un valor exportado desde otro módulo?",
    opciones: ["require", "import", "include", "fetch"],
    respuestaCorrecta: 1,
    puntos: 100
  },
  {
    id: 2,
    categoria: "Exportaciones",
    pregunta: "¿Cuántas exportaciones por defecto (export default) puede tener un módulo?",
    opciones: ["Solo una", "Hasta dos", "Las que sean necesarias", "Ninguna"],
    respuestaCorrecta: 0,
    puntos: 150
  },
  {
    id: 3,
    categoria: "HTML y Módulos",
    pregunta: "¿Qué atributo necesita la etiqueta <script> para funcionar como módulo ES?",
    opciones: ["async", "defer", "type=\"module\"", "crossorigin"],
    respuestaCorrecta: 2,
    puntos: 100
  },
  {
    id: 4,
    categoria: "Alcance",
    pregunta: "¿Qué ocurre con las variables declaradas dentro de un módulo si no se exportan?",
    opciones: [
      "Se vuelven globales en window",
      "Permanecen encapsuladas en el módulo",
      "Generan error de sintaxis",
      "Se eliminan al cargar la página"
    ],
    respuestaCorrecta: 1,
    puntos: 150
  },
  {
    id: 5,
    categoria: "Buenas prácticas",
    pregunta: "¿Cuál es una ventaja clave de dividir la lógica en módulos?",
    opciones: [
      "Evitar escribir CSS",
      "Facilitar el mantenimiento y la reutilización",
      "Reemplazar el DOM",
      "Omitir pruebas en el navegador"
    ],
    respuestaCorrecta: 1,
    puntos: 200
  }
];