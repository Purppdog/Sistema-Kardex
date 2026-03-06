// src/routes/usuarioRoutes.js
const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const authController = require('../controllers/authController'); 
const auth = require('../middleware/auth');
const adminauth = require('../middleware/adminauth'); // 🔐 Candado de nivel alto

// --- RUTAS DE AUTENTICACIÓN ---
router.post('/login', authController.login);
router.post('/register', authController.register);

// --- RUTAS DE GESTIÓN (Protegidas con adminauth) ---

// 🛡️ Solo Admin y Jefe pueden ver, crear, editar o borrar usuarios
router.get('/', adminauth, usuarioController.getAllUsuarios); 
router.post('/', adminauth, usuarioController.createUsuario);
router.put('/:id', adminauth, usuarioController.updateUsuario);
router.delete('/:id', adminauth, usuarioController.deleteUsuario);

// El GET por ID y el Perfil pueden usar 'auth' (para que el empleado vea su propio dato)
router.get('/:id', auth, usuarioController.getUsuarioById);
router.get('/perfil', auth, (req, res) => {
  res.json({ msg: 'Perfil de usuario', userId: req.session.userId });
});

module.exports = router;