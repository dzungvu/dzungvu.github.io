/**
 * Portfolio v3 — navigation, scroll behaviour, project filter and small conveniences.
 * No dependencies; every feature degrades gracefully if its element is absent.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Language ------------------------------------------------------------
     English is what the markup carries; Vietnamese comes from window.VI. The
     English wording is kept on first use, so switching back needs no second
     dictionary. Year spans are rewritten afterwards, because two of the
     translated lines contain them. */
  /* Strings that JS writes after load (menu label, toasts) cannot be marked up
     with data-i18n, so they look their translation up here instead. */
  function t(key, en) {
    var vi = document.documentElement.lang === 'vi';
    return vi && window.VI && window.VI[key] !== undefined ? window.VI[key] : en;
  }

  function initLanguage() {
    var toggle = document.getElementById('lang-toggle');
    var dict = window.VI;
    if (!toggle || !dict) return;

    var html = dict.vi_html || {};

    function apply(lang) {
      var vi = lang === 'vi';
      /* Whole-markup lines go first: they rebuild their children, so the
         per-string pass below then sees fresh nodes and records the right
         English baseline for each. */
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        var key = el.dataset.i18nHtml;
        if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
        el.innerHTML = vi && html[key] !== undefined ? html[key] : el.dataset.en;
      });

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.dataset.i18n;
        if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
        if (vi && dict[key] !== undefined) el.innerHTML = dict[key];
        else el.innerHTML = el.dataset.en;
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        var key = el.dataset.i18nAria;
        if (el.dataset.enAria === undefined) el.dataset.enAria = el.getAttribute('aria-label') || '';
        el.setAttribute('aria-label', vi && dict[key] !== undefined ? dict[key] : el.dataset.enAria);
      });

      document.documentElement.lang = vi ? 'vi' : 'en';
      toggle.setAttribute('aria-label', vi ? 'Switch to English' : 'Chuyển sang tiếng Việt');
      toggle.dataset.lang = vi ? 'vi' : 'en';
      updateYears();
      document.dispatchEvent(new CustomEvent('languagechanged'));
    }

    apply(localStorage.getItem('lang') === 'vi' ? 'vi' : 'en');

    toggle.addEventListener('click', function () {
      var next = document.documentElement.lang === 'vi' ? 'en' : 'vi';
      localStorage.setItem('lang', next);
      apply(next);
      track('lang_switch', next);
    });
  }

  /* --- Experience figures -------------------------------------------------
     Years since a "YYYY-MM" start, rounded down to the half year, so the page
     never needs editing. /cv/ reads the same attribute but shows whole years.
     The markup carries today's value, so it is right with scripting off. */
  function updateYears() {
    var now = new Date();
    document.querySelectorAll('[data-since]').forEach(function (el) {
      var parts = el.dataset.since.split('-');
      var months = (now.getFullYear() - +parts[0]) * 12 + (now.getMonth() + 1 - +parts[1]);
      var years = Math.floor(months / 6) / 2;
      el.textContent = years % 1 ? years.toFixed(1) : String(years);
    });
  }

  /* --- Count-up for headline numbers --------------------------------------
     Reads the final value already in the markup (after updateYears), so the
     number is correct with scripting off or motion reduced. */
  function initCountUp() {
    var items = document.querySelectorAll('[data-count]');
    if (reduceMotion || !('IntersectionObserver' in window) || !window.innerHeight) return;

    var duration = parseFloat(getComputedStyle(document.documentElement)
      .getPropertyValue('--duration-count')) || 1400;

    function run(el) {
      var target = parseFloat(el.textContent);
      if (isNaN(target)) return;
      var decimals = (el.textContent.split('.')[1] || '').length;
      var start = null;

      function frame(time) {
        if (start === null) start = time;
        var progress = Math.min((time - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* --- Mobile menu -------------------------------------------------------- */
  function initMenu() {
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    function label() {
      var open = links.classList.contains('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label',
        open ? t('nav.menuClose', 'Close menu') : t('nav.menuOpen', 'Open menu'));
    }

    function close() {
      links.classList.remove('is-open');
      label();
    }

    toggle.addEventListener('click', function () {
      links.classList.toggle('is-open');
      label();
    });

    // The label is owned here, so it must be rewritten when the language flips.
    document.addEventListener('languagechanged', label);

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && links.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });
  }

  /* --- Sticky header, active section, back-to-top ------------------------- */
  function initScroll() {
    var nav = document.getElementById('nav');
    var toTop = document.getElementById('to-top');
    // Only in-page links take part in scroll-spy; page links such as "cv/" do not.
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
    var sections = links
      .map(function (link) { return document.querySelector(link.getAttribute('href')); })
      .filter(Boolean);

    function onScroll() {
      var y = window.scrollY;
      if (nav) nav.classList.toggle('is-stuck', y > 8);
      if (toTop) toTop.classList.toggle('is-shown', y > 600);

      // The section whose top has most recently passed the header wins.
      var activeIndex = -1;
      sections.forEach(function (section, index) {
        if (section.getBoundingClientRect().top <= 120) activeIndex = index;
      });
      links.forEach(function (link, index) {
        link.classList.toggle('is-active', index === activeIndex);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* --- Reveal on scroll --------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');

    // Show everything outright when the animation can't be trusted to run:
    // no observer support, a reduced-motion preference, or a viewport with no
    // height (embedded frames), where nothing would ever intersect.
    if (!('IntersectionObserver' in window) || reduceMotion || !window.innerHeight) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el, index) {
      // Stagger siblings slightly so grids cascade instead of popping at once.
      el.style.transitionDelay = (index % 4) * 80 + 'ms';
      observer.observe(el);
    });
  }

  /* --- Project filter ----------------------------------------------------- */
  function initFilter() {
    var buttons = document.querySelectorAll('[data-filter]');
    var projects = document.querySelectorAll('.project[data-category]');
    var status = document.getElementById('filter-status');
    if (!buttons.length || !projects.length) return;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.dataset.filter;
        var shown = 0;

        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
        projects.forEach(function (project) {
          var match = filter === 'all' || project.dataset.category === filter;
          project.hidden = !match;
          if (match) {
            shown += 1;
            // Cards revealed by the filter skip the scroll reveal.
            project.classList.add('is-visible');
            project.style.transitionDelay = '';
          }
        });

        if (status) status.textContent = 'Showing ' + shown + (shown === 1 ? ' project' : ' projects');
        track('filter_projects', filter);
      });
    });
  }

  /* --- Lightbox ----------------------------------------------------------- */
  function initLightbox() {
    var box = document.getElementById('lightbox');
    var img = document.getElementById('lightbox-img');
    var close = document.getElementById('lightbox-close');
    if (!box || !img) return;

    var lastFocused = null;

    function open(src, alt) {
      lastFocused = document.activeElement;
      img.src = src;
      img.alt = alt || '';
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      if (close) close.focus();
    }

    function hide() {
      box.hidden = true;
      img.src = '';
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        open(trigger.dataset.lightbox, trigger.dataset.alt || trigger.getAttribute('aria-label'));
        track('open_lightbox', trigger.dataset.lightbox);
      });
    });

    if (close) close.addEventListener('click', hide);
    box.addEventListener('click', function (event) {
      if (event.target === box) hide();
    });
    document.addEventListener('keydown', function (event) {
      if (box.hidden) return;
      if (event.key === 'Escape') hide();
      // The close button is the dialog's only control, so Tab stays on it.
      if (event.key === 'Tab' && close) {
        event.preventDefault();
        close.focus();
      }
    });
  }

  /* --- Copy to clipboard -------------------------------------------------- */
  function initCopy() {
    document.querySelectorAll('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        var text = button.dataset.copy;
        if (!navigator.clipboard) {
          toast(t('toast.copyFailed', 'Copy failed —') + ' ' + text);
          return;
        }
        navigator.clipboard.writeText(text).then(
          function () { toast(t('toast.copied', 'Copied') + ' ' + text); track('copy_email', text); },
          function () { toast(t('toast.copyFailed', 'Copy failed —') + ' ' + text); }
        );
      });
    });
  }

  var toastTimer;
  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-shown'); }, 2400);
  }

  /* --- Analytics ---------------------------------------------------------- */
  function track(action, label) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', action, { event_category: 'v3', event_label: label });
  }

  function initTracking() {
    document.querySelectorAll('.nav__links a').forEach(function (link) {
      link.addEventListener('click', function () {
        track('nav_click', link.getAttribute('href').replace('#', ''));
      });
    });

    document.querySelectorAll('[data-cv]').forEach(function (link) {
      link.addEventListener('click', function () { track('download', 'cv'); });
    });
  }

  /* --- Boot --------------------------------------------------------------- */
  function init() {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    updateYears();
    initLanguage();
    initCountUp();
    initMenu();
    initScroll();
    initReveal();
    initFilter();
    initLightbox();
    initCopy();
    initTracking();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
