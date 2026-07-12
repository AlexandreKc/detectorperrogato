# 🐱🐶 Clasificador de Gatos y Perros

Aplicación web desarrollada con **TensorFlow.js** y **MobileNetV2** para clasificar imágenes de gatos y perros mediante Deep Learning. El modelo se ejecuta completamente en el navegador, sin necesidad de un servidor backend.

---

## 🚀 Características

- Clasificación de imágenes de gatos y perros.
- Carga de imágenes desde el equipo.
- Captura de imágenes mediante la cámara web.
- Modelo de Deep Learning basado en **MobileNetV2**.
- Procesamiento realizado completamente en el navegador con **TensorFlow.js**.

---

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- TensorFlow.js
- MobileNetV2

---

## 📋 Requisitos

Antes de ejecutar la aplicación, asegúrate de tener instalado:

- Visual Studio Code.
- Extensión **Live Server** para Visual Studio Code.
- Un navegador web moderno (Google Chrome, Microsoft Edge o Mozilla Firefox).
- Conexión a Internet (para cargar TensorFlow.js desde CDN).

---

## ▶️ Ejecución del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/cats-vs-dogs-classifier.git
```

### 2. Abrir el proyecto

Abre la carpeta del proyecto en **Visual Studio Code**.

### 3. Verificar la estructura

```text
cats-vs-dogs-classifier/

├── index.html
├── css/
├── js/
├── modelo/
├── img/
└── README.md
```

### 4. Ejecutar con Live Server

Haz clic derecho sobre el archivo **index.html** y selecciona:

```
Open with Live Server
```

o presiona el botón **Go Live** ubicado en la esquina inferior derecha de Visual Studio Code.

### 5. Acceder a la aplicación

El navegador abrirá automáticamente una dirección similar a:

```
http://127.0.0.1:5500
```

o

```
http://localhost:5500
```

### 6. Esperar la carga del modelo

Al iniciar la aplicación aparecerá el mensaje:

```
Cargando modelo de Deep Learning...
```

Cuando el modelo haya sido cargado correctamente se mostrará:

```
Modelo cargado correctamente. Ya puedes analizar imágenes.
```

### 7. Clasificar una imagen

Puedes elegir cualquiera de las siguientes opciones:

- 📁 Subir una imagen desde tu computador.
- 📷 Capturar una imagen utilizando la cámara web.

Luego presiona el botón **Analizar imagen** para obtener la predicción.

---

## 📷 Permisos

Si utilizas la cámara, el navegador solicitará permiso para acceder a ella. Debes aceptarlo para poder capturar imágenes.

---

## ⚠️ Importante

La aplicación debe ejecutarse mediante un servidor HTTP (por ejemplo, **Live Server**).

No se recomienda abrir el archivo `index.html` directamente con doble clic (`file://`), ya que el navegador bloqueará la carga del modelo de TensorFlow.js por motivos de seguridad.

---

## 📊 Modelo utilizado

- Arquitectura: **MobileNetV2**
- Framework: TensorFlow / TensorFlow.js
- Entrada del modelo: **100 × 100 píxeles (RGB)**
- Preprocesamiento: Normalización al rango **[-1, 1]**

---

## 👨‍💻 Autor

Proyecto desarrollado como parte de un trabajo académico de Deep Learning.

**Sebastían Carrera y Kevin Vivanco**