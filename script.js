// Simple TR/EN language switch.
// Content is duplicated in the markup inside elements tagged
// data-lang="tr" / data-lang="en"; CSS hides the inactive one.
// The chosen language persists across pages via localStorage.

(function () {
  function applyLang(lang) {
    document.documentElement.classList.remove('lang-tr', 'lang-en');
    document.documentElement.classList.add('lang-' + lang);
    document.documentElement.setAttribute('lang', lang);

    var btnTr = document.getElementById('lang-tr-btn');
    var btnEn = document.getElementById('lang-en-btn');
    if (btnTr && btnEn) {
      btnTr.classList.toggle('active', lang === 'tr');
      btnEn.classList.toggle('active', lang === 'en');
    }

    document.title = lang === 'en'
      ? document.documentElement.getAttribute('data-title-en') || document.title
      : document.documentElement.getAttribute('data-title-tr') || document.title;
  }

  var saved = 'tr';
  try {
    saved = localStorage.getItem('fk-lang') || 'tr';
  } catch (e) { /* storage unavailable, default to tr */ }

  applyLang(saved);

  window.addEventListener('DOMContentLoaded', function () {
    var btnTr = document.getElementById('lang-tr-btn');
    var btnEn = document.getElementById('lang-en-btn');
    if (btnTr) btnTr.addEventListener('click', function () {
      try { localStorage.setItem('fk-lang', 'tr'); } catch (e) {}
      applyLang('tr');
    });
    if (btnEn) btnEn.addEventListener('click', function () {
      try { localStorage.setItem('fk-lang', 'en'); } catch (e) {}
      applyLang('en');
    });
    applyLang(saved);

    // mobile hamburger menu
    var navToggle = document.getElementById('nav-toggle');
    var navRight = document.getElementById('nav-right');
    if (navToggle && navRight) {
      navToggle.addEventListener('click', function () {
        var isOpen = navRight.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      // close the menu after a nav link is tapped
      navRight.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navRight.classList.remove('open');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
      // close on resize back to desktop
      window.addEventListener('resize', function () {
        if (window.innerWidth > 760) {
          navRight.classList.remove('open');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
})();
