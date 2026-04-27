# Calculadora 

Un proyecto de calculadora web interactiva desarrollado con un enfoque en la **optimización de eventos** y la **accesibilidad universal**. Este proyecto demuestra mi capacidad para manejar lógica de interfaz compleja y asegurar que el software sea utilizable por todos.

## 🌟 Características Destacadas
- **Delegación de Eventos:** Implementé un único escucha de eventos en el contenedor padre para gestionar todos los botones, optimizando el uso de memoria del navegador.
- **Accesibilidad (A11y):** Uso de atributos `ARIA` (`aria-live`, `role="status"`) para que los resultados sean interpretados correctamente por lectores de pantalla.
- **Pantalla Adaptativa:** Función dinámica que ajusta el tamaño de la fuente (`fontSize`) según la longitud del número para evitar desbordamientos visuales.
- **Validación Segura:** Uso de expresiones regulares (`RegExp`) para validar las operaciones antes de su ejecución, previniendo errores de sintaxis.

## 🛠️ Stack Tecnológico
- **HTML5:** Marcado semántico y accesible.
- **CSS3:** Diseño basado en **CSS Grid** y **Variables CSS** (Custom Properties) para una fácil personalización de temas.
- **JavaScript (ES6+):** Lógica funcional, manipulación avanzada del DOM y gestión de excepciones con `try...catch`.

## 🧠 Desafíos Técnicos Resueltos
1. **Seguridad en Evaluación:** En lugar de permitir cualquier entrada, el sistema filtra los caracteres mediante Regex para asegurar que solo se procesen operaciones matemáticas válidas.
2. **Experiencia de Usuario (UX):** Se implementó una lógica de "estado vacío" donde un `0` tenue aparece mediante CSS (`::before`) cuando la pantalla no tiene contenido, mejorando la estética profesional.
3. **Feedback de Errores:** Integración de un sistema de captura de errores que muestra un mensaje de "Error" temporal en pantalla sin interrumpir el flujo de la aplicación.

## 📸 Demo Visual
![Captura de pantalla de la Calculadora](Imagenes/Calculadora.png)


---
**Rafael Padrón Rodríguez** *Ingeniería en Sistemas Computacionales | Universidad Politécnica de Apodaca*