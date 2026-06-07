/**
 * Theme Toggle + Cinematic Scroll-Reveal
 * Pure vanilla JS — no frameworks.
 */
;(function () {
  'use strict';

  /* ==========================================
     Theme Toggle
     ========================================== */

  var STORAGE_KEY = 'theme-preference';
  var DARK = 'dark';
  var LIGHT = 'light';

  function getInitialTheme() {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored === DARK || stored === LIGHT) return stored;

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return DARK;
    }

    return LIGHT;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === DARK ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }

    var label = document.querySelector('.theme-toggle__label');
    if (label) {
      label.textContent = theme === DARK ? 'Light mode' : 'Dark mode';
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // silently ignore
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === DARK ? LIGHT : DARK;
    applyTheme(next);
    saveTheme(next);
  }

  // Apply immediately to prevent flash
  applyTheme(getInitialTheme());

  /* ==========================================
     Cinematic Scroll-Reveal
     Sections slide in when entering viewport,
     vanish when leaving. The scroll-snap
     container ensures one section at a time.
     ========================================== */

  function initScrollReveal() {
    var scrollRoot = document.querySelector('.scroll-sections');
    var revealEls = document.querySelectorAll('.reveal');

    if (!revealEls.length) return;

    // Fallback
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            entry.target.classList.remove('visible');
          }
        });
      },
      {
        root: scrollRoot,
        threshold: 0.25,
        rootMargin: '0px'
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ==========================================
     DOM Ready — Bind Events
     ========================================== */

  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle
    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleTheme);
    }

    // Scroll reveal
    initScrollReveal();

    // Listen for OS theme changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? DARK : LIGHT);
        }
      });
    }

    // ==========================================
    //  Photo Modal — click name to show photo
    // ==========================================

    var nameBtn        = document.getElementById('name-btn');
    var photoModal     = document.getElementById('photo-modal');
    var modalBackdrop  = document.getElementById('photo-modal-backdrop');
    var modalClose     = document.getElementById('photo-modal-close');

    function openModal() {
      if (photoModal) {
        photoModal.classList.add('active');
        photoModal.setAttribute('aria-hidden', 'false');
      }
    }

    function closeModal() {
      if (photoModal) {
        photoModal.classList.remove('active');
        photoModal.setAttribute('aria-hidden', 'true');
      }
    }

    if (nameBtn)       nameBtn.addEventListener('click', openModal);
    if (nameBtn)       nameBtn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
    });
    if (modalClose)    modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && photoModal && photoModal.classList.contains('active')) {
        closeModal();
      }
    });
  });
})();
