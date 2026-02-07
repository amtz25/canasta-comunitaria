// ============================================
// CANASTA BÁSICA COMUNITARIA - JavaScript
// Funcionalidad accesible y ligera
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // --- MENÚ HAMBURGUESA (móvil) ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.setAttribute('aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    });

    // Cerrar menú al hacer clic en un enlace
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      });
    });

    // Cerrar menú con Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navList.classList.contains('active')) {
        navList.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  // --- FORMULARIO DE CONTACTO (validación básica accesible) ---
  const formulario = document.querySelector('.formulario');

  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre = document.getElementById('nombre');
      const email = document.getElementById('email');
      const mensaje = document.getElementById('mensaje');
      let hayError = false;

      // Limpiar errores previos
      formulario.querySelectorAll('.error-msg').forEach(function (el) {
        el.remove();
      });
      formulario.querySelectorAll('.campo-error').forEach(function (el) {
        el.classList.remove('campo-error');
      });

      // Validar nombre
      if (!nombre.value.trim()) {
        mostrarError(nombre, 'Por favor, escribe tu nombre.');
        hayError = true;
      }

      // Validar email
      if (!email.value.trim() || !esEmailValido(email.value)) {
        mostrarError(email, 'Por favor, escribe un correo electrónico válido.');
        hayError = true;
      }

      // Validar mensaje
      if (!mensaje.value.trim()) {
        mostrarError(mensaje, 'Por favor, escribe tu mensaje.');
        hayError = true;
      }

      if (!hayError) {
        // Simular envío exitoso
        var alerta = document.createElement('div');
        alerta.className = 'alerta-exito';
        alerta.setAttribute('role', 'alert');
        alerta.textContent = '¡Mensaje enviado! Te responderemos pronto. Gracias por tu interés.';
        formulario.insertBefore(alerta, formulario.firstChild);
        formulario.reset();

        // Remover alerta después de 5 segundos
        setTimeout(function () {
          if (alerta.parentNode) {
            alerta.remove();
          }
        }, 5000);
      } else {
        // Enfocar el primer campo con error
        var primerError = formulario.querySelector('.campo-error');
        if (primerError) {
          primerError.focus();
        }
      }
    });
  }

  function mostrarError(campo, mensaje) {
    campo.classList.add('campo-error');
    var errorEl = document.createElement('span');
    errorEl.className = 'error-msg';
    errorEl.setAttribute('role', 'alert');
    errorEl.textContent = mensaje;
    campo.parentNode.appendChild(errorEl);
    campo.setAttribute('aria-invalid', 'true');
    campo.setAttribute('aria-describedby', campo.id + '-error');
    errorEl.id = campo.id + '-error';
  }

  function esEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // --- RESALTAR SECCIÓN ACTIVA EN NAVEGACIÓN ---
  var secciones = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-list a');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('nav-activo');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('nav-activo');
            }
          });
        }
      });
    }, { threshold: 0.3 });

    secciones.forEach(function (seccion) {
      observer.observe(seccion);
    });
  }
});
