const Database = require('better-sqlite3');
const path = require('path');

const rutaBaseDatos = path.join(__dirname, 'transmetro.db');
const baseDatos = new Database(rutaBaseDatos);

baseDatos.pragma('foreign_keys = ON');

module.exports = baseDatos;
