// TíoBox: Tarjeta -> Elección -> Revelación -> (Volver a abrir) -> Tarjeta.
// Sin estado guardado: recargar siempre vuelve a la Tarjeta.
(function () {
  'use strict';

  var pantallas = {
    tarjeta: document.getElementById('tarjeta'),
    eleccion: document.getElementById('eleccion'),
    revelacion: document.getElementById('revelacion')
  };
  var eleccionTexto = document.querySelector('[data-eleccion-texto]');
  var timers = [];

  function mostrar(nombre) {
    Object.keys(pantallas).forEach(function (clave) {
      pantallas[clave].hidden = clave !== nombre;
    });
    document.body.setAttribute('data-pantalla', nombre);
    var titulo = pantallas[nombre].querySelector('.screen-title');
    titulo.focus();
  }

  function despues(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function cancelarTodo() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function revelar(eleccion) {
    cancelarTodo();
    eleccionTexto.textContent = '';
    mostrar('revelacion');
    // Cambiar el contenido de la región aria-live después de mostrarla
    // para que el lector de pantalla lo anuncie.
    despues(50, function () {
      eleccionTexto.textContent = eleccion;
    });
  }

  function reiniciar() {
    cancelarTodo();
    eleccionTexto.textContent = '';
    mostrar('tarjeta');
  }

  document.addEventListener('click', function (evento) {
    var boton = evento.target.closest('button[data-action]');
    if (!boton) return;
    var accion = boton.getAttribute('data-action');
    if (accion === 'abrir') mostrar('eleccion');
    else if (accion === 'elegir') revelar(boton.getAttribute('data-eleccion'));
    else if (accion === 'reiniciar') reiniciar();
  });
})();
