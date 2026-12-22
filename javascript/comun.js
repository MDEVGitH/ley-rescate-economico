/* Leyes Transparentes — comportamiento compartido: navbar móvil y año del footer */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  function init() {
    // Navbar móvil
    const toggle = $('navToggle'), menu = $('navMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open);
      });
      menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }));
    }


    const year = $('year');
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
