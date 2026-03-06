// src/controllers/usuarioController.js
const db = require('../config/db');

// Obtener todos los usuarios
exports.getAllUsuarios = (req, res) => {
  // Traemos los datos pero omitimos la contraseña por seguridad
  const sql = 'SELECT id, nombre_usuario, nombre_completo, rol_id FROM usuarios';
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error en BD:", err);
      return res.status(500).json({ message: 'Error al obtener los usuarios', error: err });
    }
    res.status(200).json(results);
  });
};

// Crear un nuevo usuario
exports.createUsuario = (req, res) => {
  const { nombre_usuario, nombre_completo, password, rol_id } = req.body;
  
  db.query(
    'INSERT INTO usuarios (nombre_usuario, nombre_completo, password, rol_id) VALUES (?, ?, ?, ?)',
    [nombre_usuario, nombre_completo, password, rol_id],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Error al crear el usuario', error: err });
      }
      res.status(201).json({ message: 'Usuario creado correctamente', usuarioId: results.insertId });
    }
  );
};

// Actualizar un usuario
exports.updateUsuario = (req, res) => {
  const { id } = req.params;
  const { nombre_usuario, nombre_completo, password, rol_id } = req.body;

  db.query(
    'UPDATE usuarios SET nombre_usuario = ?, nombre_completo = ?, password = ?, rol_id = ? WHERE id = ?',
    [nombre_usuario, nombre_completo, password, rol_id, id],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Error al actualizar el usuario', error: err });
      }
      res.status(200).json({ message: 'Usuario actualizado correctamente' });
    }
  );
};

// Eliminar un usuario
exports.deleteUsuario = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM usuarios WHERE id = ?', [id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error al eliminar el usuario', error: err });
    }
    res.status(200).json({ message: 'Usuario eliminado correctamente' });
  });
};
// Obtener un solo usuario por ID (Para editar)
exports.getUsuarioById = (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT id, nombre_usuario, nombre_completo, rol_id FROM usuarios WHERE id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Error en BD', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json(results[0]);
  });
};