// Personajes, íconos y celebraciones. Usa `reduceMotion` definido en main.js
(() => {
  const svg = (markup, className, viewBox = '0 0 24 24') => {
    const box = document.createElement('div');
    box.innerHTML = `<svg viewBox="${viewBox}" class="${className}" aria-hidden="true">${markup}</svg>`;
    return box.firstElementChild;
  };

  const ICONS = {
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0"/>',
    dots: '<circle cx="6" cy="7" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="12" cy="13" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="17" r="2"/>',
    bars: '<path d="M5 20v-6M12 20V5M19 20v-10"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    layout: '<path d="M4 4h16v16H4zM4 9h16M10 9v11"/>',
    pencil: '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    calendar: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
    send: '<path d="M3 11l18-8-7 18-3-7z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-5-5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    camera: '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3"/>',
    face: '<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9h.01M15 9h.01"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 17v3h16v-3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0"/>',
  };
  const icon = (name, className = 'ico') => svg(ICONS[name], className);

  // ─── Confeti ────────────────────────────────────────────────
  function confetti(x, y, amount = 36) {
    if (reduceMotion) return;
    const colors = ['#818cf8', '#f472b6', '#4ade80', '#fbbf24', '#38bdf8'];
    for (let i = 0; i < amount; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]}`;
      document.body.append(bit);
      const angle = Math.random() * Math.PI * 2;
      const force = 60 + Math.random() * 140;
      const dx = Math.cos(angle) * force;
      const dy = Math.sin(angle) * force - 80;
      bit.animate(
        [
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          { transform: `translate(${dx}px,${dy}px) rotate(260deg)`, opacity: 1, offset: 0.6 },
          { transform: `translate(${dx * 1.2}px,${dy + 180}px) rotate(520deg)`, opacity: 0 },
        ],
        { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.6,.4,1)' }
      ).onfinish = () => bit.remove();
    }
  }
  document.querySelectorAll('.project-filters button, .flow-tabs button').forEach((button) =>
    button.addEventListener('click', (e) => confetti(e.clientX, e.clientY, 18)));

  // ─── Íconos flotando en la portada ──────────────────────────
  const hero = document.getElementById('hero');
  if (hero) {
    [['code', 4, 14], ['brain', 46, 10], ['db', 91, 40], ['spark', 54, 72], ['chat', 88, 86], ['camera', 26, 90], ['send', 96, 8]]
      .forEach(([name, x, y], i) => {
        const chip = document.createElement('div');
        chip.className = 'float-icon';
        chip.style.cssText = `left:${x}%;top:${y}%;--i:${i}`;
        chip.append(icon(name));
        hero.append(chip);
      });
  }

  // ─── Ícono animado sobre cada título ────────────────────────
  const headers = { 'sobre-mi': 'face', skills: 'layers', proyectos: 'spark', 'como-funciona': 'dots', contacto: 'send' };
  Object.entries(headers).forEach(([id, name]) => {
    const header = document.querySelector(`#${id} .section-header`);
    if (!header) return;
    const badge = document.createElement('div');
    badge.className = 'header-icon';
    badge.append(icon(name));
    header.prepend(badge);
  });

  // ─── Íconos en los pasos de "Cómo funciona" ─────────────────
  const STEP_ICONS = {
    'Llega el CV': 'file', 'El LLM lo lee': 'brain', Embeddings: 'dots', Ranking: 'bars', Prefiltro: 'chat',
    Plantilla: 'layout', Editor: 'pencil', Contenido: 'spark', Calendario: 'calendar', 'Envío': 'send',
    Pregunta: 'chat', Embedding: 'dots', 'Búsqueda': 'search', Contexto: 'layers', Respuesta: 'spark',
    'Cámara': 'camera', 'Puntos faciales': 'dots', 'Clasificación': 'face', 'Conversación': 'chat',
    Proyecto: 'layout', 'SEO y beneficios': 'search', 'Generación con IA': 'spark', 'Revisión': 'pencil', 'Gestión': 'pencil', Seguimiento: 'bars',
    Estructura: 'layers', 'Redacción': 'spark', FAQs: 'chat',
    Documento: 'upload', OCR: 'search', Indicadores: 'filter', Riesgo: 'bars', 'Decisión': 'shield',
    Portales: 'globe', 'Paginación': 'layers', 'Normalización': 'db', 'Comparación': 'bars',
  };
  const track = document.querySelector('.flow-track');
  if (track) {
    const decorate = () => track.querySelectorAll('.flow-node').forEach((node) => {
      const dot = node.querySelector('.flow-dot');
      const name = STEP_ICONS[node.querySelector('.flow-title').textContent];
      if (name && !dot.querySelector('svg')) dot.replaceChildren(icon(name));
    });
    new MutationObserver(decorate).observe(track, { childList: true });
    decorate();
  }

  // ─── Avión de papel en contacto ─────────────────────────────
  const contact = document.getElementById('contacto');
  if (contact) {
    contact.append(svg('<path d="M2 11l20-9-8 20-3-8z" fill="#f9a8d4"/><path d="M11 14l11-12" stroke="#0b1121"/>', 'plane'));
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      const r = e.target.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.bottom - 30, 60);
      const plane = contact.querySelector('.plane');
      plane.classList.remove('fly');
      void plane.getBoundingClientRect();
      plane.classList.add('fly');
    });
  }
})();
