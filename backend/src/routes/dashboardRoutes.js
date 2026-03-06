// src/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const adminAuth = require('../middleware/adminauth'); 

// Solo Admin y Jefe pueden pedir los datos para las gráficas
router.get('/', adminAuth, dashboardController.getDashboardData);

module.exports = router;