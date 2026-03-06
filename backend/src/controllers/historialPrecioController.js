// src/controllers/historialPrecioController.js
const db = require('../config/db');

// Obtener todos los historiales de precios
exports.getAllHistorialPrecios = (req, res) => {
  db.query('SELECT * FROM historial_precios', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error al obtener el historial de precios', error: err });
    }
    res.status(200).json(results);
  });
};

// Crear un nuevo historial de precio
exports.createHistorialPrecio = (req, res) => {
  const { producto_id, precio_anterior } = req.body;
  db.query(
    'INSERT INTO historial_precios (producto_id, precio_anterior) VALUES (?, ?)',
    [producto_id, precio_anterior],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Error al crear el historial de precio', error: err });
      }
      res.status(201).json({ message: 'Historial de precio creado correctamente', historialId: results.insertId });
    }
  );
};