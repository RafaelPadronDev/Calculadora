const contenedor_botones = document.getElementById("contenedor-botones");
const pantalla = document.getElementById("pantalla");

contenedor_botones.addEventListener("click", (e) => {
    // Solo actuamos si se hace click en un botón
    if (e.target.tagName === 'BUTTON') {
        const boton = e.target;
        const contenidoBoton = boton.innerText;

        try {
            //Limpiar pantalla
            if (contenidoBoton === "C") {
                pantalla.textContent = "";
                actualizarPantalla(pantalla.textContent)
            } 
            // Botón borrar 
            else if (boton.id === "eliminar") {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
                actualizarPantalla(pantalla.textContent)
            } 
            // Calcular
            else if (contenidoBoton === "=") {
                if (pantalla.textContent !== "") {
                    pantalla.textContent = calcularExpresion(pantalla.textContent);
                    actualizarPantalla(pantalla.textContent)
                }
            } 
            //Agregar números y operadores
            else {
                // Si hay un error previo, limpiamos antes de escribir
                if (pantalla.textContent === "Error") pantalla.textContent = "";
                pantalla.textContent += contenidoBoton;
                actualizarPantalla(pantalla.textContent)
            }
        } catch (error) {
            pantalla.textContent = "Error";
            setTimeout(() => { pantalla.textContent = ""; }, 1000);
        }
    }
});

function calcularExpresion(expresion) {
    expresion = expresion.replace(/\s/g, '');

    // Buscar números seguidos de % y los convertimos
    // 
    if (expresion.includes('%')) {
        expresion = expresion.replace(/(\d+(\.\d+)?)%(\d+(\.\d+)?)/g, '($1/100)*$3');
        expresion = expresion.replace(/(\d+(\.\d+)?)%/g, '($1/100)');
    }

    // Actualizar el Regex para que acepte el símbolo % temporalmente
    if (!/^[0-9+\-*/.()]+$/.test(expresion)) throw new Error();
    
    try {
        // 
        let resultado = eval(expresion);
        return Number(resultado.toFixed(8)).toString(); 
    } catch {
        throw new Error();
    }
}

function actualizarPantalla(texto) {
    pantalla.textContent = texto;

    // Lógica para ajustar el tamaño de fuentes
    if (texto.length > 16) {
        pantalla.style.fontSize = "1.0rem"; // Fuente pequeña
        pantalla.style.flexWrap="wrap"
    } 
    else if (texto.length > 12) {
        pantalla.style.fontSize = "1.5rem";   // Fuente mediana
    } 
    else if (texto.length > 8) {
        pantalla.style.fontSize = "2rem";   // Fuente mediana
    } 
    else {
        pantalla.style.fontSize = "2.5rem"; // Fuente original
    }

    
}

