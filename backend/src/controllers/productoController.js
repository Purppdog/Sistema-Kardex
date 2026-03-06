// src/controllers/productoController.js
const Joi = require('joi');
const db = require('../config/db');

// Esquema Joi para validar los productos
const productoSchema = Joi.object({
  nombre: Joi.string().min(3).required().messages({
    'string.min': 'El nombre del producto debe tener al menos 3 caracteres',
    'any.required': 'El nombre del producto es obligatorio',
  }),
  descripcion: Joi.string().min(10).required().messages({
    'string.min': 'La descripción del producto debe tener al menos 10 caracteres',
    'any.required': 'La descripción del producto es obligatoria',
  }),
  precio_unitario: Joi.number().min(0).required().messages({
    'number.min': 'El precio debe ser un número mayor o igual a 0',
    'any.required': 'El precio es obligatorio',
  }),
  stock_actual: Joi.number().min(0).required().messages({
    'number.min': 'El stock debe ser un número mayor o igual a 0',
    'any.required': 'El stock es obligatorio',
  }),
});

// Crear un nuevo producto
exports.createProducto = (req, res, next) => {
  const { error } = productoSchema.validate(req.body);

  if (error) {
    // Error de validación con Joi
    const validationError = new Error(error.details[0].message);
    validationError.statusCode = 400;
    return next(validationError);  // Pasamos el error al middleware de manejo de errores
  }

  const { nombre, descripcion, precio_unitario, stock_actual } = req.body;

  db.query(
    'INSERT INTO productos (nombre, descripcion, precio_unitario, stock_actual) VALUES (?, ?, ?, ?)',
    [nombre, descripcion, precio_unitario, stock_actual],
    (err, results) => {
      if (err) {
        // Error en la base de datos
        const dbError = new Error('Error al crear el producto en la base de datos');
        dbError.statusCode = 500;
        return next(dbError);  // Pasamos el error al middleware de manejo de errores
      }
      res.status(201).json({ message: 'Producto creado correctamente', productoId: results.insertId });
    }
  );
};

// Obtener todos los productos
exports.getAllProductos = (req, res, next) => {
  // Leemos el rol directamente de tu sesión
  const rolUsuario = req.session ? req.session.rolId : null;

  let query = "";

  // Si es Empleado (rolId === 3) o no hay sesión clara, aplicamos filtro estricto
  if (!rolUsuario || rolUsuario === 3) { 
    query = "SELECT * FROM productos WHERE estado = 'ACTIVO'";
  } else {
    // Si es Administrador (1) o Jefe de Inventario (2), traemos TODOS
    query = "SELECT * FROM productos ORDER BY estado ASC"; 
  }

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error SQL al obtener productos:", err);
      return res.status(500).json({ message: 'Error al obtener los productos desde la base de datos' });
    }
    res.status(200).json(results);
  });
};
// Obtener un solo producto por ID (Para editar)
exports.getProductoById = (req, res, next) => {
  const { id } = req.params;
  db.query('SELECT * FROM productos WHERE id = ?', [id], (err, results) => {
    if (err) {
      const dbError = new Error('Error al obtener el producto');
      dbError.statusCode = 500;
      return next(dbError);
    }
    if (results.length === 0) return res.status(404).json({ message: 'Producto no encontrado' });
    res.status(200).json(results[0]);
  });
};

// Actualizar un producto
exports.updateProducto = (req, res, next) => {
  const { id } = req.params;
  const { nombre, descripcion, precio_unitario, stock_actual } = req.body;

  db.query(
    'UPDATE productos SET nombre = ?, descripcion = ?, precio_unitario = ?, stock_actual = ? WHERE id = ?',
    [nombre, descripcion, precio_unitario, stock_actual, id],
    (err, results) => {
      if (err) return next(new Error('Error al actualizar el producto'));
      res.status(200).json({ message: 'Producto actualizado correctamente' });
    }
  );
};

// Eliminar un producto
exports.deleteProducto = (req, res, next) => {
  const { id } = req.params;
  
  // Cambiamos el DELETE por un UPDATE
  db.query("UPDATE productos SET estado = 'INACTIVO' WHERE id = ?", [id], (err, results) => {
    if (err) return next(new Error('Error al dar de baja el producto'));
    res.status(200).json({ message: 'Producto dado de baja correctamente' });
  });
};
exports.reactivarProducto = (req, res, next) => {
  const { id } = req.params;
  
  db.query("UPDATE productos SET estado = 'ACTIVO' WHERE id = ?", [id], (err, results) => {
    if (err) return next(new Error('Error al reactivar el producto'));
    res.status(200).json({ message: 'Producto reactivado correctamente' });
  });
};