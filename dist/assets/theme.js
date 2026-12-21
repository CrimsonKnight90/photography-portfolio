/* Toggle de tema claro/oscuro: persistencia, sincronizacion de los 3
 * switches por pagina y animacion circular con View Transitions API.
 * El FOUC inline del <head> ya fijo la clase .dark inicial; este script
 * solo sincroniza el estado y escucha los cambios. */
(function () {
  'use strict';
  var STORAGE_KEY = 'viviana-theme';
  var root = document.documentElement;
  var busy = false;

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
    var list = document.querySelectorAll('.theme-switch__checkbox');
    for (var i = 0; i < list.length; i++) {
      list[i].checked = !!dark;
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

  function animateTheme(cb, toDark) {
    /* La clase va ANTES de medir: getBoundingClientRect() fuerza un recalc
     * que dispararía las transiciones del switch sin el retraso de la
     * contracción aplicado (ver CSS .shrinking). */
    busy = true;
    root.classList.add('theme-transitioning');
    if (!toDark) root.classList.add('shrinking');

    var label = cb.closest('.theme-switch');
    var rect = label ? label.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    var endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    var transition = document.startViewTransition(function () {
      applyTheme(toDark);
    });

    transition.ready.then(function () {
      var clipPath = [
        'circle(0px at ' + x + 'px ' + y + 'px)',
        'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)'
      ];
      root.animate(
        { clipPath: toDark ? clipPath : clipPath.slice().reverse() },
        {
          duration: 750,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: toDark ? 'none' : 'forwards',
          pseudoElement: toDark ? '::view-transition-new(root)' : '::view-transition-old(root)'
        }
      );
    }).catch(function () {});

    transition.finished.catch(function () {}).finally(function () {
      root.classList.remove('theme-transitioning', 'shrinking');
      busy = false;
      syncToggles(isDark());
      updateMeta(isDark());
    });
  }

  function init() {
    var dark = isDark();
    syncToggles(dark);
    updateMeta(dark);

    var list = document.querySelectorAll('.theme-switch__checkbox');
    for (var i = 0; i < list.length; i++) {
      (function (cb) {
        cb.addEventListener('change', function () {
          if (busy) {
            /* Durante la View Transition manda el estado visual previo
             * a la contracción/expansión en curso. */
            var visual = !isDark();
            cb.checked = visual;
            cb.setAttribute('aria-checked', visual ? 'true' : 'false');
            return;
          }
          var toDark = cb.checked;
          if (prefersReducedMotion() || !document.startViewTransition) {
            applyTheme(toDark);
            return;
          }
          animateTheme(cb, toDark);
        });

        /* Espacio ya alterna el checkbox de forma nativa; Enter se suma
         * porque un switch debe poder activarse también con Enter. */
        cb.addEventListener('keydown', function (event) {
          if (event.key === 'Enter') {
            event.preventDefault();
            cb.click();
          }
        });
      })(list[i]);
    }

    /* Sincronización entre pestañas (sin persistir de nuevo). */
    window.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY && !busy) {
        applyTheme(e.newValue === 'dark', false);
      }
    });

    /* Cambio de preferencia del sistema, solo si el usuario no eligió
     * manualmente (y sin guardar esa elección del sistema como manual). */
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function (e) {
          if (!busy && !storedTheme()) applyTheme(e.matches, false);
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
