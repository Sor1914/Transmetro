const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/lineas', (req, res) => {
  res.json(baseDatos.prepare(`
    SELECT l.nombre AS linea, m.nombre AS municipalidad, l.distancia_total, l.estado,
           COUNT(DISTINCT e.id_estacion) AS estaciones,
           COUNT(DISTINCT b.id_bus) AS buses
    FROM lineas l
    LEFT JOIN municipalidades m ON m.id_municipalidad = l.id_municipalidad
    LEFT JOIN estaciones e ON e.id_linea = l.id_linea
    LEFT JOIN buses b ON b.id_linea = l.id_linea
    GROUP BY l.id_linea
  `).all());
});

router.get('/estaciones', (req, res) => {
  res.json(baseDatos.prepare(`
    SELECT e.nombre AS estacion, l.nombre AS linea, m.nombre AS municipalidad,
           e.ubicacion, e.capacidad_maxima, e.ocupacion_actual, e.cantidad_accesos, e.cantidad_guardias
    FROM estaciones e
    LEFT JOIN lineas l ON l.id_linea = e.id_linea
    LEFT JOIN municipalidades m ON m.id_municipalidad = e.id_municipalidad
  `).all());
});

router.get('/buses', (req, res) => {
  res.json(baseDatos.prepare(`
    SELECT b.codigo_bus, b.placa, l.nombre AS linea, b.capacidad_maxima,
           b.ocupacion_actual, b.parqueo_asignado, b.estado
    FROM buses b
    LEFT JOIN lineas l ON l.id_linea = b.id_linea
  `).all());
});

router.get('/pilotos', (req, res) => {
  res.json(baseDatos.prepare('SELECT nombre, dpi, telefono, direccion, nivel_educativo, estado FROM pilotos').all());
});

router.get('/alertas', (req, res) => {
  res.json(baseDatos.prepare('SELECT tipo_alerta, descripcion, fecha, estado FROM alertas ORDER BY id_alerta DESC').all());
});

router.get('/recorridos', (req, res) => {
  res.json(baseDatos.prepare(`
    SELECT r.fecha, b.codigo_bus, p.nombre AS piloto, l.nombre AS linea,
           e.nombre AS estacion, r.hora_llegada, r.hora_salida, r.pasajeros_actuales, r.observaciones
    FROM recorridos r
    LEFT JOIN buses b ON b.id_bus = r.id_bus
    LEFT JOIN pilotos p ON p.id_piloto = r.id_piloto
    LEFT JOIN lineas l ON l.id_linea = r.id_linea
    LEFT JOIN estaciones e ON e.id_estacion = r.id_estacion
  `).all());
});

module.exports = router;
