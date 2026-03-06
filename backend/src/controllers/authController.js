// src/controllers/authController.js
const db = require('../config/db'); // Importa tu conexión a MySQL

// Registro de usuario SIN encriptar
exports.register = async (req, res) => {
    const { nombre_usuario, password, nombre_completo, rol_id } = req.body;

    try {
        const sqlCheck = 'SELECT * FROM usuarios WHERE nombre_usuario = ?';
        db.query(sqlCheck, [nombre_usuario], (err, results) => {
            if (err) {
                console.error("Error al buscar usuario:", err);
                return res.status(500).json({ msg: 'Error en la base de datos' });
            }

            if (results.length > 0) {
                return res.status(400).json({ msg: 'El nombre de usuario ya está en uso' });
            }

            const sqlInsert = 'INSERT INTO usuarios (nombre_usuario, password, nombre_completo, rol_id) VALUES (?, ?, ?, ?)';
            db.query(sqlInsert, [nombre_usuario, password, nombre_completo, rol_id || 3], (err, result) => {
                if (err) {
                    console.error("Error al insertar usuario:", err);
                    return res.status(500).json({ msg: 'Error al registrar usuario' });
                }

                res.status(201).json({ 
                    msg: 'Usuario creado con éxito', 
                    usuarioId: result.insertId 
                });
            });
        });
    } catch (error) {
        console.error("Error en el servidor:", error);
        res.status(500).json({ msg: 'Error interno del servidor' });
    }
};

// Login de usuario SIN encriptar
exports.login = async (req, res) => {
    const { nombre_usuario, password } = req.body;

    try {
        const sql = 'SELECT * FROM usuarios WHERE nombre_usuario = ?';
        db.query(sql, [nombre_usuario], (err, results) => {
            if (err) {
                console.error("Error en login:", err);
                return res.status(500).json({ msg: 'Error en la base de datos' });
            }

            if (results.length === 0) {
                return res.status(400).json({ msg: 'Credenciales inválidas' });
            }

            const user = results[0];

            if (password !== user.password) {
                return res.status(400).json({ msg: 'Credenciales inválidas' });
            }

            if (req.session) {
                req.session.userId = user.id;
                req.session.rolId = user.rol_id;
            }

            res.json({ 
                msg: 'Login exitoso', 
                user: { 
                    id: user.id, 
                    nombre: user.nombre_usuario,
                    nombre_completo: user.nombre_completo,
                    rol_id: user.rol_id
                } 
            });
        });
    } catch (error) {
        console.error("Error en el proceso de login:", error);
        res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Logout de usuario (Cerrar sesión)
exports.logout = (req, res) => {
    if (req.session) {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({ msg: 'Error al cerrar sesión' });
            }
            res.json({ msg: 'Sesión cerrada correctamente' });
        });
    } else {
        res.json({ msg: 'No había sesión activa' });
    }
};