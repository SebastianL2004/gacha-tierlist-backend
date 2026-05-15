// seedGames.js
const connectDB = require('./config/db');
const Game = require('./models/Game');

const games = [
    {
        id_interno: 'genshin',
        nombre: 'Genshin Impact',
        version_actual: '4.7',
        desarrollador: 'HoYoverse',
        imagen_portada: '/assets/covers/genshin.png'
    },
    {
        id_interno: 'honkai_sr',
        nombre: 'Honkai: Star Rail',
        version_actual: '2.3',
        desarrollador: 'HoYoverse',
        imagen_portada: '/assets/covers/hkr.png'
    },
    {
        id_interno: 'wuwa',
        nombre: 'Wuthering Waves',
        version_actual: '1.1',
        desarrollador: 'Kuro Games',
        imagen_portada: '/assets/covers/wuwa.png'
    },
    {
        id_interno: 'solo_leveling',
        nombre: 'Solo Leveling: Arise',
        version_actual: '1.0',
        desarrollador: 'Netmarble',
        imagen_portada: '/assets/covers/solo_leveling.png'
    },
    {
        id_interno: 'pgr',
        nombre: 'Punishing: Gray Raven',
        version_actual: 'Grand Blue',
        desarrollador: 'Kuro Games',
        imagen_portada: '/assets/covers/pgr.png'
    },
    {
        id_interno: 'zzz',
        nombre: 'Zenless Zone Zero',
        version_actual: '1.0',
        desarrollador: 'HoYoverse',
        imagen_portada: '/assets/covers/zzz.png'
    },
    {
        id_interno: 'neverness',
        nombre: 'Neverness to Everness',
        version_actual: 'Próximamente',
        desarrollador: 'Hotta Studio',
        imagen_portada: '/assets/covers/nte.png'
    },
    {
        id_interno: 'duet_night',
        nombre: 'Duet Night Abyss',
        version_actual: 'Próximamente',
        desarrollador: 'Hero Games',
        imagen_portada: '/assets/covers/dna.png'
    }
];

const seedDB = async () => {
    await connectDB();
    try {
        // Borramos lo que haya en la colección para no duplicar si lo corres varias veces
        await Game.deleteMany({});
        // Insertamos los 8 juegos
        await Game.insertMany(games);
        console.log('✅ Los 8 juegos han sido cargados exitosamente en gacha_db');
    } catch (error) {
        console.error('❌ Error al poblar la base de datos:', error);
    } finally {
        process.exit();
    }
};

seedDB();