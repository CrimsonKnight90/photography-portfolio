/* Mejoras progresivas: aparición al hacer scroll y botón "volver arriba". */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });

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
