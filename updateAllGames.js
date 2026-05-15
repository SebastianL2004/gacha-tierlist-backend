// updateAllGames.js
const connectDB = require('./config/db');
const Game = require('./models/Game');

const updatedGames = [
    { id_interno: 'genshin', version_actual: '6.6' },
    { id_interno: 'honkai_sr', version_actual: '3.2' },
    { id_interno: 'wuwa', version_actual: '2.4' },
    { id_interno: 'solo_leveling', version_actual: '2.5' },
    { id_interno: 'pgr', version_actual: '3.1' },
    { id_interno: 'zzz', version_actual: '2.4' },
    { id_interno: 'neverness', version_actual: '1.2' },
    { id_interno: 'duet_night', version_actual: '1.1' }
];

const updateDatabase = async () => {
    await connectDB();
    try {
        console.log('🔄 Iniciando actualización de versiones...');
        
        // Usamos un loop para actualizar cada juego por su id_interno
        for (const game of updatedGames) {
            await Game.findOneAndUpdate(
                { id_interno: game.id_interno },
                { version_actual: game.version_actual }
            );
        }
        
        console.log('✅ Todos los juegos han sido actualizados a las versiones de 2026.');
    } catch (error) {
        console.error('❌ Error al actualizar:', error);
    } finally {
        process.exit();
    }
};

updateDatabase();