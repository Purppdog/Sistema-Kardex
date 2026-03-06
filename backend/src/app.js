// src/app.js
const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session'); // Asegúrate de tenerlo instalado

// Importar rutas
const productoRoutes = require('./routes/productoRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes'); 
const rolRoutes = require('./routes/rolRoutes'); 
const historialPrecioRoutes = require('./routes/historialPrecioRoutes');
const authRoutes = require('./routes/authRoutes'); // No olvides registrar tus rutas de auth

// Importar el middleware de manejo de errores
const errorMiddleware = require('./middleware/errorMiddleware');

// 1. CONFIGURACIÓN DE CORS (CORREGIDO)
// Esto soluciona el error de "wildcard '*'" y permite sesiones
app.use(cors({
    origin: 'http://localhost:3001', // El puerto de tu React
    credentials: true,               // Permite recibir cookies/sesiones
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 2. CONFIGURACIÓN DE SESIÓN (OBLIGATORIO)
app.use(session({
    secret: 'secreto_kardex_123',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // false porque estás en localhost sin HTTPS
        maxAge: 1000 * 60 * 60 * 24 
    }
}));

// Definir las rutas
app.use('/api/auth', authRoutes); // Ruta para login/logout
app.use('/api/productos', productoRoutes);
app.use('/api/movimientos', movimientoRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/roles', rolRoutes);
app.use('/api/historial-precios', historialPrecioRoutes);


const historialStockRoutes = require('./routes/historialStockRoutes');
app.use('/api/historial-stock', historialStockRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/api/dashboard', dashboardRoutes);

// Middleware de manejo de errores 
app.use(errorMiddleware);

// Inicializando el servidor
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${port}`);
});