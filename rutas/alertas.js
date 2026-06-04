const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/', (req, res) => {
  const registros = baseDatos.prepare('SELECT * FROM alertas ORDER BY id_alerta DESC').all();
  res.json(registros);
});

router.post('/generar', (req, res) => {
  const fecha = new Date().toISOString().slice(0, 10);
  let generadas = 0;

  const estaciones = baseDatos.prepare('SELECT * FROM estaciones').all();
  const insertarAlerta = baseDatos.prepare('INSERT INTO alertas (tipo_alerta, descripcion, fecha, estado) VALUES (?, ?, ?, ?)');

  estaciones.forEach(estacion => {
    if (estacion.ocupacion_actual > estacion.capacidad_maxima * 0.5) {
      insertarAlerta.run('Sobrecapacidad', `La estación ${estacion.nombre} supera el 50% de su capacidad.`, fecha, 'Activa');
      generadas++;
    }
  });

  const buses = baseDatos.prepare('SELECT * FROM buses').all();
  buses.forEach(bus => {
    if (bus.ocupacion_actual < bus.capacidad_maxima * 0.25) {
      insertarAlerta.run('Baja ocupación', `El bus ${bus.codigo_bus} no alcanza el 25% de ocupación y debe esperar 5 minutos adicionales.`, fecha, 'Activa');
      generadas++;
    }
  });

  res.json({ mensaje: 'Proceso de alertas finalizado', generadas });
});

router.get('/:id', (req, res) => {
  const registro = baseDatos.prepare('SELECT * FROM alertas WHERE id_alerta = ?').get(req.params.id);
  if (!registro) return res.status(404).json({ mensaje: 'Registro no encontrado' });
  res.json(registro);
});

router.post('/', (req, res) => {
  const { tipo_alerta, descripcion, fecha, estado } = req.body;
  const resultado = baseDatos.prepare('INSERT INTO alertas (tipo_alerta, descripcion, fecha, estado) VALUES (?, ?, ?, ?)')
    .run(tipo_alerta, descripcion, fecha, estado);
  res.json({ mensaje: 'Registro creado correctamente', id: resultado.lastInsertRowid });
});

router.put('/:id', (req, res) => {
  const { tipo_alerta, descripcion, fecha, estado } = req.body;
  baseDatos.prepare('UPDATE alertas SET tipo_alerta = ?, descripcion = ?, fecha = ?, estado = ? WHERE id_alerta = ?')
    .run(tipo_alerta, descripcion, fecha, estado, req.params.id);
  res.json({ mensaje: 'Registro actualizado correctamente' });
});

router.delete('/:id', (req, res) => {
  baseDatos.prepare('DELETE FROM alertas WHERE id_alerta = ?').run(req.params.id);
  res.json({ mensaje: 'Registro eliminado correctamente' });
});

module.exports = router;
