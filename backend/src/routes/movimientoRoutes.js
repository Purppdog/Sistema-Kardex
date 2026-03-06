const express = require('express');
const router = express.Router();
const movimientoController = require('../controllers/movimientoController');

// 👇 Nombres de variables corregidos y sin repetir
const adminAuth = require('../middleware/adminauth'); 
const auth = require('../middleware/auth');

router.get('/', auth, movimientoController.getAllMovimientos); 
router.post('/', auth, movimientoController.createMovimiento); 

// Aquí ya funcionará perfecto porque adminAuth sí existe
router.put('/:id', adminAuth, movimientoController.updateMovimiento);
router.delete('/:id', adminAuth, movimientoController.deleteMovimiento);

module.exports = router;