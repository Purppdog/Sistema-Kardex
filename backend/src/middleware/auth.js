// src/middleware/auth.js
module.exports = (req, res, next) => {
  // 1. Verificamos si hay sesión activa
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ msg: 'No autorizado: Inicia sesión primero' });
  }

  // 2. Permitimos el acceso a Admin (1), Jefe (2) y ahora también Empleado (3)
  const rolesPermitidos = [1, 2, 3];
  if (!rolesPermitidos.includes(req.session.rolId)) {
    return res.status(403).json({ msg: 'Acceso denegado: Rol no reconocido' });
  }

  next();
};