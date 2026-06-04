const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare(`SELECT l.*, m.nombre AS municipalidad
FROM lineas l
LEFT JOIN municipalidades m ON m.id_municipalidad = l.id_municipalidad
ORDER BY l.id_linea DESC`).all();
  res.json(registros);
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM lineas WHERE id_linea = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  try {
    const resultado = baseDatos.prepare('INSERT INTO lineas (nombre, id_municipalidad, distancia_total, estado) VALUES (?, ?, ?, ?)')
      .run(req.body.nombre, req.body.id_municipalidad, req.body.distancia_total, req.body.estado);
    res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible crear el registro', detalle: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    baseDatos.prepare('UPDATE lineas SET nombre = ?, id_municipalidad = ?, distancia_total = ?, estado = ? WHERE id_linea = ?')
      .run(req.body.nombre, req.body.id_municipalidad, req.body.distancia_total, req.body.estado, req.params.id);
    res.json({ mensaje: 'Registro actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible actualizar el registro', detalle: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    baseDatos.prepare('DELETE FROM lineas WHERE id_linea = ?').run(req.params.id);
    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible eliminar el registro', detalle: error.message });
  }
});

module.exports = router;
