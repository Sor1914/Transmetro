const baseDatos = require('./conexion');

function inicializarBaseDatos() {
  baseDatos.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id_usuario INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT NOT NULL UNIQUE,
      contrasena TEXT NOT NULL,
      nombre TEXT NOT NULL,
      rol TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'Activo'
    );

    CREATE TABLE IF NOT EXISTS municipalidades (
      id_municipalidad INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      departamento TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'Activo'
    );

    CREATE TABLE IF NOT EXISTS lineas (
      id_linea INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      id_municipalidad INTEGER,
      distancia_total REAL DEFAULT 0,
      estado TEXT NOT NULL DEFAULT 'Activa',
      FOREIGN KEY (id_municipalidad) REFERENCES municipalidades(id_municipalidad)
    );

    CREATE TABLE IF NOT EXISTS estaciones (
      id_estacion INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      id_linea INTEGER,
      id_municipalidad INTEGER,
      ubicacion TEXT NOT NULL,
      capacidad_maxima INTEGER NOT NULL,
      ocupacion_actual INTEGER NOT NULL DEFAULT 0,
      cantidad_accesos INTEGER NOT NULL DEFAULT 1,
      cantidad_guardias INTEGER NOT NULL DEFAULT 1,
      operador_asignado TEXT,
      estado TEXT NOT NULL DEFAULT 'Activa',
      FOREIGN KEY (id_linea) REFERENCES lineas(id_linea),
      FOREIGN KEY (id_municipalidad) REFERENCES municipalidades(id_municipalidad)
    );

    CREATE TABLE IF NOT EXISTS buses (
      id_bus INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo_bus TEXT NOT NULL UNIQUE,
      placa TEXT NOT NULL,
      id_linea INTEGER,
      capacidad_maxima INTEGER NOT NULL,
      ocupacion_actual INTEGER NOT NULL DEFAULT 0,
      parqueo_asignado TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'Operando',
      FOREIGN KEY (id_linea) REFERENCES lineas(id_linea)
    );

    CREATE TABLE IF NOT EXISTS pilotos (
      id_piloto INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      dpi TEXT NOT NULL,
      telefono TEXT NOT NULL,
      direccion TEXT NOT NULL,
      nivel_educativo TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'Activo'
    );

    CREATE TABLE IF NOT EXISTS recorridos (
      id_recorrido INTEGER PRIMARY KEY AUTOINCREMENT,
      id_bus INTEGER,
      id_piloto INTEGER,
      id_linea INTEGER,
      id_estacion INTEGER,
      fecha TEXT NOT NULL,
      hora_llegada TEXT NOT NULL,
      hora_salida TEXT NOT NULL,
      pasajeros_actuales INTEGER NOT NULL,
      observaciones TEXT,
      FOREIGN KEY (id_bus) REFERENCES buses(id_bus),
      FOREIGN KEY (id_piloto) REFERENCES pilotos(id_piloto),
      FOREIGN KEY (id_linea) REFERENCES lineas(id_linea),
      FOREIGN KEY (id_estacion) REFERENCES estaciones(id_estacion)
    );

    CREATE TABLE IF NOT EXISTS alertas (
      id_alerta INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo_alerta TEXT NOT NULL,
      descripcion TEXT NOT NULL,
      fecha TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'Activa'
    );
  `);

  const usuarioExiste = baseDatos.prepare('SELECT COUNT(*) AS total FROM usuarios').get().total;
  if (usuarioExiste === 0) {
    baseDatos.prepare(`INSERT INTO usuarios (usuario, contrasena, nombre, rol, estado) VALUES (?, ?, ?, ?, ?)`)
      .run('admin', 'admin123', 'Administrador del Sistema', 'Administrador', 'Activo');
  }

  const datosExiste = baseDatos.prepare('SELECT COUNT(*) AS total FROM municipalidades').get().total;
  if (datosExiste === 0) {
    const insertarMunicipalidad = baseDatos.prepare('INSERT INTO municipalidades (nombre, departamento, estado) VALUES (?, ?, ?)');
    insertarMunicipalidad.run('Municipalidad de Guatemala', 'Guatemala', 'Activo');
    insertarMunicipalidad.run('Municipalidad de Villa Nueva', 'Guatemala', 'Activo');

    const insertarLinea = baseDatos.prepare('INSERT INTO lineas (nombre, id_municipalidad, distancia_total, estado) VALUES (?, ?, ?, ?)');
    insertarLinea.run('Línea 12', 1, 18.4, 'Activa');
    insertarLinea.run('Línea 13', 1, 10.2, 'Activa');
    insertarLinea.run('Línea 18', 1, 15.7, 'Activa');

    const insertarEstacion = baseDatos.prepare(`INSERT INTO estaciones
      (nombre, id_linea, id_municipalidad, ubicacion, capacidad_maxima, ocupacion_actual, cantidad_accesos, cantidad_guardias, operador_asignado, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    insertarEstacion.run('Centra Sur', 1, 1, 'Zona 12', 500, 380, 6, 6, 'Operador Centra Sur', 'Activa');
    insertarEstacion.run('Trébol', 1, 1, 'Zona 11', 350, 210, 4, 4, 'Operador Trébol', 'Activa');
    insertarEstacion.run('Plaza Municipal', 2, 1, 'Centro Cívico', 280, 120, 3, 3, 'Operador Municipal', 'Activa');

    const insertarBus = baseDatos.prepare(`INSERT INTO buses
      (codigo_bus, placa, id_linea, capacidad_maxima, ocupacion_actual, parqueo_asignado, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?)`);
    insertarBus.run('TM-124', 'C-145BRT', 1, 160, 120, 'Parqueo Centra Sur', 'Operando');
    insertarBus.run('TM-087', 'C-778BRT', 2, 150, 30, 'Parqueo Periférico', 'Operando');
    insertarBus.run('TM-110', 'C-910BRT', 3, 150, 20, 'Parqueo Norte', 'Operando');

    const insertarPiloto = baseDatos.prepare(`INSERT INTO pilotos
      (nombre, dpi, telefono, direccion, nivel_educativo, estado)
      VALUES (?, ?, ?, ?, ?, ?)`);
    insertarPiloto.run('Carlos Méndez', '0000 00000 0000', '5555-5555', 'Ciudad de Guatemala', 'Diversificado', 'Activo');
    insertarPiloto.run('María López', '1111 11111 1111', '4444-4444', 'Villa Nueva', 'Universitario', 'Activo');

    const insertarRecorrido = baseDatos.prepare(`INSERT INTO recorridos
      (id_bus, id_piloto, id_linea, id_estacion, fecha, hora_llegada, hora_salida, pasajeros_actuales, observaciones)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    insertarRecorrido.run(1, 1, 1, 1, '2026-06-04', '07:30', '07:40', 120, 'Recorrido normal');
    insertarRecorrido.run(2, 2, 2, 3, '2026-06-04', '08:10', '08:20', 30, 'Baja ocupación');

    const insertarAlerta = baseDatos.prepare('INSERT INTO alertas (tipo_alerta, descripcion, fecha, estado) VALUES (?, ?, ?, ?)');
    insertarAlerta.run('Sobrecapacidad', 'La estación Centra Sur supera el 50% de su capacidad.', '2026-06-04', 'Activa');
    insertarAlerta.run('Baja ocupación', 'El bus TM-110 no alcanza el 25% de ocupación y debe esperar 5 minutos adicionales.', '2026-06-04', 'Activa');
  }
}

module.exports = { inicializarBaseDatos };
