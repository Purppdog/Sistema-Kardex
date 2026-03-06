const express = require('express');
const router = express.Router();
const historialPrecioController = require('../controllers/historialPrecioController');
const auth = require('../middleware/auth'); // Opcional, pero recomendado protegerlo

// Solo lectura. Eliminamos el POST porque el trigger de MySQL hace el trabajo.
router.get('/', auth, historialPrecioController.getAllHistorialPrecios);

module.exports = router;