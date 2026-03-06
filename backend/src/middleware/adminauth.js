// src/middleware/adminAuth.js
module.exports = (req, res, next) => {
  // Solo permitimos a Admin (1) o Jefe (2)
  if (req.session.rolId !== 1 && req.session.rolId !== 2) {
    return res.status(403).json({ msg: 'Acceso denegado: Requiere nivel de Admin o Jefe' });
  }
  next();
};