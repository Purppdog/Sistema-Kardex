// src/config/logger.js
const winston = require('winston');

// Definir el nivel de logs según el entorno (producción o desarrollo)
const logLevel = process.env.NODE_ENV === 'production' ? 'error' : 'info'; // Solo errores en producción

// Crear el logger de Winston
const logger = winston.createLogger({
  level: logLevel,  // Determinar el nivel de log según el entorno
  format: winston.format.combine(
    winston.format.colorize(),  // Colorear los logs para que sean más legibles
    winston.format.simple()  // Formato simple para los logs
  ),
  transports: [
    // Log a la consola solo en desarrollo o para errores críticos
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()  // Los logs de la consola serán simples
      ),
    }),
    // Log de todos los logs (info, warn, error) en el archivo combined.log
    new winston.transports.File({
      filename: 'logs/combined.log',
      level: 'info',  // Registrar todos los logs desde info hacia arriba
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()  // Guardamos los logs en formato JSON para producción
      ),
    }),
    // Log solo de errores en el archivo error.log
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',  // Solo errores se registran aquí
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()  // Guardamos los logs en formato JSON
      ),
    }),
  ],
});

module.exports = logger;