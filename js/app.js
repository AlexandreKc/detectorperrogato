// ==========================================
// Referencias a elementos del HTML
// ==========================================

const imageInput = document.getElementById("imageInput");

const startCameraButton = document.getElementById(
    "startCameraButton"
);

const closeCameraButton = document.getElementById(
    "closeCameraButton"
);

const captureButton = document.getElementById(
    "captureButton"
);

const clearButton = document.getElementById(
    "clearButton"
);

const predictButton = document.getElementById(
    "predictButton"
);

const cameraSection = document.getElementById(
    "cameraSection"
);

const previewSection = document.getElementById(
    "previewSection"
);

const resultSection = document.getElementById(
    "resultSection"
);

const cameraVideo = document.getElementById(
    "cameraVideo"
);

const captureCanvas = document.getElementById(
    "captureCanvas"
);

const previewImage = document.getElementById(
    "previewImage"
);


const processingSection = document.getElementById(
    "processingSection"
);

const resultEmoji = document.getElementById(
    "resultEmoji"
);

const predictionLabel = document.getElementById(
    "predictionLabel"
);

const confidenceValue = document.getElementById(
    "confidenceValue"
);

const confidenceBar = document.getElementById(
    "confidenceBar"
);

const catProbability = document.getElementById(
    "catProbability"
);

const dogProbability = document.getElementById(
    "dogProbability"
);

// Stream activo de la cámara
let cameraStream = null;


// ==========================================
// Inicialización de la aplicación
// ==========================================

window.addEventListener("DOMContentLoaded", async () => {
    if (typeof tf === "undefined") {
        actualizarEstado(
            "error",
            "TensorFlow.js no pudo cargarse."
        );

        console.error("TensorFlow.js no está disponible.");
        return;
    }

    try {
        await cargarModelo();

        configurarEventos();

        console.log(
            "✅ Aplicación inicializada correctamente"
        );

    } catch (error) {
        console.error(
            "❌ No fue posible iniciar la aplicación:",
            error
        );
    }
});


// ==========================================
// Configuración de eventos
// ==========================================

function configurarEventos() {
    imageInput.addEventListener(
        "change",
        cargarImagenDesdeDispositivo
    );

    startCameraButton.addEventListener(
        "click",
        activarCamara
    );

    closeCameraButton.addEventListener(
        "click",
        cerrarCamara
    );

    captureButton.addEventListener(
        "click",
        capturarImagen
    );

    clearButton.addEventListener(
        "click",
        limpiarSeleccion
    );
}


// ==========================================
// Cargar imagen desde el equipo
// ==========================================

function cargarImagenDesdeDispositivo(event) {
    const archivo = event.target.files[0];

    if (!archivo) {
        return;
    }

    const formatosPermitidos = [
        "image/jpeg",
        "image/png"
    ];

    if (!formatosPermitidos.includes(archivo.type)) {
        alert(
            "Selecciona una imagen JPG, JPEG o PNG."
        );

        imageInput.value = "";
        return;
    }

    const lector = new FileReader();

    lector.onload = (eventoLectura) => {
        mostrarVistaPrevia(
            eventoLectura.target.result
        );

        console.log(
            "✅ Imagen cargada desde el dispositivo"
        );
    };

    lector.onerror = () => {
        alert("No fue posible leer la imagen.");

        console.error(
            "❌ Error al leer el archivo seleccionado"
        );
    };

    lector.readAsDataURL(archivo);
}


// ==========================================
// Activar cámara
// ==========================================

async function activarCamara() {
    try {
        // Cerrar un stream anterior, si existe
        cerrarCamara();

        cameraStream =
            await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "environment",
                    width: {
                        ideal: 1280
                    },
                    height: {
                        ideal: 720
                    }
                },
                audio: false
            });

        cameraVideo.srcObject = cameraStream;

        cameraSection.classList.remove("hidden");

        await cameraVideo.play();

        cameraSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        console.log("✅ Cámara activada");

    } catch (error) {
        manejarErrorCamara(error);
    }
}


// ==========================================
// Capturar imagen desde la cámara
// ==========================================

function capturarImagen() {
    if (
        !cameraStream ||
        cameraVideo.videoWidth === 0 ||
        cameraVideo.videoHeight === 0
    ) {
        alert(
            "La cámara todavía no está lista."
        );

        return;
    }

    const contexto =
        captureCanvas.getContext("2d");

    // Mantener la resolución real de la cámara
    captureCanvas.width =
        cameraVideo.videoWidth;

    captureCanvas.height =
        cameraVideo.videoHeight;

    contexto.drawImage(
        cameraVideo,
        0,
        0,
        captureCanvas.width,
        captureCanvas.height
    );

    const imagenCapturada =
        captureCanvas.toDataURL(
            "image/jpeg",
            0.95
        );

    mostrarVistaPrevia(imagenCapturada);

    cerrarCamara();

    console.log(
        "✅ Imagen capturada desde la cámara"
    );
}


// ==========================================
// Mostrar vista previa
// ==========================================

function mostrarVistaPrevia(origenImagen) {
    previewImage.onload = () => {
        previewSection.classList.remove(
            "hidden"
        );

        resultSection.classList.add(
            "hidden"
        );

        predictButton.disabled = false;

        previewSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    };

    previewImage.onerror = () => {
        alert(
            "No fue posible mostrar la imagen."
        );

        console.error(
            "❌ Error cargando la vista previa"
        );
    };

    previewImage.src = origenImagen;
}


// ==========================================
// Cerrar cámara
// ==========================================

function cerrarCamara() {
    if (cameraStream) {
        cameraStream
            .getTracks()
            .forEach((track) => {
                track.stop();
            });

        cameraStream = null;
    }

    cameraVideo.srcObject = null;

    cameraSection.classList.add("hidden");
}


// ==========================================
// Limpiar imagen seleccionada
// ==========================================

function limpiarSeleccion() {
    cerrarCamara();

    previewImage.src = "";

    imageInput.value = "";

    previewSection.classList.add(
        "hidden"
    );

    resultSection.classList.add(
        "hidden"
    );

    predictButton.disabled = true;

    const contexto =
        captureCanvas.getContext("2d");

    contexto.clearRect(
        0,
        0,
        captureCanvas.width,
        captureCanvas.height
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    console.log("🧹 Selección limpiada");
}


// ==========================================
// Manejo de errores de cámara
// ==========================================

function manejarErrorCamara(error) {
    console.error(
        "❌ Error al acceder a la cámara:",
        error
    );

    switch (error.name) {
        case "NotAllowedError":
            alert(
                "El permiso para usar la cámara fue rechazado. " +
                "Debes habilitarlo en la configuración del navegador."
            );
            break;

        case "NotFoundError":
            alert(
                "No se encontró ninguna cámara disponible."
            );
            break;

        case "NotReadableError":
            alert(
                "La cámara está siendo utilizada por otra aplicación."
            );
            break;

        case "OverconstrainedError":
            alert(
                "La cámara no admite la configuración solicitada."
            );
            break;

        default:
            alert(
                "No fue posible acceder a la cámara."
            );
    }

    cerrarCamara();
}


predictButton.addEventListener(
    "click",
    analizarImagen
);


// ==========================================
// Analizar imagen con el modelo
// ==========================================

async function analizarImagen() {
    if (!previewImage.src) {
        alert("Primero debes seleccionar una imagen.");
        return;
    }

    if (!previewImage.complete) {
        alert("La imagen todavía se está cargando.");
        return;
    }

    try {
        predictButton.disabled = true;

        resultSection.classList.add("hidden");
        processingSection.classList.remove("hidden");

        const resultado = await predecirImagen(
            previewImage
        );

        mostrarResultado(resultado);

    } catch (error) {
        console.error(
            "❌ Error durante la predicción:",
            error
        );

        alert(
            "No fue posible analizar la imagen."
        );

    } finally {
        processingSection.classList.add("hidden");
        predictButton.disabled = false;
    }
}


// ==========================================
// Mostrar resultado
// ==========================================

function mostrarResultado(resultado) {
    const confianzaPorcentaje =
        resultado.confianza * 100;

    const gatoPorcentaje =
        resultado.probabilidadGato * 100;

    const perroPorcentaje =
        resultado.probabilidadPerro * 100;

    resultEmoji.textContent =
        resultado.emoji;

    predictionLabel.textContent =
        resultado.clase;

    confidenceValue.textContent =
        `${confianzaPorcentaje.toFixed(2)}%`;

    confidenceBar.style.width =
        `${confianzaPorcentaje}%`;

    confidenceBar.parentElement.setAttribute(
        "aria-valuenow",
        confianzaPorcentaje.toFixed(2)
    );

    catProbability.textContent =
        `${gatoPorcentaje.toFixed(2)}%`;

    dogProbability.textContent =
        `${perroPorcentaje.toFixed(2)}%`;

    resultSection.classList.remove("hidden");

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    console.log("Resultado:", resultado);
}


// ==========================================
// Cerrar cámara al abandonar la página
// ==========================================

window.addEventListener(
    "beforeunload",
    cerrarCamara
);