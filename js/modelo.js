let modelo = null;

const modelStatus = document.getElementById("modelStatus");
const statusText = document.getElementById("statusText");

async function cargarModelo() {
    try {
        actualizarEstado(
            "loading",
            "Cargando modelo de Deep Learning..."
        );

        modelo = await tf.loadGraphModel("./modelo/model.json");

        console.log("✅ Graph Model cargado correctamente");
        console.log("Entradas:", modelo.inputs);
        console.log("Salidas:", modelo.outputs);

        // Prueba de inferencia para inicializar el modelo
        const entradaPrueba = tf.zeros([1, 100, 100, 3]);

        const salidaPrueba = modelo.predict(entradaPrueba);

        // GraphModel puede devolver un tensor, lista u objeto
        const tensorSalida = obtenerTensorSalida(salidaPrueba);

        await tensorSalida.data();

        entradaPrueba.dispose();
        liberarPrediccion(salidaPrueba);

        actualizarEstado(
            "ready",
            "Modelo cargado correctamente. Ya puedes analizar imágenes."
        );

    } catch (error) {
        actualizarEstado(
            "error",
            "No fue posible cargar el modelo."
        );

        console.error("❌ Error al cargar el Graph Model:");
        console.error(error);
    }
}

function obtenerTensorSalida(prediccion) {
    if (prediccion instanceof tf.Tensor) {
        return prediccion;
    }

    if (Array.isArray(prediccion)) {
        return prediccion[0];
    }

    if (prediccion && typeof prediccion === "object") {
        return Object.values(prediccion)[0];
    }

    throw new Error("El modelo devolvió una salida desconocida.");
}

function liberarPrediccion(prediccion) {
    if (prediccion instanceof tf.Tensor) {
        prediccion.dispose();
        return;
    }

    if (Array.isArray(prediccion)) {
        prediccion.forEach(tensor => tensor.dispose());
        return;
    }

    if (prediccion && typeof prediccion === "object") {
        Object.values(prediccion).forEach(tensor => tensor.dispose());
    }
}

function actualizarEstado(tipo, mensaje) {
    modelStatus.classList.remove(
        "status-card--loading",
        "status-card--ready",
        "status-card--error"
    );

    modelStatus.classList.add(`status-card--${tipo}`);
    statusText.textContent = mensaje;
}


// ==========================================
// Preprocesamiento de la imagen
// ==========================================

function preprocesarImagen(elementoImagen) {
    return tf.tidy(() => {
        // Convierte la imagen HTML a tensor RGB:
        // [alto, ancho, 3]
        const tensorImagen = tf.browser.fromPixels(
            elementoImagen,
            3
        );

        // Redimensiona al tamaño usado durante el entrenamiento
        const imagenRedimensionada = tf.image.resizeBilinear(
            tensorImagen,
            [100, 100]
        );

        // Convierte de [0, 255] a [-1, 1],
        // equivalente a preprocess_input de MobileNetV2
        const imagenNormalizada = imagenRedimensionada
            .toFloat()
            .div(127.5)
            .sub(1);

        // Agrega la dimensión batch:
        // [100, 100, 3] → [1, 100, 100, 3]
        return imagenNormalizada.expandDims(0);
    });
}


// ==========================================
// Predicción
// ==========================================

async function predecirImagen(elementoImagen) {
    if (!modelo) {
        throw new Error(
            "El modelo todavía no está cargado."
        );
    }

    const tensorEntrada =
        preprocesarImagen(elementoImagen);

    let salidaModelo = null;

    try {
        // Ejecutar inferencia
        salidaModelo = modelo.predict(tensorEntrada);

        const tensorSalida =
            obtenerTensorSalida(salidaModelo);

        const valores = await tensorSalida.data();

        // Salida sigmoid: un único valor entre 0 y 1
        const probabilidadPerro = valores[0];
        const probabilidadGato = 1 - probabilidadPerro;

        const esPerro = probabilidadPerro >= 0.5;

        return {
            clase: esPerro ? "Perro" : "Gato",
            emoji: esPerro ? "🐶" : "🐱",

            confianza: esPerro
                ? probabilidadPerro
                : probabilidadGato,

            probabilidadPerro,
            probabilidadGato
        };

    } finally {
        tensorEntrada.dispose();

        if (salidaModelo) {
            liberarPrediccion(salidaModelo);
        }
    }
}