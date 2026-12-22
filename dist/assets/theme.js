/* Toggle de tema claro/oscuro: persistencia, sincronizacion de los 3
 * switches por pagina y "Revelado Radial" con View Transitions API.
 * El FOUC inline del <head> ya fijo la clase .dark inicial; este script
 * solo sincroniza el estado y escucha los cambios.
 *
 * La animacion del circulo NO se registra desde JS: vive en el stylesheet
 * (@keyframes vt-reveal sobre ::view-transition-new(root), acotada a
 * .theme-transitioning). El navegador la adjunta en el mismo instante en
 * que crea el pseudo-arbol, asi el primer frame ya nace con el circulo
 * cerrado. Cualquier root.animate() dentro de transition.ready.then()
 * reabre una carrera con el primer frame compuesto — un frame con el
 * snapshot nuevo entero es justo el flash que se persigue eliminar. */
(function () {
  'use strict';
  var STORAGE_KEY = 'viviana-theme';
  var root = document.documentElement;
  var VT_DURATION = 620; /* sincronizado con --vt-duration del CSS (input.css) */

  /* Transicion activa (patron "settle"): referencia + tema objetivo. Un
   * booleano no basta como guarda porque entre startViewTransition() y la
   * ejecucion del callback el DOM aun muestra el tema viejo; con la
   * referencia se puede asentar la previa (skipTransition + applyTheme de
   * su objetivo) y arrancar la nueva desde un estado real y estable. */
  var activeTransition = null;
  var activeTarget = null;

  /* Posicion de scroll capturada justo antes de activar el switch (el foco
   * sobre el checkbox recortado dispara un scrollIntoView suave por el
   * scroll-behavior del <html> que mueve la pagina durante la transicion). */
  var savedScroll = null;

  function isDark() {
    return root.classList.contains('dark');
  }

  function storedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function updateMeta(dark) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0A0A0A' : '#FAFAF8');
  }

  function syncToggles(dark) {
    /* Los .tgl son <button role="switch">: su estado visible es
     * aria-checked (no tienen propiedad .checked como el checkbox viejo). */
    var list = document.querySelectorAll('.tgl');
    for (var i = 0; i < list.length; i++) {
      list[i].setAttribute('aria-checked', dark ? 'true' : 'false');
    }
  }

  function applyTheme(dark, persist) {
    root.classList.toggle('dark', !!dark);
    syncToggles(dark);
    if (persist !== false) {
      try {
        localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
      } catch (e) {}
    }
    updateMeta(!!dark);
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function restoreScroll(pos) {
    if (pos) window.scrollTo({ left: pos.x, top: pos.y, behavior: 'instant' });
  }

  /* Las custom properties del origen se limpian SIEMPRE al terminar (o al
   * asentarse) para no dejar --vt-* huerfanas en <html>. */
  function clearVTVars() {
    root.style.removeProperty('--vt-x');
    root.style.removeProperty('--vt-y');
    root.style.removeProperty('--vt-r');
  }

  /* Asienta la transicion en curso antes de iniciar otra: la salta y fuerza
   * el DOM a su objetivo, de modo que el snapshot viejo siempre se capture
   * desde un estado real ya aplicado (origen del flash intermitente).
   * No persiste: el objetivo de esta transicion es el del toggle que la
   * origino, y ese toggle ya persistira su propio destino. */
  function settleActive() {
    if (!activeTransition) return;
    try { activeTransition.skipTransition(); } catch (e) {}
    if (activeTarget !== null) applyTheme(activeTarget, false);
    activeTransition = null;
    activeTarget = null;
    root.classList.remove('theme-transitioning');
    clearVTVars();
  }

  /* Degradacion sin View Transitions: .theme-fading (CSS) aplica un fundido
   * de color progresivo de ~380ms a todo el arbol en vez de un salto. Se
   * retira a los 420ms (margen sobre los 380ms de la transicion). */
  function fadeTheme(toDark, restorePos) {
    root.classList.add('theme-fading');
    applyTheme(toDark);
    restoreScroll(restorePos);
    window.setTimeout(function () {
      root.classList.remove('theme-fading');
    }, 420);
  }

  function animateTheme(btn, toDark, restorePos) {
    /* El scroll suavizado que provoca el foco se cancela ANTES de capturar:
     * la pagina queda en su sitio durante todo el revelado. */
    restoreScroll(restorePos);

    /* Origen del circulo: centro del boton .tgl pulsado. El radio final es
     * la distancia a la esquina mas lejana del viewport. */
    var rect = btn.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    var endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    /* Origen y radio viajan al CSS ANTES de capturar: las custom properties
     * se heredan al pseudo-arbol y la animacion nace ya con sus valores. */
    root.style.setProperty('--vt-x', x + 'px');
    root.style.setProperty('--vt-y', y + 'px');
    root.style.setProperty('--vt-r', endRadius + 'px');
    root.classList.add('theme-transitioning');

    var transition;
    try {
      /* La mutacion del tema ocurre SOLO dentro del callback: es el unico
       * punto en que el navegador captura los snapshots viejo/nuevo. */
      transition = document.startViewTransition(function () {
        applyTheme(toDark);
      });
    } catch (e) {
      /* Sin captura posible: se retira el revelado y se degrada al fundido. */
      root.classList.remove('theme-transitioning');
      clearVTVars();
      fadeTheme(toDark, restorePos);
      return;
    }
    activeTransition = transition;
    activeTarget = toDark;

    /* Sin registro de animaciones desde JS: el CSS ya las adjunto
     * (vt-reveal con fill 'both' sobre ::view-transition-new(root)). */
    var cleanup = function () {
      if (activeTransition !== transition) return; /* hay una mas nueva: manda ella */
      activeTransition = null;
      activeTarget = null;
      /* NO se restaura el scroll aqui: si la persona se desplazo durante
       * el revelado, ese desplazamiento es suyo y debe conservarse. La
       * restauracion del inicio (antes de startViewTransition) ya garantiza
       * que el snapshot y el circulo nazcan desde la posicion correcta; el
       * boton .tgl es visible y recibir el foco no provoca scrollIntoView
       * (el residuo era del checkbox visually-hidden del switch viejo). */
      root.classList.remove('theme-transitioning');
      clearVTVars();
      syncToggles(isDark());
      updateMeta(isDark());
    };
    /* finished RECHAZA al saltar la transicion: se manejan ambos caminos
     * explicitamente; un .finally sin catch produiria unhandled rejection. */
    transition.finished.then(cleanup, cleanup);
  }

  function init() {
    var dark = isDark();
    syncToggles(dark);
    updateMeta(dark);

    var list = document.querySelectorAll('.tgl');
    for (var i = 0; i < list.length; i++) {
      (function (btn) {
        /* Capturar la posicion antes del foco/scroll que provoca el clic:
         * el boton recibe el foco al pulsarlo y el scroll-behavior suave
         * del <html> podria mover la pagina durante la transicion. */
        btn.addEventListener('pointerdown', function () {
          savedScroll = { x: window.scrollX, y: window.scrollY };
        });

        btn.addEventListener('click', function () {
          var restorePos = savedScroll;
          savedScroll = null;
          /* La intencion del usuario se lee ANTES de asentar: el settle
           * puede aplicar el objetivo de la transicion previa y cambiar
           * isDark(); leido despues, el clic quedaria enmascarado. El
           * role="switch" alterna respecto al tema realmente aplicado
           * (la fuente de verdad es la clase .dark del <html>). */
          var toDark = !isDark();

          settleActive(); /* el estado queda asentado antes de decidir */

          if (toDark === isDark()) {
            /* No hay cambio real: solo se resincronizan los 3 botones y
             * se devuelve el scroll por si el foco lo movio. */
            syncToggles(isDark());
            restoreScroll(restorePos);
            return;
          }
          if (prefersReducedMotion() || typeof document.startViewTransition !== 'function') {
            if (prefersReducedMotion()) {
              /* Movimiento reducido: cambio instantaneo, sin circulo y sin
               * fundido. */
              applyTheme(toDark);
              restoreScroll(restorePos);
            } else {
              /* Sin soporte de View Transitions: fundido de color de ~380ms. */
              fadeTheme(toDark, restorePos);
            }
            return;
          }
          animateTheme(btn, toDark, restorePos);
        });

        /* Enter y Space activan un <button> de forma nativa (disparan
         * click): el handler manual que exigia el checkbox viejo ya no
         * hace falta y se evita cualquier doble disparo. */
      })(list[i]);
    }

    /* Sincronización entre pestañas (sin persistir de nuevo). La guarda es
     * !activeTransition: nunca se pisa un revelado en curso. */
    window.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY && !activeTransition) applyTheme(e.newValue === 'dark', false);
    });

    /* Cambio de preferencia del sistema, solo si el usuario no eligió
     * manualmente (y sin guardar esa elección del sistema como manual). */
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function (e) {
          if (!activeTransition && !storedTheme()) applyTheme(e.matches, false);
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
