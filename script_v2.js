const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");
// 1. Seleccionamos el audio
const audio = document.getElementById("musica-fondo");

document.addEventListener("click", (e) => {
    if (e.target.matches(".sobre") || 
        e.target.matches(".solapa-derecha") ||
        e.target.matches(".solapa-izquierda") ||
        e.target.matches(".corazon")) {
        
        envoltura.classList.toggle("abierto");
        envoltura.classList.add("desactivar-sobre");

        // 2. NUEVO: Si presionamos el corazón o el sobre, iniciamos la música suavemente
        if (audio.paused) {
            iniciarMusicaSuave();
        }

        if (!carta.classList.contains("abierta")) {
            setTimeout(() => {
                carta.classList.add("mostrar-carta");

                setTimeout(() => {
                    carta.classList.remove("mostrar-carta");
                    carta.classList.add("abierta");
                }, 500);
            }, 1000);
        }
    } else if (e.target.matches(".sobre *")) {
        // ... (resto de tu lógica de cierre) ...
        // Opcional: Si quieres que la música se apague al cerrar, podrías pausarla aquí.
    }
});

// 3. FUNCIÓN PARA EL EFECTO DE TRANSICIÓN (FADE IN) DE 2 SEGUNDOS
function iniciarMusicaSuave() {
    audio.volume = 0; // Empezamos en silencio absoluto
    audio.play();     // Le damos play

    let volumen = 0;
    
    // Ejecutamos una función cada 100 milisegundos (0.1 segundos)
    const fadeAudio = setInterval(() => {
        // Subimos el volumen un 5% cada vez (0.05)
        // En 20 pasos (20 * 100ms = 2000ms = 2 segundos) llegaremos al 100%
        if (volumen < 1.0) {
            volumen += 0.05;
            // Aseguramos que no se pase de 1.0 por errores de decimales
            if(volumen > 1.0) volumen = 1.0; 
            audio.volume = volumen;
        } else {
            // Cuando llegamos al máximo, detenemos el intervalo
            clearInterval(fadeAudio);
        }
    }, 100);
}