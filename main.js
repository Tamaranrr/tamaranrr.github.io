const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ─── Scroll progress bar ─────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });
}

// ─── Active nav link on scroll ───────────────────────────────
const navLinks = document.querySelectorAll('.nav-links a');
const navObs = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
  }),
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll('section[id]').forEach((s) => navObs.observe(s));

// ─── Mobile menu ──────────────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
function setMenu(open) {
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  navMenu.classList.toggle('open', open);
}
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
  navMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
}

// ─── Typewriter effect ────────────────────────────────────────
const typewriterEl = document.getElementById('typewriter');
if (typewriterEl) {
  const phrases = ['IA & Computer Vision', 'Automatización con n8n', 'React & Dashboards', 'Bogotá · Colombia'];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;
  function type() {
    const current = phrases[phraseIndex];
    typewriterEl.textContent = isDeleting
      ? current.slice(0, charIndex - 1)
      : current.slice(0, charIndex + 1);
    charIndex += isDeleting ? -1 : 1;
    let delay = isDeleting ? 50 : 90;
    if (!isDeleting && charIndex === current.length) { delay = 2400; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();
}

// ─── Hero vector field: nearest neighbours to the cursor ──────
const field = document.getElementById('vector-field');
if (field) {
  const hero = field.parentElement;
  const ctx = field.getContext('2d');
  // Label positions are fractions of the hero, kept near the edges so they don't cover the text
  const labels = [
    ['React', .52, .16], ['Python', .93, .22], ['n8n', .58, .84], ['RAG', .95, .72],
    ['OpenCV', .72, .09], ['FastAPI', .78, .91], ['pgvector', .50, .52], ['GPT-4o', .60, .30],
  ];
  let w = 0, h = 0, points = [], pointer = null, running = false;

  function setup() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    field.width = w * dpr;
    field.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const make = (x, y, label) => ({ x, y, label, ox: x, oy: y, phase: Math.random() * 6.28 });
    const count = Math.min(110, Math.round((w * h) / 11000));
    points = Array.from({ length: count }, () => make(Math.random() * w, Math.random() * h));
    if (w > 900) labels.forEach(([t, x, y]) => points.push(make(x * w, y * h, t)));
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    points.forEach((p) => {
      p.x = p.ox + Math.sin(t / 2600 + p.phase) * 14;
      p.y = p.oy + Math.cos(t / 3100 + p.phase) * 14;
    });
    // Without a pointer the query point wanders on its own
    const q = pointer || { x: w * (.62 + Math.sin(t / 5200) * .25), y: h * (.5 + Math.sin(t / 3700) * .3) };
    const near = points
      .map((p) => ({ p, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 7)
      .filter((n) => n.d < 260);
    near.forEach(({ p, d }) => {
      ctx.strokeStyle = `rgba(244,114,182,${0.55 * (1 - d / 260)})`;
      ctx.beginPath();
      ctx.moveTo(q.x, q.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const hits = new Set(near.map((n) => n.p));
    ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
    points.forEach((p) => {
      const hit = hits.has(p);
      ctx.fillStyle = hit ? '#f9a8d4' : 'rgba(129,140,248,0.45)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, hit ? 3.5 : p.label ? 3 : 1.6, 0, 6.29);
      ctx.fill();
      if (p.label) {
        ctx.fillStyle = hit ? '#ffffff' : 'rgba(199,210,254,0.55)';
        ctx.fillText(p.label, p.x + 8, p.y + 4);
      }
    });
  }

  function loop(t) {
    if (!running) return;
    if (!field.closest('.screen:not(.active)')) draw(t);
    requestAnimationFrame(loop);
  }

  setup();
  window.addEventListener('resize', () => { setup(); draw(0); });
  if (reduceMotion) {
    draw(0);
  } else {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer = null; });
    new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting;
      if (running && !was) requestAnimationFrame(loop);
    }).observe(hero);
  }
}

// ─── Animated stat counters ───────────────────────────────────
function runCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(e * target) + (p >= 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
const statsSection = document.getElementById('stats-bar');
if (statsSection) {
  let triggered = false;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !triggered) { triggered = true; runCounters(); }
  }, { threshold: 0.4 }).observe(statsSection);
}

// ─── Hero project count ───────────────────────────────────────
const countEl = document.getElementById('project-count');
if (countEl) {
  const target = parseInt(countEl.textContent, 10);
  let triggered = false;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !triggered) {
      triggered = true;
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1200, 1);
        countEl.textContent = Math.floor(p * target);
        if (p < 1) requestAnimationFrame(step);
        else countEl.textContent = target;
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.5 }).observe(countEl);
}

// ─── Scroll-reveal animations ─────────────────────────────────
if (!reduceMotion) {
  const revealObs = new IntersectionObserver(
    (entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      revealObs.unobserve(target);
      const idx = Array.from(target.parentElement.children).indexOf(target);
      const delay = Math.min(idx * 80, 400);
      setTimeout(() => target.classList.add('is-visible'), delay);
      setTimeout(() => target.classList.remove('reveal-init', 'is-visible'), delay + 650);
    }),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.project-card, .skill-category, .highlight-item, .timeline-item, .stat-item, .reveal')
    .forEach((el) => { el.classList.add('reveal-init'); revealObs.observe(el); });
}

// ─── Project filters ──────────────────────────────────────────
const filterButtons = document.querySelectorAll('.project-filters button');
const projectCards = document.querySelectorAll('.project-card[data-ia]');
projectCards.forEach((card, i) => { card.style.viewTransitionName = `project-${i}`; });
filterButtons.forEach((button) => button.addEventListener('click', () => {
  const update = () => {
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    projectCards.forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.ia !== button.dataset.filter;
      card.classList.remove('reveal-init', 'is-visible');
    });
  };
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(update);
  else update();
}));

// ─── Contact form ─────────────────────────────────────────────
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('name').value;
  const email   = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const subject = encodeURIComponent(`Contacto desde portafolio — ${name}`);
  const body    = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
  window.location.href = `mailto:tamaranrr@gmail.com?subject=${subject}&body=${body}`;
});
