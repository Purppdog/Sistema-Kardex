// src/middleware/errorMiddleware.js
const logger = require('../config/logger');  // Suponiendo que tienes un logger configurado

module.exports = (err, req, res, next) => {
  // Log de error con detalles
  logger.error(`Error: ${err.message}, Stack: ${err.stack}, Ruta: ${req.originalUrl}`);

  // Si el error tiene un código de estado (e.g., 400 o 500)
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Algo salió mal. Por favor intentalo nuevamente más tarde.';

  // En el entorno de desarrollo, enviamos más detalles (solo para desarrolladores)
  if (process.env.NODE_ENV === 'development') {
    return res.status(statusCode).json({
      message,
      stack: err.stack, // Pila de errores (solo en desarrollo)
    });
  }

  // En producción, solo enviamos un mensaje genérico
  res.status(statusCode).json({
    message,
  });
};