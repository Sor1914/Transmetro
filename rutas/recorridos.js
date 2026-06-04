const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare(`SELECT r.*, b.codigo_bus, p.nombre AS piloto, l.nombre AS linea, e.nombre AS estacion
FROM recorridos r
LEFT JOIN buses b ON b.id_bus = r.id_bus
LEFT JOIN pilotos p ON p.id_piloto = r.id_piloto
LEFT JOIN lineas l ON l.id_linea = r.id_linea
LEFT JOIN estaciones e ON e.id_estacion = r.id_estacion
ORDER BY r.id_recorrido DESC`).all();
  res.json(registros);
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM recorridos WHERE id_recorrido = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  try {
    const resultado = baseDatos.prepare('INSERT INTO recorridos (id_bus, id_piloto, id_linea, id_estacion, fecha, hora_llegada, hora_salida, pasajeros_actuales, observaciones) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(req.body.id_bus, req.body.id_piloto, req.body.id_linea, req.body.id_estacion, req.body.fecha, req.body.hora_llegada, req.body.hora_salida, req.body.pasajeros_actuales, req.body.observaciones);
    res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible crear el registro', detalle: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    baseDatos.prepare('UPDATE recorridos SET id_bus = ?, id_piloto = ?, id_linea = ?, id_estacion = ?, fecha = ?, hora_llegada = ?, hora_salida = ?, pasajeros_actuales = ?, observaciones = ? WHERE id_recorrido = ?')
      .run(req.body.id_bus, req.body.id_piloto, req.body.id_linea, req.body.id_estacion, req.body.fecha, req.body.hora_llegada, req.body.hora_salida, req.body.pasajeros_actuales, req.body.observaciones, req.params.id);
    res.json({ mensaje: 'Registro actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible actualizar el registro', detalle: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    baseDatos.prepare('DELETE FROM recorridos WHERE id_recorrido = ?').run(req.params.id);
    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible eliminar el registro', detalle: error.message });
  }
});

module.exports = router;
