// src/controllers/rolController.js
const db = require('../config/db');

// Obtener todos los roles
exports.getAllRoles = (req, res) => {
    const sql = 'SELECT * FROM roles';
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error al obtener roles:", err);
            return res.status(500).json({ message: 'Error al obtener los roles', error: err });
        }
        res.status(200).json(results);
    });
};

// Crear un nuevo rol
exports.createRol = (req, res) => {
    const { nombre_rol, permisos } = req.body;
    const sql = 'INSERT INTO roles (nombre_rol, permisos) VALUES (?, ?)';
    db.query(sql, [nombre_rol, permisos], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error al crear el rol', error: err });
        }
        res.status(201).json({ message: 'Rol creado correctamente', rolId: results.insertId });
    });
};

// Actualizar un rol
exports.updateRol = (req, res) => {
    const { id } = req.params;
    const { nombre_rol, permisos } = req.body;
    const sql = 'UPDATE roles SET nombre_rol = ?, permisos = ? WHERE id = ?';
    db.query(sql, [nombre_rol, permisos, id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error al actualizar el rol', error: err });
        }
        res.status(200).json({ message: 'Rol actualizado correctamente' });
    });
};

// Eliminar un rol
exports.deleteRol = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM roles WHERE id = ?', [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error al eliminar el rol', error: err });
        }
        res.status(200).json({ message: 'Rol eliminado correctamente' });
    });
};

// Obtener un solo rol por ID (Para editar)
exports.getRolById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM roles WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Error en BD', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Rol no encontrado' });
    res.status(200).json(results[0]);
  });
};