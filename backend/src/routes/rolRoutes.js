// src/routes/rolRoutes.js
const express = require('express');
const router = express.Router();
const rolController = require('../controllers/rolController');
const adminauth = require('../middleware/adminauth'); // 🔐 Candado de nivel alto

// 🛡️ TODAS las rutas de roles deben ser solo para Admin y Jefe
router.get('/', adminauth, rolController.getAllRoles);
router.post('/', adminauth, rolController.createRol);
router.put('/:id', adminauth, rolController.updateRol);
router.delete('/:id', adminauth, rolController.deleteRol);
router.get('/:id', adminauth, rolController.getRolById);

module.exports = router;