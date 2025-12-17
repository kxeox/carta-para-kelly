// ====== AUDIO ======
let musica;
let video;
let musicaPermitida = false;

document.addEventListener("DOMContentLoaded", () => {

    musica = document.getElementById("musicaFondo");
    video = document.getElementById("videoEspecial");

    // Permitir música tras primer clic (política del navegador)
    document.addEventListener("click", () => {
        if (!musicaPermitida) {
            musica.play().then(() => {
                musicaPermitida = true;
                musica.volume = 0.3;
            }).catch(() => {});
        }
    }, { once: true });

    // ====== VIDEO CONTROLA LA MÚSICA ======
    if (video) {
        video.addEventListener("play", () => {
            musica.pause();
        });

        video.addEventListener("ended", () => {
            musica.play().catch(() => {});
        });

        video.addEventListener("pause", () => {
            if (!video.ended) {
                musica.play().catch(() => {});
            }
        });
    }
});


// ====== SECCIONES ======
function mostrarSeccionOpciones() {
    document.getElementById('seccion-inicial').classList.add('hidden');
    document.getElementById('seccion-mensaje-no').classList.add('hidden');
    document.getElementById('seccion-opciones').classList.remove('hidden');
}

function mostrarMensajeNo() {
    document.getElementById('seccion-inicial').classList.add('hidden');
    document.getElementById('seccion-opciones').classList.add('hidden');
    document.getElementById('seccion-mensaje-no').classList.remove('hidden');
}

function intentarDeNuevo() {
    document.getElementById('seccion-inicial').classList.remove('hidden');
    document.getElementById('seccion-mensaje-no').classList.add('hidden');
}

// ====== MOSTRAR CONTENIDO ======
function mostrarContenido(idContenido) {

    // Ocultar el menú de botones
    document.getElementById('menu-opciones').classList.add('hidden');

    // Ocultar todos los contenidos
    document.querySelectorAll('.contenido-opcion').forEach(sec => {
        sec.classList.add('hidden');
    });

    // Mostrar el contenido seleccionado
    document.getElementById(idContenido).classList.remove('hidden');

    // Si es video → pausar música
    if (idContenido === "video" && musicaPermitida) {
        musica.pause();
    }
}

// ====== VOLVER AL MENÚ ======
function mostrarMenuOpciones() {

    // Ocultar contenidos
    document.querySelectorAll('.contenido-opcion').forEach(sec => {
        sec.classList.add('hidden');
    });

    // Mostrar menú de opciones
    document.getElementById('menu-opciones').classList.remove('hidden');

    // Reanudar música
    if (musicaPermitida) {
        musica.play().catch(() => {});
    }
}


// ====== MODAL ======
function abrirModal(elemento) {
    const url = elemento.querySelector('img').src;
    const modal = document.getElementById('modal-foto');

    document.getElementById('imagen-ampliada').src = url;
    modal.classList.remove('hidden-modal');
    modal.classList.add('visible-modal');
}

function cerrarModal() {
    const modal = document.getElementById('modal-foto');
    modal.classList.remove('visible-modal');
    modal.classList.add('hidden-modal');
}


