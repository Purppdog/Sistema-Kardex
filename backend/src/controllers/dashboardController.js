const db = require('../config/db');

exports.getDashboardData = async (req, res) => {
  try {
    // Función auxiliar para usar promesas y evitar el "callback hell"
    const queryDb = (sql) => new Promise((resolve, reject) => {
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    // 📊 Consultas reales a tu base de datos
    const prodRes = await queryDb("SELECT COUNT(*) as total FROM productos WHERE estado = 'ACTIVO'");
    const stockRes = await queryDb("SELECT COUNT(*) as total FROM productos WHERE stock_actual <= 5 AND estado = 'ACTIVO'");
    const movRes = await queryDb("SELECT COUNT(*) as total FROM historial_stock WHERE DATE(fecha_cambio) = CURDATE()");
    
    // 💰 Dato financiero (Solo le interesará al Admin)
    const valorRes = await queryDb("SELECT SUM(stock_actual * precio_unitario) as total FROM productos WHERE estado = 'ACTIVO'");

    // 📈 Datos para el gráfico: Top 5 productos con más stock (puedes cambiarlo luego)
    const graficoRes = await queryDb("SELECT nombre, stock_actual FROM productos WHERE estado = 'ACTIVO' ORDER BY stock_actual DESC LIMIT 5");

    res.json({
      productos: prodRes[0].total || 0,
      stockBajo: stockRes[0].total || 0,
      movimientosHoy: movRes[0].total || 0,
      valorTotal: valorRes[0].total || 0,
      datosGrafico: graficoRes
    });

  } catch (error) {
    console.error("Error en Dashboard:", error);
    res.status(500).json({ msg: 'Error al cargar las métricas' });
  }
};