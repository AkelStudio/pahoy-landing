// main.js — No dependencies, vanilla JS

(function () {
  'use strict';

  // =====================
  // 1. Scroll Animations
  // =====================

  function initScrollAnimations() {
    var prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    // Graceful fallback if IntersectionObserver is unavailable
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.scroll-animate').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var sections = document.querySelectorAll('.scroll-animate');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // =====================
  // 2. Smooth Scrolling
  // =====================

  function initSmoothScroll() {
    var navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = link.getAttribute('href').slice(1);
        var target = document.getElementById(targetId);

        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Close mobile nav if open
          closeMobileNav();
        }
      });
    });
  }

  // =====================
  // 3. Mobile Navigation
  // =====================

  function closeMobileNav() {
    var navList = document.querySelector('.nav__list');
    var toggle = document.querySelector('.nav__toggle');
    if (navList) navList.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function initMobileNav() {
    var toggle = document.querySelector('.nav__toggle');
    var navList = document.querySelector('.nav__list');

    if (!toggle || !navList) return;

    toggle.addEventListener('click', function () {
      var isOpen = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // =====================
  // 4. Hero Animation
  // =====================

  function initHeroAnimation() {
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.classList.add('hero--loaded');
    }
  }

  // =====================
  // Initialize
  // =====================

  document.addEventListener('DOMContentLoaded', function () {
    initHeroAnimation();
    initScrollAnimations();
    initSmoothScroll();
    initMobileNav();
  });
})();
