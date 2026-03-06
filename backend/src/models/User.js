// src/models/User.js



const User = {
    // Definimos el nombre de la tabla tal cual está en tu base de datos PHPMyAdmin
    tableName: 'usuarios',

    // Campos de la tabla (según tu script SQL)
    fields: {
        id: 'int',
        nombre_usuario: 'varchar',
        password: 'varchar',
        nombre_completo: 'varchar',
        rol_id: 'int',
        fecha_creacion: 'datetime',
        activo: 'tinyint'
    }
};

// Exportamos usando CommonJS (module.exports) para que sea compatible con tu app.js
module.exports = User;