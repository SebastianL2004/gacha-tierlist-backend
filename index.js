// index.js
const express = require('express');
const connectDB = require('./config/db');
const Game = require('./models/Game');
const Character = require('./models/Character');

const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Conectar a la base de datos
connectDB();

// Middleware para entender archivos JSON
app.use(express.json());

// Habilita CORS para que el frontend pueda conectarse sin errores
app.use(cors()); 
app.use(express.json());

// --- RUTAS DE PRUEBA ---

// 1. Obtener todos los juegos
app.get('/api/games', async (req, res) => {
    try {
        const games = await Game.find();
        res.json(games);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Obtener personajes de un juego específico
app.get('/api/characters/:juegoId', async (req, res) => {
    try {
        const characters = await Character.find({ juego_id: req.params.juegoId });
        res.json(characters);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});