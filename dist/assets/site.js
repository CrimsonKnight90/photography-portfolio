/* Mejoras progresivas: aparición al hacer scroll y botón "volver arriba". */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Header con fundido: fondo y borde al hacer scroll --- */
  const siteHead = document.querySelector('.site-head');
  if (siteHead) {
    let headTicking = false;
    const updateHead = () => {
      siteHead.classList.toggle('scrolled', window.scrollY > 8);
      headTicking = false;
    };
    const onHeadScroll = () => {
      if (headTicking) return;
      headTicking = true;
      window.requestAnimationFrame(updateHead);
    };
    window.addEventListener('scroll', onHeadScroll, { passive: true });
    updateHead();
  }

  /* --- Aparición suave de los bloques con data-reveal --- */
  const revealItems = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });

    revealItems.forEach((el) => observer.observe(el));

    // Si el foco llega a un bloque aún oculto (navegación con teclado),
    // se muestra de inmediato para no enfocar contenido invisible.
    document.addEventListener('focusin', (event) => {
      const item = event.target.closest('[data-reveal]');
      if (!item || item.classList.contains('is-visible')) return;
      item.classList.add('is-visible');
      observer.unobserve(item);
    });
  }

  /* --- Menú móvil: el Tab no sale del panel mientras está abierto --- */
  const menuPanel = document.getElementById('menu');

  if (menuPanel) {
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      if (getComputedStyle(menuPanel).display === 'none') return;

      const focusables = [...menuPanel.querySelectorAll('a[href], button:not([disabled])')];
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* --- Skeleton de imágenes: al terminar de cargar la foto (o si falla),
   * se marca .img-ready y el CSS desvanece la foto sobre la base cálida
   * con su barrido dorado. Las que ya están en caché se marcan al instante. */
  document.querySelectorAll('.img-skeleton').forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    const ready = () => el.classList.add('img-ready');
    if (img.complete && img.naturalWidth) ready();
    else {
      img.addEventListener('load', ready, { once: true });
      img.addEventListener('error', ready, { once: true });
    }
  });

  /* --- Botón volver arriba --- */
  const button = document.getElementById('back-to-top');
  if (!button) return;

  let ticking = false;

  const update = () => {
    const show = window.scrollY > 300;
    button.classList.toggle('visible', show);
    button.classList.toggle('invisible', !show);
    button.classList.toggle('opacity-100', show);
    button.classList.toggle('opacity-0', !show);
    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  update();

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    const main = document.getElementById('contenido');
    if (main) main.focus({ preventScroll: true });
  });
})();
