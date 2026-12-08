# Trivia Interactiva

Aplicación web de trivia desarrollada con JavaScript modular (`import` y `export`), HTML5 y CSS3.

## Descripción del proyecto
El proyecto presenta una trivia interactiva con instrucciones claras, puntuación individual por pregunta y cálculo acumulado de puntos hasta finalizar la partida. La lógica está separada en módulos independientes para facilitar su mantenimiento y depuración.

## Estructura del código
- `index.html`: Estructura principal de las vistas de inicio, preguntas y resultados.
- `styles.css`: Estilos visuales y estados de interacción de la interfaz.
- `src/preguntas.js`: Banco de preguntas con opciones, respuesta correcta y valor en puntos (exportación nombrada).
- `src/puntajes.js`: Clase para calcular, acumular y resumir el puntaje del jugador (exportación por defecto).
- `src/juego.js`: Control del flujo de la partida, evaluación de respuestas y avance de preguntas.
- `src/index.js`: Conexión entre la lógica del juego y los elementos del DOM.
- `assets/`: Carpeta reservada para recursos adicionales del proyecto.

## Instrucciones para ejecutar el proyecto
1. Clona o descarga el repositorio `Trivia-Interactiva`.
2. Abre la carpeta del proyecto en tu editor (por ejemplo, Visual Studio Code).
3. Ejecuta `index.html` mediante un servidor local (como Live Server) o accede a través de GitHub Pages para que los módulos ES carguen sin restricciones.

## Tareas realizadas (desarrollo individual)
- **Preguntas y respuestas (`src/preguntas.js`)**: Definición de preguntas, opciones, respuestas correctas y puntaje mediante exportación nombrada.
- **Lógica del juego (`src/juego.js`)**: Implementación del flujo de inicio, evaluación de respuestas, avance de preguntas y cierre del juego.
- **Manejo de puntajes (`src/puntajes.js`)**: Creación y exportación por defecto del gestor de puntajes acumulados y aciertos.
- **Interfaz y documentación (`index.html`, `styles.css`, `src/index.js`, `README.md`)**: Maquetación, estilos, conexión con el DOM y redacción de la documentación.