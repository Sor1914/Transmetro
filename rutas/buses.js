const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare(`SELECT b.*, l.nombre AS linea
FROM buses b
LEFT JOIN lineas l ON l.id_linea = b.id_linea
ORDER BY b.id_bus DESC`).all();
  res.json(registros);
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM buses WHERE id_bus = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  try {
    const resultado = baseDatos.prepare('INSERT INTO buses (codigo_bus, placa, id_linea, capacidad_maxima, ocupacion_actual, parqueo_asignado, estado) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(req.body.codigo_bus, req.body.placa, req.body.id_linea, req.body.capacidad_maxima, req.body.ocupacion_actual, req.body.parqueo_asignado, req.body.estado);
    res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible crear el registro', detalle: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    baseDatos.prepare('UPDATE buses SET codigo_bus = ?, placa = ?, id_linea = ?, capacidad_maxima = ?, ocupacion_actual = ?, parqueo_asignado = ?, estado = ? WHERE id_bus = ?')
      .run(req.body.codigo_bus, req.body.placa, req.body.id_linea, req.body.capacidad_maxima, req.body.ocupacion_actual, req.body.parqueo_asignado, req.body.estado, req.params.id);
    res.json({ mensaje: 'Registro actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible actualizar el registro', detalle: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    baseDatos.prepare('DELETE FROM buses WHERE id_bus = ?').run(req.params.id);
    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible eliminar el registro', detalle: error.message });
  }
});

module.exports = router;
