// src/routes/historialStockRoutes.js
const express = require('express');
const router = express.Router();
const historialStockController = require('../controllers/historialStockController');

// IMPORTANTE: Lo importamos SIN llaves
// Nota: Usa el nombre correcto de tu archivo, si se llama auth.js o adminAuth.js
const adminAuth = require('../middleware/auth'); 

// Usamos el middleware en la ruta
router.get('/', adminAuth, historialStockController.getHistorialStock);

module.exports = router;