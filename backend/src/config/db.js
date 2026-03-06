// src/config/db.js
const mysql = require('mysql2');

// Conexión a la base de datos usando un Pool (más estable y seguro)
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'Kardex',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Probamos la conexión usando getConnection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Error de conexión a la base de datos:', err);
    return;
  }
  if (connection) {
    connection.release(); // Soltamos la conexión de prueba para que el pool la use
  }
  console.log('Conexión a la base de datos establecida correctamente');
});

module.exports = db;