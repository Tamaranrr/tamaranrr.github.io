// ─── Scroll progress bar ─────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });
}

// ─── Active nav link on scroll ───────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
    }
  }),
  { threshold: 0.35 }
).observe ? sections.forEach((s) => {
  new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    }),
    { threshold: 0.35 }
  ).observe(s);
}) : null;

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

// ─── Cursor spotlight in hero ─────────────────────────────────
const spotlight   = document.getElementById('cursor-spotlight');
const heroSection = document.getElementById('hero');
if (spotlight && heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const r = heroSection.getBoundingClientRect();
    spotlight.style.left    = (e.clientX - r.left) + 'px';
    spotlight.style.top     = (e.clientY - r.top)  + 'px';
    spotlight.style.opacity = '1';
  }, { passive: true });
  heroSection.addEventListener('mouseleave', () => { spotlight.style.opacity = '0'; });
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
const revealEls = document.querySelectorAll(
  '.project-card, .skill-category, .highlight-item, .timeline-item, .stat-item, .reveal'
);
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement?.children ?? []);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity    = '1';
          entry.target.style.transform  = 'translateY(0) scale(1)';
        }, Math.min(idx * 80, 400));
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
revealEls.forEach((el) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(26px) scale(0.98)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObs.observe(el);
});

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
