const express = require('express');
const router = express.Router();
const baseDatos = require('../base_datos/conexion');

router.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;
  const registro = baseDatos.prepare('SELECT * FROM usuarios WHERE usuario = ? AND contrasena = ? AND estado = ?')
    .get(usuario, contrasena, 'Activo');

  if (!registro) {
    return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
  }

  req.session.usuario = {
    id_usuario: registro.id_usuario,
    usuario: registro.usuario,
    nombre: registro.nombre,
    rol: registro.rol
  };

  res.json({ mensaje: 'Inicio de sesión correcto', usuario: req.session.usuario });
});

router.get('/sesion', (req, res) => {
  if (!req.session.usuario) {
    return res.status(401).json({ mensaje: 'Sin sesión activa' });
  }
  res.json(req.session.usuario);
});

router.post('/salir', (req, res) => {
  req.session.destroy(() => {
    res.json({ mensaje: 'Sesión cerrada correctamente' });
  });
});

module.exports = router;
