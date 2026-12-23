/* ============================================================
   site.js
   1. Header: background once the page moves, phone menu,
      and a mark on the section being read
   2. The turning tank and the animated buildings: can be paused
   3. Large view for pictures and videos
   4. Terminal: press / to open, Esc to close
   Everything on the page can be read without this file.
   ============================================================ */

(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------- 1. header
  const head = $('#head');
  const menuBtn = $('#menu-btn');

  function stick() {
    head.classList.toggle('is-stuck', window.scrollY > 12);
  }
  stick();
  window.addEventListener('scroll', stick, { passive: true });

  function setMenu(open) {
    head.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }
  menuBtn.addEventListener('click', () => setMenu(!head.classList.contains('is-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  const links = new Map($$('.nav a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window && links.size) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const a = links.get(e.target.id);
        if (a) a.classList.toggle('is-here', e.isIntersecting);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
  }

  // ---------------------------------------------------------- 2. the turning tank
  $$('video.loop').forEach((video) => {
    const btn = $('.motion-btn', video.parentNode);
    let wanted = !still.matches;
    let visible = false;

    function apply() {
      if (wanted && visible) video.play().catch(() => {});
      else video.pause();
      if (btn) btn.textContent = wanted ? 'Pause' : 'Play';
    }
    if (btn) btn.addEventListener('click', () => { wanted = !wanted; apply(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        apply();
      }, { threshold: 0.15 }).observe(video);
    }
    apply();
  });

  // the animated buildings: one button holds or plays them all
  $$('.moving').forEach((group) => {
    const btn = $('.motion-btn', group);
    const pics = $$('img[data-still]', group);
    pics.forEach((p) => { p.dataset.moving = p.getAttribute('src'); });
    let on = !still.matches;
    function show() {
      pics.forEach((p) => { p.src = on ? p.dataset.moving : p.dataset.still; });
      btn.textContent = on ? 'Pause' : 'Play';
    }
    btn.addEventListener('click', () => { on = !on; show(); });
    if (!on) show();
  });

  // ---------------------------------------------------------- 3. large view
  const box = $('#lightbox');
  const stage = $('#lightbox-stage');
  const caption = $('#lightbox-caption');
  const boxClose = $('#lightbox-close');
  let cameFrom = null;

  function openBox(btn) {
    const { src, type, caption: text = '' } = btn.dataset;
    stage.textContent = '';
    let el;
    if (type === 'video') {
      el = document.createElement('video');
      el.controls = true;
      el.autoplay = true;
      el.loop = true;
      el.muted = true;
      el.playsInline = true;
    } else {
      el = document.createElement('img');
      el.alt = text;
    }
    el.src = src;
    stage.appendChild(el);
    caption.textContent = text;
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    cameFrom = btn;
    setTimeout(() => boxClose.focus(), 30);
  }

  function closeBox() {
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    stage.textContent = '';
    if (cameFrom) cameFrom.focus({ preventScroll: true });
    cameFrom = null;
  }

  $$('button.shot').forEach((b) => b.addEventListener('click', () => openBox(b)));
  boxClose.addEventListener('click', closeBox);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.hasAttribute('data-close')) closeBox(); });

  // ---------------------------------------------------------- 4. terminal
  const term = $('#terminal-overlay');
  const termInput = $('#terminal-input');
  const termOpen = () => term.classList.contains('is-open');

  function setTerm(open) {
    term.classList.toggle('is-open', open);
    term.setAttribute('aria-hidden', String(!open));
    if (open) setTimeout(() => termInput.focus(), 60);
    else termInput.blur();
  }
  $('#terminal-close').addEventListener('click', () => setTerm(false));
  term.addEventListener('click', (e) => { if (e.target === term) setTerm(false); });

  // ---------------------------------------------------------- keys
  document.addEventListener('keydown', (e) => {
    const boxIsOpen = box.classList.contains('is-open');
    if (e.key === 'Escape') {
      if (boxIsOpen) closeBox();
      else if (termOpen()) setTerm(false);
      else if (head.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
      return;
    }
    if (boxIsOpen && e.key === 'Tab') {
      // keep the keyboard inside the large view
      const stops = [boxClose, ...$$('video', stage)];
      const i = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
      return;
    }
    const t = e.target;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if (typing || boxIsOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/' || e.key === '`' || e.key === '~') {
      e.preventDefault();
      setTerm(!termOpen());
    }
  });
})();
