// src/controllers/movimientoController.js
const db = require('../config/db'); // Asegúrate de tener la conexión a la base de datos

// Obtener todos los movimientos
exports.getAllMovimientos = (req, res, next) => {
  const query = `
    SELECT 
      m.*, 
      p.nombre AS nombre_producto 
    FROM movimientos m
    INNER JOIN productos p ON m.producto_id = p.id
    WHERE m.estado = 'ACTIVO'
  `;

  db.query(query, (err, results) => {
    if (err) {
      const dbError = new Error('Error al obtener los movimientos desde la base de datos');
      dbError.statusCode = 500;
      return next(dbError);
    }
    res.status(200).json(results);
  });
};

// Crear un nuevo movimiento
// Crear un nuevo movimiento (Con validación de estado del producto)
exports.createMovimiento = (req, res, next) => {
  const { producto_id, tipo_movimiento, cantidad, responsable_id, ubicacion_id, comentario } = req.body;

  // 1. Primero, consultamos si el producto existe y si está ACTIVO
  db.query(
    'SELECT estado FROM productos WHERE id = ?',
    [producto_id],
    (err, results) => {
      if (err) {
        const dbError = new Error('Error al verificar el estado del producto');
        dbError.statusCode = 500;
        return next(dbError);
      }

      // Si el producto no existe en la base de datos
      if (results.length === 0) {
        return res.status(404).json({ message: 'El producto no existe.' });
      }

      // 🚨 VALIDACIÓN CLAVE: Si el producto está inactivo, bloqueamos la operación
      if (results[0].estado === 'INACTIVO') {
        return res.status(400).json({ 
          message: 'Operación denegada: No se pueden registrar movimientos de un producto dado de baja.' 
        });
      }

      // 2. Si pasó la validación (está ACTIVO), procedemos a insertar el movimiento
      db.query(
        'INSERT INTO movimientos (producto_id, tipo_movimiento, cantidad, responsable_id, ubicacion_id, comentario) VALUES (?, ?, ?, ?, ?, ?)',
        [producto_id, tipo_movimiento, cantidad, responsable_id, ubicacion_id, comentario],
        (insertErr, insertResults) => {
          if (insertErr) {
            const dbError = new Error('Error al crear el movimiento en la base de datos');
            dbError.statusCode = 500;
            return next(dbError);
          }
          res.status(201).json({ message: 'Movimiento creado correctamente', movimientoId: insertResults.insertId });
        }
      );
    }
  );
};

// Actualizar un movimiento
exports.updateMovimiento = (req, res, next) => {
  const { id } = req.params; // ID del movimiento a actualizar
  const { producto_id, tipo_movimiento, cantidad, responsable_id, ubicacion_id, comentario } = req.body;

  db.query(
    'UPDATE movimientos SET producto_id = ?, tipo_movimiento = ?, cantidad = ?, responsable_id = ?, ubicacion_id = ?, comentario = ? WHERE id = ?',
    [producto_id, tipo_movimiento, cantidad, responsable_id, ubicacion_id, comentario, id],
    (err, results) => {
      if (err) {
        const dbError = new Error('Error al actualizar el movimiento en la base de datos');
        dbError.statusCode = 500;
        return next(dbError);
      }
      res.status(200).json({ message: 'Movimiento actualizado correctamente' });
    }
  );
};

// Eliminar un movimiento
exports.deleteMovimiento = (req, res, next) => {
  const { id } = req.params;

  // Cambiamos el DELETE por un UPDATE
  db.query("UPDATE movimientos SET estado = 'INACTIVO' WHERE id = ?", [id], (err, results) => {
    if (err) {
      const dbError = new Error('Error al dar de baja el movimiento en la base de datos');
      dbError.statusCode = 500;
      return next(dbError);
    }
    res.status(200).json({ message: 'Movimiento dado de baja correctamente' });
  });
};

exports.getMovimientoById = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM movimientos WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ msg: 'Error en BD' });
        if (results.length === 0) return res.status(404).json({ msg: 'No encontrado' });
        res.json(results[0]);
    });
};