// routes.js
const express = require('express');
const router = express.Router();
let tareas = require('./data'); // Importamos nuestro array de datos

// 1. GET - Obtener todas las tareas
router.get('/tareas', (req, res) => {
  return res.status(200).json(tareas);
});

// 2. POST - Crear una nueva tarea
router.post('/tareas', (req, res) => {
  const { titulo, descripcion } = req.body;

  // Validación básica: Campo obligatorio
  if (!titulo) {
    return res.status(400).json({ error: "El campo 'titulo' es obligatorio." });
  }

  // Creación del nuevo objeto con id automático
  const nuevaTarea = {
    id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1, // Evita errores si el array se vacía
    titulo,
    descripcion: descripcion || "", // Opcional
    completada: false // Valor por defecto
  };

  tareas.push(nuevaTarea);
  return res.status(201).json(nuevaTarea);
});

// 3. PUT - Actualizar una tarea existente
router.put('/tareas/:id', (req, res) => {
  const idParam = parseInt(req.params.id);
  const { titulo, descripcion, completada } = req.body;

  // Buscar la tarea por ID
  const tarea = tareas.find(t => t.id === idParam);

  if (!tarea) {
    return res.status(404).json({ error: `La tarea con ID ${idParam} no existe.` });
  }

  // Validación si el campo viene en la petición para actualizar
  if (titulo !== undefined && !titulo) {
    return res.status(400).json({ error: "El campo 'titulo' no puede estar vacío." });
  }

  if (completada !== undefined && typeof completada !== 'boolean') {
    return res.status(400).json({ error: "El campo 'completada' debe ser de tipo booleano (true/false)." });
  }

  // Actualización de los datos mutando el objeto original del array
  if (titulo !== undefined) tarea.titulo = titulo;
  if (descripcion !== undefined) tarea.descripcion = descripcion;
  if (completada !== undefined) tarea.completada = completada;

  return res.status(200).json(tarea);
});

// 4. DELETE - Eliminar una tarea
router.delete('/tareas/:id', (req, res) => {
  const idParam = parseInt(req.params.id);
  
  // Verificar si la tarea existe
  const index = tareas.findIndex(t => t.id === idParam);

  if (index === -1) {
    return res.status(404).json({ error: `La tarea con ID ${idParam} no existe.` });
  }

  // Eliminar la tarea del array
  const tareaEliminada = tareas.splice(index, 1);

  return res.status(200).json({
    mensaje: "Tarea eliminada con éxito",
    tarea: tareaEliminada[0]
  });
});

module.exports = router;