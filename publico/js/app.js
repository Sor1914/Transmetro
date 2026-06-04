const modulos = [
  { clave: 'dashboard', titulo: 'Dashboard' },
  { clave: 'municipalidades', titulo: 'Municipalidades' },
  { clave: 'lineas', titulo: 'Líneas' },
  { clave: 'estaciones', titulo: 'Estaciones' },
  { clave: 'buses', titulo: 'Buses' },
  { clave: 'pilotos', titulo: 'Pilotos' },
  { clave: 'recorridos', titulo: 'Recorridos' },
  { clave: 'alertas', titulo: 'Alertas' },
  { clave: 'reportes', titulo: 'Reportes' }
];

const configuraciones = {
  municipalidades: {
    api: '/api/municipalidades',
    id: 'id_municipalidad',
    titulo: 'Gestión de Municipalidades',
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'departamento', etiqueta: 'Departamento', tipo: 'text' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Activo', 'Inactivo'] }
    ],
    columnas: ['nombre', 'departamento', 'estado']
  },
  lineas: {
    api: '/api/lineas',
    id: 'id_linea',
    titulo: 'Gestión de Líneas',
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'id_municipalidad', etiqueta: 'Municipalidad', tipo: 'select-api', api: '/api/municipalidades', valor: 'id_municipalidad', texto: 'nombre' },
      { nombre: 'distancia_total', etiqueta: 'Distancia total (km)', tipo: 'number' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Activa', 'Inactiva'] }
    ],
    columnas: ['nombre', 'municipalidad', 'distancia_total', 'estado']
  },
  estaciones: {
    api: '/api/estaciones',
    id: 'id_estacion',
    titulo: 'Gestión de Estaciones',
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'id_linea', etiqueta: 'Línea', tipo: 'select-api', api: '/api/lineas', valor: 'id_linea', texto: 'nombre' },
      { nombre: 'id_municipalidad', etiqueta: 'Municipalidad', tipo: 'select-api', api: '/api/municipalidades', valor: 'id_municipalidad', texto: 'nombre' },
      { nombre: 'ubicacion', etiqueta: 'Ubicación', tipo: 'text' },
      { nombre: 'capacidad_maxima', etiqueta: 'Capacidad máxima', tipo: 'number' },
      { nombre: 'ocupacion_actual', etiqueta: 'Ocupación actual', tipo: 'number' },
      { nombre: 'cantidad_accesos', etiqueta: 'Cantidad de accesos', tipo: 'number' },
      { nombre: 'cantidad_guardias', etiqueta: 'Cantidad de guardias', tipo: 'number' },
      { nombre: 'operador_asignado', etiqueta: 'Operador asignado', tipo: 'text' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Activa', 'Inactiva'] }
    ],
    columnas: ['nombre', 'linea', 'municipalidad', 'ubicacion', 'capacidad_maxima', 'ocupacion_actual', 'operador_asignado', 'estado']
  },
  buses: {
    api: '/api/buses',
    id: 'id_bus',
    titulo: 'Gestión de Buses',
    campos: [
      { nombre: 'codigo_bus', etiqueta: 'Código de bus', tipo: 'text' },
      { nombre: 'placa', etiqueta: 'Placa', tipo: 'text' },
      { nombre: 'id_linea', etiqueta: 'Línea', tipo: 'select-api', api: '/api/lineas', valor: 'id_linea', texto: 'nombre' },
      { nombre: 'capacidad_maxima', etiqueta: 'Capacidad máxima', tipo: 'number' },
      { nombre: 'ocupacion_actual', etiqueta: 'Ocupación actual', tipo: 'number' },
      { nombre: 'parqueo_asignado', etiqueta: 'Parqueo asignado', tipo: 'text' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Operando', 'Mantenimiento', 'Inactivo'] }
    ],
    columnas: ['codigo_bus', 'placa', 'linea', 'capacidad_maxima', 'ocupacion_actual', 'parqueo_asignado', 'estado']
  },
  pilotos: {
    api: '/api/pilotos',
    id: 'id_piloto',
    titulo: 'Gestión de Pilotos',
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'dpi', etiqueta: 'DPI', tipo: 'text' },
      { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'text' },
      { nombre: 'direccion', etiqueta: 'Dirección', tipo: 'text' },
      { nombre: 'nivel_educativo', etiqueta: 'Nivel educativo', tipo: 'text' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Activo', 'Inactivo'] }
    ],
    columnas: ['nombre', 'dpi', 'telefono', 'direccion', 'nivel_educativo', 'estado']
  },
  recorridos: {
    api: '/api/recorridos',
    id: 'id_recorrido',
    titulo: 'Control de Recorridos',
    campos: [
      { nombre: 'id_bus', etiqueta: 'Bus', tipo: 'select-api', api: '/api/buses', valor: 'id_bus', texto: 'codigo_bus' },
      { nombre: 'id_piloto', etiqueta: 'Piloto', tipo: 'select-api', api: '/api/pilotos', valor: 'id_piloto', texto: 'nombre' },
      { nombre: 'id_linea', etiqueta: 'Línea', tipo: 'select-api', api: '/api/lineas', valor: 'id_linea', texto: 'nombre' },
      { nombre: 'id_estacion', etiqueta: 'Estación', tipo: 'select-api', api: '/api/estaciones', valor: 'id_estacion', texto: 'nombre' },
      { nombre: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
      { nombre: 'hora_llegada', etiqueta: 'Hora llegada', tipo: 'time' },
      { nombre: 'hora_salida', etiqueta: 'Hora salida', tipo: 'time' },
      { nombre: 'pasajeros_actuales', etiqueta: 'Pasajeros actuales', tipo: 'number' },
      { nombre: 'observaciones', etiqueta: 'Observaciones', tipo: 'textarea' }
    ],
    columnas: ['fecha', 'codigo_bus', 'piloto', 'linea', 'estacion', 'hora_llegada', 'hora_salida', 'pasajeros_actuales']
  },
  alertas: {
    api: '/api/alertas',
    id: 'id_alerta',
    titulo: 'Gestión de Alertas',
    campos: [
      { nombre: 'tipo_alerta', etiqueta: 'Tipo de alerta', tipo: 'select', opciones: ['Sobrecapacidad', 'Baja ocupación', 'Operativa'] },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
      { nombre: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
      { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Activa', 'Resuelta'] }
    ],
    columnas: ['tipo_alerta', 'descripcion', 'fecha', 'estado']
  }
};

let moduloActual = 'dashboard';
let idEditando = null;

async function validarSesion() {
  const respuesta = await fetch('/api/autenticacion/sesion');
  if (!respuesta.ok) {
    window.location.href = '/login.html';
    return;
  }
  const usuario = await respuesta.json();
  document.getElementById('nombreUsuario').textContent = usuario.nombre;
}

function crearMenu() {
  const menu = document.getElementById('menuNavegacion');
  menu.innerHTML = '';
  modulos.forEach(modulo => {
    const boton = document.createElement('button');
    boton.className = `enlace-menu ${modulo.clave === moduloActual ? 'activo' : ''}`;
    boton.textContent = modulo.titulo;
    boton.onclick = () => cargarModulo(modulo.clave);
    menu.appendChild(boton);
  });
}

async function cargarModulo(clave) {
  moduloActual = clave;
  idEditando = null;
  crearMenu();
  const modulo = modulos.find(m => m.clave === clave);
  document.getElementById('tituloPantalla').textContent = modulo.titulo;

  if (clave === 'dashboard') return cargarDashboard();
  if (clave === 'reportes') return cargarReportes();
  return cargarCrud(clave);
}

async function cargarDashboard() {
  const contenedor = document.getElementById('contenidoAplicacion');
  const respuesta = await fetch('/api/dashboard/resumen');
  const datos = await respuesta.json();

  contenedor.innerHTML = `
    <div class="tarjetas">
      <div class="tarjeta"><span>Líneas</span><strong>${datos.resumen.lineas}</strong></div>
      <div class="tarjeta"><span>Estaciones</span><strong>${datos.resumen.estaciones}</strong></div>
      <div class="tarjeta"><span>Buses</span><strong>${datos.resumen.buses}</strong></div>
      <div class="tarjeta"><span>Pilotos</span><strong>${datos.resumen.pilotos}</strong></div>
      <div class="tarjeta"><span>Alertas activas</span><strong>${datos.resumen.alertas}</strong></div>
    </div>
    <div class="grid-dos">
      <div class="panel">
        <h3>Ocupación promedio por línea</h3>
        ${datos.ocupacionLineas.map(item => `
          <div class="barra-ocupacion">
            <span>${item.nombre}</span>
            <div><b style="width:${Math.min(item.porcentaje, 100)}%"></b></div>
            <small>${item.porcentaje}%</small>
          </div>
        `).join('')}
      </div>
      <div class="panel">
        <h3>Últimas alertas</h3>
        ${datos.ultimasAlertas.map(a => `
          <p><span class="badge alerta">${a.tipo_alerta}</span> ${a.descripcion}</p>
        `).join('')}
      </div>
    </div>
  `;
}

async function cargarCrud(clave) {
  const config = configuraciones[clave];
  const contenedor = document.getElementById('contenidoAplicacion');
  contenedor.innerHTML = `
    <div class="panel">
      <h2>${config.titulo}</h2>
      <form id="formularioRegistro" class="formulario"></form>
      <div class="acciones">
        <button class="boton-primario" id="botonGuardar">Guardar</button>
        <button class="boton-secundario" id="botonCancelar" type="button">Cancelar edición</button>
        ${clave === 'alertas' ? '<button class="boton-secundario" id="botonGenerarAlertas" type="button">Generar alertas automáticas</button>' : ''}
      </div>
      <div id="mensajeFormulario" class="mensaje"></div>
    </div>
    <div class="panel">
      <h3>Registros</h3>
      <input id="busquedaTabla" placeholder="Buscar en tabla...">
      <div class="tabla-contenedor" id="tablaRegistros"></div>
    </div>
  `;

  await construirFormulario(config);
  document.getElementById('botonGuardar').onclick = guardarRegistro;
  document.getElementById('botonCancelar').onclick = () => cargarCrud(clave);
  document.getElementById('busquedaTabla').oninput = () => cargarTabla(clave);

  if (clave === 'alertas') {
    document.getElementById('botonGenerarAlertas').onclick = async () => {
      await fetch('/api/alertas/generar', { method: 'POST' });
      cargarCrud('alertas');
    };
  }

  await cargarTabla(clave);
}

async function construirFormulario(config) {
  const formulario = document.getElementById('formularioRegistro');
  formulario.innerHTML = '';

  for (const campo of config.campos) {
    const grupo = document.createElement('div');
    const etiqueta = document.createElement('label');
    etiqueta.textContent = campo.etiqueta;
    grupo.appendChild(etiqueta);

    let control;
    if (campo.tipo === 'textarea') {
      control = document.createElement('textarea');
    } else if (campo.tipo === 'select' || campo.tipo === 'select-api') {
      control = document.createElement('select');
    } else {
      control = document.createElement('input');
      control.type = campo.tipo;
    }

    control.id = campo.nombre;
    control.name = campo.nombre;

    if (campo.tipo === 'select') {
      campo.opciones.forEach(opcion => {
        const elemento = document.createElement('option');
        elemento.value = opcion;
        elemento.textContent = opcion;
        control.appendChild(elemento);
      });
    }

    if (campo.tipo === 'select-api') {
      const respuesta = await fetch(campo.api);
      const registros = await respuesta.json();
      registros.forEach(registro => {
        const elemento = document.createElement('option');
        elemento.value = registro[campo.valor];
        elemento.textContent = registro[campo.texto];
        control.appendChild(elemento);
      });
    }

    grupo.appendChild(control);
    formulario.appendChild(grupo);
  }
}

async function cargarTabla(clave) {
  const config = configuraciones[clave];
  const respuesta = await fetch(config.api);
  const registros = await respuesta.json();
  const busqueda = (document.getElementById('busquedaTabla')?.value || '').toLowerCase();

  const filtrados = registros.filter(registro => JSON.stringify(registro).toLowerCase().includes(busqueda));

  const tabla = `
    <table>
      <thead>
        <tr>
          ${config.columnas.map(columna => `<th>${formatearTitulo(columna)}</th>`).join('')}
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        ${filtrados.map(registro => `
          <tr>
            ${config.columnas.map(columna => `<td>${registro[columna] ?? ''}</td>`).join('')}
            <td>
              <button class="boton-editar" onclick="editarRegistro('${clave}', ${registro[config.id]})">Editar</button>
              <button class="boton-peligro" onclick="eliminarRegistro('${clave}', ${registro[config.id]})">Eliminar</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('tablaRegistros').innerHTML = tabla;
}

async function guardarRegistro(evento) {
  evento.preventDefault();
  const config = configuraciones[moduloActual];
  const datos = {};

  config.campos.forEach(campo => {
    datos[campo.nombre] = document.getElementById(campo.nombre).value;
  });

  const url = idEditando ? `${config.api}/${idEditando}` : config.api;
  const metodo = idEditando ? 'PUT' : 'POST';

  const respuesta = await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();
  mostrarMensaje(resultado.mensaje, respuesta.ok);

  if (respuesta.ok) {
    idEditando = null;
    await cargarCrud(moduloActual);
  }
}

async function editarRegistro(clave, id) {
  const config = configuraciones[clave];
  const respuesta = await fetch(`${config.api}/${id}`);
  const registro = await respuesta.json();
  idEditando = id;

  config.campos.forEach(campo => {
    const control = document.getElementById(campo.nombre);
    if (control) control.value = registro[campo.nombre] ?? '';
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function eliminarRegistro(clave, id) {
  if (!confirm('¿Desea eliminar este registro?')) return;
  const config = configuraciones[clave];

  await fetch(`${config.api}/${id}`, { method: 'DELETE' });
  await cargarCrud(clave);
}

function mostrarMensaje(texto, correcto) {
  const mensaje = document.getElementById('mensajeFormulario');
  mensaje.textContent = texto;
  mensaje.className = correcto ? 'mensaje exito' : 'mensaje error';
}

async function cargarReportes() {
  const contenedor = document.getElementById('contenidoAplicacion');
  contenedor.innerHTML = `
    <div class="panel">
      <h2>Reportes del Sistema</h2>
      <p class="texto-ayuda">Seleccione un reporte para visualizar los datos. Puede imprimirlo o guardarlo como PDF desde el navegador.</p>
      <div class="acciones">
        <button class="boton-secundario" onclick="mostrarReporte('lineas')">Líneas</button>
        <button class="boton-secundario" onclick="mostrarReporte('estaciones')">Estaciones</button>
        <button class="boton-secundario" onclick="mostrarReporte('buses')">Buses</button>
        <button class="boton-secundario" onclick="mostrarReporte('pilotos')">Pilotos</button>
        <button class="boton-secundario" onclick="mostrarReporte('alertas')">Alertas</button>
        <button class="boton-secundario" onclick="mostrarReporte('recorridos')">Recorridos</button>
        <button class="boton-primario" onclick="window.print()">Imprimir / PDF</button>
      </div>
    </div>
    <div class="panel">
      <h3 id="tituloReporte">Vista previa del reporte</h3>
      <div id="tablaReporte" class="tabla-contenedor"></div>
    </div>
  `;
  mostrarReporte('lineas');
}

async function mostrarReporte(tipo) {
  const respuesta = await fetch(`/api/reportes/${tipo}`);
  const registros = await respuesta.json();
  document.getElementById('tituloReporte').textContent = `Reporte de ${formatearTitulo(tipo)}`;

  if (registros.length === 0) {
    document.getElementById('tablaReporte').innerHTML = '<p>No hay datos para mostrar.</p>';
    return;
  }

  const columnas = Object.keys(registros[0]);
  document.getElementById('tablaReporte').innerHTML = `
    <table>
      <thead>
        <tr>${columnas.map(c => `<th>${formatearTitulo(c)}</th>`).join('')}</tr>
      </thead>
      <tbody>
        ${registros.map(registro => `
          <tr>${columnas.map(c => `<td>${registro[c] ?? ''}</td>`).join('')}</tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function formatearTitulo(texto) {
  return texto.replaceAll('_', ' ').replace(/\b\w/g, letra => letra.toUpperCase());
}

document.getElementById('botonSalir').onclick = async () => {
  await fetch('/api/autenticacion/salir', { method: 'POST' });
  window.location.href = '/login.html';
};

validarSesion().then(() => {
  crearMenu();
  cargarModulo('dashboard');
});
