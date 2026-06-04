const express = require('express');
const session = require('express-session');
const path = require('path');
const { inicializarBaseDatos } = require('./base_datos/inicializar');

const app = express();
const puerto = 3000;

inicializarBaseDatos();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'clave_academica_transmetro',
  resave: false,
  saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, 'publico')));

function validarSesion(req, res, next) {
  if (req.session && req.session.usuario) {
    next();
  } else {
    res.status(401).json({ mensaje: 'Sesión no válida' });
  }
}

app.use('/api/autenticacion', require('./rutas/autenticacion'));
app.use('/api/dashboard', validarSesion, require('./rutas/dashboard'));
app.use('/api/municipalidades', validarSesion, require('./rutas/municipalidades'));
app.use('/api/lineas', validarSesion, require('./rutas/lineas'));
app.use('/api/estaciones', validarSesion, require('./rutas/estaciones'));
app.use('/api/buses', validarSesion, require('./rutas/buses'));
app.use('/api/pilotos', validarSesion, require('./rutas/pilotos'));
app.use('/api/recorridos', validarSesion, require('./rutas/recorridos'));
app.use('/api/alertas', validarSesion, require('./rutas/alertas'));
app.use('/api/reportes', validarSesion, require('./rutas/reportes'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'publico', 'login.html'));
});

app.listen(puerto, () => {
  console.log(`Sistema Transmetro ejecutándose en http://localhost:${puerto}`);
});
