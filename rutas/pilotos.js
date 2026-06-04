const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare(`SELECT * FROM pilotos ORDER BY id_piloto DESC`).all();
  res.json(registros);
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM pilotos WHERE id_piloto = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  try {
    const resultado = baseDatos.prepare('INSERT INTO pilotos (nombre, dpi, telefono, direccion, nivel_educativo, estado) VALUES (?, ?, ?, ?, ?, ?)')
      .run(req.body.nombre, req.body.dpi, req.body.telefono, req.body.direccion, req.body.nivel_educativo, req.body.estado);
    res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible crear el registro', detalle: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    baseDatos.prepare('UPDATE pilotos SET nombre = ?, dpi = ?, telefono = ?, direccion = ?, nivel_educativo = ?, estado = ? WHERE id_piloto = ?')
      .run(req.body.nombre, req.body.dpi, req.body.telefono, req.body.direccion, req.body.nivel_educativo, req.body.estado, req.params.id);
    res.json({ mensaje: 'Registro actualizado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible actualizar el registro', detalle: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    baseDatos.prepare('DELETE FROM pilotos WHERE id_piloto = ?').run(req.params.id);
    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ mensaje: 'No fue posible eliminar el registro', detalle: error.message });
  }
});

module.exports = router;
