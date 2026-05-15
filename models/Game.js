// models/Game.js
const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
    id_interno: { type: String, required: true, unique: true }, // ej: "zzz", "genshin"
    nombre: { type: String, required: true },
    version_actual: { type: String, required: true },
    desarrollador: { type: String },
    imagen_portada: { type: String } // URL de la imagen
}, {
    timestamps: true // Crea automáticamente createdAt y updatedAt
});

// El primer parámetro 'Game' se convertirá en la colección 'games' en minúsculas
module.exports = mongoose.model('Game', gameSchema);