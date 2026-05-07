/**
 * BLUE TEAM BLOG — main.js
 * Author  : SackSoc (Isaac)
 * GitHub  : github.com/SackSoc
 * Purpose : Matrix rain, terminal typing, skill bars, glitch FX
 * License : MIT
 */

'use strict';

/* ── MATRIX RAIN ──────────────────────────────────── */
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>{}[]|/\\';
  let cols, drops;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.floor(canvas.width / 16);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0077cc';
    ctx.font      = '13px "Share Tech Mono", monospace';

    for (let i = 0; i < cols; i++) {
      const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
      const x  = i * 16;
      const y  = drops[i] * 16;

      // brighten the head char
      ctx.fillStyle = drops[i] * 16 > canvas.height * 0.9
        ? '#00ffff'
        : `hsl(${200 + Math.random() * 30}, 100%, ${40 + Math.random() * 20}%)`;

      ctx.fillText(ch, x, y);

      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 55);
})();

/* ── TERMINAL TYPER ───────────────────────────────── */
(function initTyper() {
  const lines = document.querySelectorAll('.type-target');
  if (!lines.length) return;

  lines.forEach((el) => {
    const text  = el.dataset.text || '';
    const delay = parseInt(el.dataset.delay || '0', 10);
    el.textContent = '';
    el.style.visibility = 'visible';

    let i = 0;
    setTimeout(() => {
      const iv = setInterval(() => {
        el.textContent += text[i] || '';
        i++;
        if (i >= text.length) clearInterval(iv);
      }, 28);
    }, delay);
  });
})();

/* ── SKILL BARS ───────────────────────────────────── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => {
    bar.style.animationPlayState = 'paused';
    observer.observe(bar);
  });
})();

/* ── ACTIVE NAV LINK ──────────────────────────────── */
(function initNav() {
  const links = document.querySelectorAll('nav.main-nav a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      const top = s.offsetTop - 100;
      if (window.scrollY >= top) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  });
})();

/* ── RANDOM GLITCH ON HOVER ───────────────────────── */
(function initGlitchCards() {
  document.querySelectorAll('.post-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.filter = 'brightness(1.05)';
      if (Math.random() > 0.6) {
        card.style.transform = `translateY(-2px) translateX(${Math.random() > 0.5 ? 1 : -1}px)`;
        setTimeout(() => { card.style.transform = 'translateY(-2px)'; }, 80);
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.filter = '';
      card.style.transform = '';
    });
  });
})();

/* ── LIVE CLOCK in status bar ─────────────────────── */
(function initClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  function tick() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    el.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }
  tick();
  setInterval(tick, 1000);
})();

/* ── FAKE THREAT COUNTER ──────────────────────────── */
(function initThreatCounter() {
  const el = document.getElementById('threat-count');
  if (!el) return;
  let count = 0;
  const max = 47;
  const iv = setInterval(() => {
    count += Math.floor(Math.random() * 4) + 1;
    if (count >= max) { count = max; clearInterval(iv); }
    el.textContent = count;
  }, 60);
})();

/* ── SCROLL REVEAL ────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
})();

/* ── CURSOR TRAIL ─────────────────────────────────── */
(function initCursorTrail() {
  const dots = [];
  const TRAIL_LEN = 8;

  for (let i = 0; i < TRAIL_LEN; i++) {
    const d = document.createElement('div');
    d.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9998;
      width: ${4 + i * 0.5}px; height: ${4 + i * 0.5}px;
      background: hsl(200, 100%, ${60 - i * 5}%);
      border-radius: 0;
      opacity: ${1 - i / TRAIL_LEN};
      transform: translate(-50%, -50%);
      transition: left ${i * 18}ms, top ${i * 18}ms;
      image-rendering: pixelated;
    `;
    document.body.appendChild(d);
    dots.push(d);
  }

  document.addEventListener('mousemove', e => {
    dots.forEach(d => {
      d.style.left = e.clientX + 'px';
      d.style.top  = e.clientY + 'px';
    });
  });
})();
