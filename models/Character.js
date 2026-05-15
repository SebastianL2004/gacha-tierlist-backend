// models/Character.js
const mongoose = require('mongoose');

// Sub-esquema para la build (ayuda a mantener el código ordenado)
const buildSchema = new mongoose.Schema({
    equipamiento_principal: {
        etiqueta: { type: String }, // Ej: "W-Engine", "Arma", "Cono de Luz"
        mejor_opcion: { type: String },
        alternativa_f2p: { type: String }
    },
    conjunto_artefactos: {
        etiqueta: { type: String }, // Ej: "Pistas de Disco", "Ecos", "Memorias"
        set_principal: { type: String },
        // Usamos Mixed porque las ranuras cambian (Genshin tiene 5, ZZZ tiene 6, WuWa tiene 5 pero con costos)
        estadisticas_principales: { type: mongoose.Schema.Types.Mixed }, 
        sub_estadisticas_prioridad: [{ type: String }] // Un arreglo de strings
    }
}, { _id: false }); // Evita que MongoDB le asigne un ID separado a la build

// Esquema principal del personaje
const characterSchema = new mongoose.Schema({
    id_personaje: { type: String, required: true, unique: true }, // Ej: "zzz_ellen_joe"
    juego_id: { type: String, required: true }, // Referencia para saber a qué juego pertenece
    nombre: { type: String, required: true },
    rareza: { type: String }, // "S", "A", "5 Estrellas", "SSR"
    elemento: { type: String },
    rol: { type: String },
    imagenUrl: { type: String }, // URL para el frontend
    tier_actual: { type: String, required: true }, // "S+", "S", "A", etc.
    parche_actualizado: { type: String }, // Para saber si la info está vieja
    build_recomendada: buildSchema
}, {
    timestamps: true
});

module.exports = mongoose.model('Character', characterSchema);