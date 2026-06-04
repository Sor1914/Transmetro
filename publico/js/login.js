const formularioLogin = document.getElementById('formularioLogin');
const mensajeLogin = document.getElementById('mensajeLogin');

formularioLogin.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const datos = {
    usuario: document.getElementById('usuario').value,
    contrasena: document.getElementById('contrasena').value
  };

  const respuesta = await fetch('/api/autenticacion/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    mensajeLogin.textContent = resultado.mensaje;
    mensajeLogin.className = 'mensaje error';
    return;
  }

  mensajeLogin.textContent = resultado.mensaje;
  mensajeLogin.className = 'mensaje exito';
  window.location.href = '/index.html';
});
