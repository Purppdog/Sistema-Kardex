// src/routes/productoRoutes.js
const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController'); 

// 🔐 Importamos AMBOS middlewares
const auth = require('../middleware/auth'); 
const adminauth = require('../middleware/adminauth');

// 🟢 RUTAS DE LECTURA (¡Las que faltaban para quitar el error 404!)
// Usamos 'auth' para que el Empleado también pueda ver la lista
router.get('/', auth, productoController.getAllProductos);
router.get('/:id', auth, productoController.getProductoById);

// 🔴 RUTAS DE GESTIÓN AVANZADA
// Usamos 'adminauth' para que el Empleado NO pueda modificar nada
router.post('/', adminauth, productoController.createProducto);
router.put('/:id', adminauth, productoController.updateProducto);
router.delete('/:id', adminauth, productoController.deleteProducto);
router.put('/reactivar/:id', adminauth, productoController.reactivarProducto);

module.exports = router;