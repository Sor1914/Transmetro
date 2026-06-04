const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare(`SELECT e.*, l.nombre AS linea, m.nombre AS municipalidad
FROM estaciones e
LEFT JOIN lineas l ON l.id_linea = e.id_linea
LEFT JOIN municipalidades m ON m.id_municipalidad = e.id_municipalidad
ORDER BY e.id_estacion DESC`).all();
  res.json(registros);
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM estaciones WHERE id_estacion = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  try {
    const resultado = baseDatos.prepare('INSERT INTO estaciones (nombre, id_linea, id_municipalidad, ubicacion, capacidad_maxima, ocupacion_actual, cantidad_accesos, cantidad_guardias, operador_asignado, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(req.body.nombre, req.body.id_linea, req.body.id_municipalidad, req.body.ubicacion, req.body.capacidad_maxima, req.body.ocupacion_actual, req.body.cantidad_accesos, req.body.cantidad_guardias, req.body.operador_asignado, req.body.estado);
    res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible crear el registro', detalle: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    baseDatos.prepare('UPDATE estaciones SET nombre = ?, id_linea = ?, id_municipalidad = ?, ubicacion = ?, capacidad_maxima = ?, ocupacion_actual = ?, cantidad_accesos = ?, cantidad_guardias = ?, operador_asignado = ?, estado = ? WHERE id_estacion = ?')
      .run(req.body.nombre, req.body.id_linea, req.body.id_municipalidad, req.body.ubicacion, req.body.capacidad_maxima, req.body.ocupacion_actual, req.body.cantidad_accesos, req.body.cantidad_guardias, req.body.operador_asignado, req.body.estado, req.params.id);
    res.json({ mensaje: 'Registro actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible actualizar el registro', detalle: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    baseDatos.prepare('DELETE FROM estaciones WHERE id_estacion = ?').run(req.params.id);
    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible eliminar el registro', detalle: error.message });
  }
});

module.exports = router;
