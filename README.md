# To-Do API (API de Tareas RESTful)

Este proyecto consiste en el diseño e implementación de un sistema backend básico, sofisticado y eficiente utilizando **Node.js** y **Express.js**. La aplicación gestiona un conjunto de datos (tareas pendientes) mediante operaciones CRUD completas intercambiando datos estrictamente en formato JSON.

## Componentes Principales y Decisiones de Diseño
- **`index.js`**: Punto de entrada de la aplicación. Configura el servidor Express y el middleware `express.json()` para habilitar el procesamiento del cuerpo de las peticiones HTTP (payloads JSON).
- **`routes.js`**: Contiene la lógica detallada del enrutamiento HTTP y las validaciones de tipos de datos solicitadas en la rúbrica.
- **`data.js`**: Simula una base de datos en memoria mediante un array de objetos JavaScript externos para organizar la información sin dependencias complejas.

---

## Instrucciones de Instalación y Ejecución

Sigue estos pasos para ejecutar el entorno local de desarrollo:

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DE_TU_REPOSITORIO_DE_GITHUB>
   cd todo-api-express
   ```

2. **Instalar dependencias necesarias:**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor con reinicio automático (Nodemon):**
   ```bash
   npm run dev
   ```
   El servidor se inicializará exitosamente en: `http://localhost:3000`

---

## Documentación de Endpoints y Pruebas (REST Client)

### 1. GET → Listar todos los registros
- **Endpoint:** `GET http://localhost:3000/api/tareas`
- **Respuesta JSON esperada (200 OK):**
  ```json
  [
    {
      "id": 1,
      "titulo": "Aprender Express.js",
      "descripcion": "Entender el enrutamiento y los métodos HTTP",
      "completada": false
    }
  ]
  ```
![Prueba GET](./screenshots/get-tareas.png)

---

### 2. POST → Crear un nuevo registro
- **Endpoint:** `POST http://localhost:3000/api/tareas`
- **Payload enviado:**
  ```json
  {
    "titulo": "Hacer la entrega de la tarea",
    "descripcion": "Subir el repositorio de Express a GitHub"
  }
  ```
- **Respuesta JSON esperada (201 Created):**
  ```json
  {
    "id": 3,
    "titulo": "Hacer la entrega de la tarea",
    "descripcion": "Subir el repositorio de Express a GitHub",
    "completada": false
  }
  ```
![Prueba POST](./screenshots/post-tarea.png)

---

### 3. PUT → Actualizar un registro existente
- **Endpoint:** `PUT http://localhost:3000/api/tareas/1`
- **Payload enviado:**
  ```json
  {
    "completada": true
  }
  ```
- **Respuesta JSON esperada (200 OK):**
  ```json
  {
    "id": 1,
    "titulo": "Aprender Express.js",
    "descripcion": "Entender el enrutamiento y los métodos HTTP",
    "completada": true
  }
  ```
![Prueba PUT](./screenshots/put-tarea.png)

---

### 4. DELETE → Eliminar un registro
- **Endpoint:** `DELETE http://localhost:3000/api/tareas/2`
- **Respuesta JSON esperada (200 OK):**
  ```json
  {
    "mensaje": "Tarea eliminada con éxito",
    "tarea": { "id": 2, "titulo": "Crear mi primera API", ... }
  }
  ```
![Prueba DELETE](./screenshots/delete-tarea.png)

---

### 5. Validaciones y Manejo de Errores
La API valida rigurosamente los datos de entrada devolviendo códigos HTTP semánticos:
- **Error 400 Bad Request:** Devuelto si se intenta crear una tarea sin el campo obligatorio `titulo`.
![Error 400](./screenshots/error-400.png)