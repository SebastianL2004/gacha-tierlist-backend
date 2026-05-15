// config/db.js
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Conectamos usando la URI protegida en el archivo .env
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('🔥 Conexión a MongoDB Atlas establecida con éxito');
    } catch (error) {
        console.error('❌ Error conectando a MongoDB:', error.message);
        process.exit(1); // Detiene la app si falla la conexión
    }
};

module.exports = connectDB;