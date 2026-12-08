// TíoBox: Tarjeta -> Elección -> Revelación -> (Volver a abrir) -> Tarjeta.
// Sin estado guardado: recargar siempre vuelve a la Tarjeta.
(function () {
  'use strict';

  var pantallas = {
    tarjeta: document.getElementById('tarjeta'),
    eleccion: document.getElementById('eleccion'),
    revelacion: document.getElementById('revelacion')
  };
  var revelacion = pantallas.revelacion;
  var eleccionTexto = document.querySelector('[data-eleccion-texto]');
  var FASES = ['fase-caja', 'fase-abierta', 'fase-giro', 'fase-titular', 'fase-final'];
  var timers = [];

  function menosMovimiento() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function mostrar(nombre) {
    Object.keys(pantallas).forEach(function (clave) {
      pantallas[clave].hidden = clave !== nombre;
    });
    document.body.setAttribute('data-pantalla', nombre);
    pantallas[nombre].querySelector('.screen-title').focus();
  }

  function despues(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function fase(nombre) {
    revelacion.classList.add(nombre);
  }

  function resetear() {
    timers.forEach(clearTimeout);
    timers = [];
    confetti.parar();
    FASES.forEach(function (f) { revelacion.classList.remove(f); });
    revelacion.classList.remove('sin-movimiento');
    eleccionTexto.textContent = '';
  }

  // El texto de la elección se escribe recién cuando aparece la línea del giro:
  // al cambiar el contenido de la región aria-live, el lector de pantalla la anuncia.
  function anunciar(eleccion) {
    eleccionTexto.textContent = eleccion;
  }

  function revelar(eleccion) {
    resetear();

    if (menosMovimiento()) {
      // Todo de una, con un simple fundido: sin temblor, confetti ni vibración.
      revelacion.classList.add('sin-movimiento');
      FASES.forEach(fase);
      mostrar('revelacion');
      despues(50, function () { anunciar(eleccion); });
      return;
    }

    fase('fase-caja');
    mostrar('revelacion');
    despues(1000, function () { fase('fase-abierta'); });
    despues(1300, function () { fase('fase-giro'); anunciar(eleccion); });
    despues(1900, function () {
      fase('fase-titular');
      confetti.lanzar();
      if (typeof navigator.vibrate === 'function') navigator.vibrate([80, 40, 120]);
    });
    despues(2600, function () { fase('fase-final'); });
  }

  function reiniciar() {
    resetear();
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

  // ---------- Confetti propio en canvas ----------
  var confetti = (function () {
    var canvas = document.querySelector('canvas.confetti');
    var ctx = canvas.getContext('2d');
    var COLORES = ['#A84B24', '#C2622F', '#E0A526', '#4E6B53', '#A9BFA3', '#F3E4C8'];
    var DURACION = 4500; // ms: después de esto se corta sí o sí
    var piezas = [];
    var raf = 0;
    var corte = 0;
    var inicio = 0;
    var ancho = 0;
    var alto = 0;

    function medir() {
      var dpr = window.devicePixelRatio || 1;
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.round(ancho * dpr);
      canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function crearPieza() {
      return {
        x: ancho / 2 + (Math.random() - 0.5) * ancho * 0.3,
        y: alto * 0.35,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 11 - 4,
        giro: Math.random() * Math.PI,
        vGiro: (Math.random() - 0.5) * 0.3,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        color: COLORES[Math.floor(Math.random() * COLORES.length)]
      };
    }

    function cuadro(ahora) {
      var transcurrido = ahora - inicio;
      ctx.clearRect(0, 0, ancho, alto);
      var vivas = 0;
      for (var i = 0; i < piezas.length; i++) {
        var p = piezas[i];
        p.vy += 0.28;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.giro += p.vGiro;
        if (p.y > alto + 20) continue;
        vivas++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.giro);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.giro * 2)));
        ctx.restore();
      }
      if (vivas === 0 || transcurrido > DURACION) parar();
      else raf = requestAnimationFrame(cuadro);
    }

    function lanzar() {
      parar();
      medir();
      piezas = [];
      for (var i = 0; i < 160; i++) piezas.push(crearPieza());
      canvas.classList.add('activo');
      inicio = performance.now();
      raf = requestAnimationFrame(cuadro);
      // Red de seguridad: si la pestaña queda en segundo plano y no hay cuadros,
      // el confetti igual se corta.
      corte = setTimeout(parar, DURACION + 500);
    }

    function parar() {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(corte);
      raf = 0;
      piezas = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.remove('activo');
    }

    return { lanzar: lanzar, parar: parar };
  })();
})();
