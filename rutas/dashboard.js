const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.get('/resumen', (req, res) => {
  const resumen = {
    lineas: baseDatos.prepare('SELECT COUNT(*) AS total FROM lineas').get().total,
    estaciones: baseDatos.prepare('SELECT COUNT(*) AS total FROM estaciones').get().total,
    buses: baseDatos.prepare('SELECT COUNT(*) AS total FROM buses').get().total,
    pilotos: baseDatos.prepare('SELECT COUNT(*) AS total FROM pilotos').get().total,
    alertas: baseDatos.prepare("SELECT COUNT(*) AS total FROM alertas WHERE estado = 'Activa'").get().total
  };

  const ocupacionLineas = baseDatos.prepare(`
    SELECT l.nombre, COALESCE(ROUND(AVG((b.ocupacion_actual * 100.0) / b.capacidad_maxima), 2), 0) AS porcentaje
    FROM lineas l
    LEFT JOIN buses b ON b.id_linea = l.id_linea
    GROUP BY l.id_linea
  `).all();

  const ultimasAlertas = baseDatos.prepare('SELECT * FROM alertas ORDER BY id_alerta DESC LIMIT 5').all();

  res.json({ resumen, ocupacionLineas, ultimasAlertas });
});

module.exports = router;
