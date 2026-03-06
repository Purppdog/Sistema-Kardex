// src/controllers/historialStockController.js
const db = require('../config/db');

exports.getHistorialStock = (req, res, next) => {
  // Tu middleware (auth.js) ya hizo el trabajo de seguridad y validó el rol 1 o 2.
  // Así que vamos directo a la consulta SQL:
  
  const query = `
    SELECT 
      h.id, 
      p.nombre AS nombre_producto,
      h.stock_anterior,
      h.stock_nuevo,
      (h.stock_nuevo - h.stock_anterior) AS variacion,
      h.fecha_cambio
    FROM historial_stock h
    INNER JOIN productos p ON h.producto_id = p.id
    ORDER BY h.fecha_cambio DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error SQL en Historial:", err);
      return res.status(500).json({ msg: 'Error al obtener el historial de stock' });
    }
    res.status(200).json(results);
  });
};