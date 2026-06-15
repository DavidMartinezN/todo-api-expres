// index.js
const express = require('express');
const tareasRoutes = require('./routes');

const app = express();
const PORT = 3000;

// Middleware crucial: permite a Express entender payloads en formato JSON
app.use(express.json());

// Enlazar las rutas con un prefijo opcional (ej: /api) o directo
app.use('/api', tareasRoutes);

// Ruta inicial de cortesía
app.get('/', (req, res) => {
  res.send('¡Bienvenido a mi primera API RESTful con Express!');
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo exitosamente en http://localhost:${PORT}`);
});