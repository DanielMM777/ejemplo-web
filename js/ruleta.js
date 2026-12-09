const apuestaInput = document.getElementById("cantidad");
const numeroElegidoInput = document.getElementById("numero");
const numeroRuleta = document.getElementById("numero-ruleta");
const mensaje = document.getElementById("mensaje");
const premio = document.getElementById("premio");

document.getElementById("girar").addEventListener("click", () => {
    const apuesta = apuestaInput.valueAsNumber;
    const numeroElegido = numeroElegidoInput.valueAsNumber;

    if (!Number.isFinite(apuesta) || apuesta < 1) {
        mensaje.textContent = "Introduce una apuesta de al menos 1.";
        premio.textContent = "";
        apuestaInput.focus();
        return;
    }

    if (!Number.isInteger(numeroElegido) || numeroElegido < 0 || numeroElegido > 36) {
        mensaje.textContent = "Elige un número entero entre 0 y 36.";
        premio.textContent = "";
        numeroElegidoInput.focus();
        return;
    }

    const resultado = Math.floor(Math.random() * 37);
    numeroRuleta.textContent = `Ha salido el ${resultado}.`;

    if (resultado === numeroElegido) {
        mensaje.textContent = "¡Has ganado!";
        premio.textContent = `Premio total: ${(apuesta * 36).toFixed(2)}.`;
    } else {
        mensaje.textContent = "No has acertado. ¡Suerte la próxima vez!";
        premio.textContent = "Premio: 0.";
    }
});
