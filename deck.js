// Modo pantallas: cada sección ocupa la pantalla y se pasa con un giro 3D.
// Usa `reduceMotion` y `runCounters` de main.js
(() => {
  // Con muy poca altura (celular acostado) se deja la página normal
  if (!window.matchMedia('(min-height: 520px)').matches || reduceMotion) return;
  const narrow = window.matchMedia('(max-width: 859px)');
  const nav = document.querySelector('nav');

  const button = (className, text, label) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = className;
    node.textContent = text;
    if (label) node.setAttribute('aria-label', label);
    return node;
  };
  const save = (value) => { try { localStorage.setItem('view', value); } catch { /* no se recuerda */ } };
  let saved = null;
  try { saved = localStorage.getItem('view'); } catch { /* sin almacenamiento */ }

  const toggle = button('view-toggle', saved === 'page' ? 'Ver en pantallas 3D' : 'Ver en una página');
  toggle.addEventListener('click', () => { save(saved === 'page' ? 'deck' : 'page'); location.reload(); });
  document.body.append(toggle);
  if (saved === 'page') return;

  // ─── Construir las pantallas ────────────────────────────────
  const SCREENS = [
    ['hero', 'Inicio', 'hola'],
    ['sobre-mi', 'Sobre mí', 'yo'],
    ['stats-bar', 'En cifras', 'cifras'],
    ['skills', 'Skills', 'stack'],
    ['proyectos', 'Proyectos', 'obras'],
    ['como-funciona', 'Cómo funciona', 'flujo'],
    ['quote-strip', 'Lo que pienso', 'idea'],
    ['contacto', 'Contacto', 'hablemos'],
  ];
  const waves = [...document.querySelectorAll('.wave-sep')];
  const deck = document.createElement('main');
  deck.id = 'deck';
  const screens = SCREENS.map(([id, label, word]) => {
    const section = document.getElementById(id);
    const screen = document.createElement('div');
    screen.className = `screen screen-${id}`;
    const scroller = document.createElement('div');
    scroller.className = 'screen-scroll';
    scroller.append(section);
    const depth = document.createElement('div');
    depth.className = 'screen-depth';
    depth.setAttribute('aria-hidden', 'true');
    depth.innerHTML = `<i class="orb orb-a"></i><i class="orb orb-b"></i><b>${word}</b>`;
    screen.append(depth, scroller);
    deck.append(screen);
    return { id, label, section, screen, scroller };
  });
  // Cada ola (con sus personajes) pasa a ser el "piso" de una pantalla
  ['sobre-mi', 'skills', 'como-funciona', 'quote-strip', 'contacto'].forEach((id, i) => {
    if (waves[i]) screens.find((s) => s.id === id).screen.append(waves[i]);
  });
  const contact = screens.at(-1);
  const footer = document.querySelector('footer');
  if (footer) contact.scroller.append(footer);
  nav.after(deck);
  const setTop = () => deck.style.setProperty('--nav-h', `${nav.offsetHeight}px`);
  setTop();
  window.addEventListener('resize', setTop);
  document.documentElement.classList.add('has-deck');
  document.querySelectorAll('.reveal-init').forEach((el) => el.classList.remove('reveal-init'));

  // ─── Puntos de navegación ───────────────────────────────────
  const dots = document.createElement('div');
  dots.className = 'deck-dots';
  screens.forEach((s, i) => {
    const dot = button('deck-dot', '', s.label);
    dot.dataset.label = s.label;
    dot.addEventListener('click', () => go(i));
    dots.append(dot);
  });
  const next = button('deck-next', '↓', 'Siguiente pantalla');
  next.addEventListener('click', () => go(current === screens.length - 1 ? 0 : current + 1));
  document.body.append(dots, next);

  let current = -1;
  const navLinks = document.querySelectorAll('.nav-links a');
  const progress = document.getElementById('scroll-progress');
  const words = [...document.querySelectorAll('.quote-text .word')];

  function go(index) {
    index = Math.max(0, Math.min(screens.length - 1, index));
    if (index === current) return;
    current = index;
    const s = screens[current];
    screens.forEach((item, i) => {
      item.screen.classList.toggle('active', i === current);
      item.screen.classList.toggle('before', i < current);
      item.screen.classList.toggle('after', i > current);
      item.screen.inert = i !== current;
    });
    s.scroller.scrollTop = 0;
    document.documentElement.dataset.screen = s.id;
    [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === current)));
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${s.id}`));
    next.classList.toggle('up', current === screens.length - 1);
    if (progress) progress.style.width = `${(current / (screens.length - 1)) * 100}%`;
    if (s.id === 'stats-bar') runCounters();
    words.forEach((w) => w.classList.remove('lit'));
    if (s.id === 'quote-strip') words.forEach((w, i) => setTimeout(() => w.classList.add('lit'), 500 + i * 90));
    history.replaceState(null, '', current ? `#${s.id}` : location.pathname);
  }

  // La navegación existente (menú, botones, Ctrl + K) cambia de pantalla
  screens.forEach((s, i) => { s.section.scrollIntoView = () => go(i); });
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    const index = link ? screens.findIndex((s) => `#${s.id}` === link.getAttribute('href')) : -1;
    if (index < 0) return;
    e.preventDefault();
    go(index);
  });

  // ─── Rueda y teclado ────────────────────────────────────────
  let lockedUntil = 0, gathered = 0;
  const canScroll = (el, dir) => (dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2);
  deck.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return;
    const dir = Math.sign(e.deltaY);
    const now = performance.now();
    // Mientras dura el giro se ignora la inercia del touchpad
    if (now < lockedUntil) { e.preventDefault(); return; }
    if (!dir || canScroll(screens[current].scroller, dir)) { gathered = 0; return; }
    e.preventDefault();
    gathered += e.deltaY;
    if (Math.abs(gathered) < 60) return;
    gathered = 0;
    lockedUntil = now + 900;
    go(current + dir);
  }, { passive: false });

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, dialog') || e.ctrlKey || e.metaKey) return;
    const inProjects = screens[current].id === 'proyectos';
    if (inProjects && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      focusCard(active + (e.key === 'ArrowRight' ? 1 : -1));
    } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      go(current - 1);
    }
  });

  // ─── Deslizar con el dedo ───────────────────────────────────
  let touch = null;
  deck.addEventListener('touchstart', (e) => {
    const scroller = screens[current].scroller;
    touch = e.touches.length > 1 || e.target.closest('input, textarea') ? null : {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      // Solo se cambia de pantalla si al empezar no quedaba contenido por ver
      canDown: canScroll(scroller, 1),
      canUp: canScroll(scroller, -1),
    };
  }, { passive: true });
  deck.addEventListener('touchend', (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    const { canDown, canUp } = touch;
    touch = null;
    if (screens[current].id === 'proyectos' && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      focusCard(active + (dx < 0 ? 1 : -1));
    } else if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.3) {
      if (dy < 0 && !canDown) go(current + 1);
      if (dy > 0 && !canUp) go(current - 1);
    }
  }, { passive: true });

  // ─── Carrusel 3D de proyectos ───────────────────────────────
  const stage = document.querySelector('.projects-grid');
  const cards = [...stage.querySelectorAll('.project-card')];
  let active = 0;
  const shown = () => cards.filter((c) => !c.hidden);

  function focusCard(index) {
    const list = shown();
    active = (index + list.length) % list.length;
    list.forEach((card, i) => {
      let offset = i - active;
      if (offset > list.length / 2) offset -= list.length;
      if (offset < -list.length / 2) offset += list.length;
      const far = Math.abs(offset);
      card.style.translate = `calc(-50% + ${offset * 62}%) 0 ${-far * 220}px`;
      card.style.rotate = `y ${Math.max(-1, Math.min(1, -offset)) * 38}deg`;
      card.style.opacity = far > 2 ? '0' : String(1 - far * 0.22);
      card.style.pointerEvents = far > 2 ? 'none' : '';
      card.style.zIndex = String(10 - far);
      card.classList.toggle('front', offset === 0);
    });
    counter.textContent = `${active + 1} de ${list.length}`;
  }

  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  const counter = document.createElement('span');
  const previous = button('', '←', 'Proyecto anterior');
  const following = button('', '→', 'Proyecto siguiente');
  previous.addEventListener('click', () => focusCard(active - 1));
  following.addEventListener('click', () => focusCard(active + 1));
  controls.append(previous, counter, following);
  stage.after(controls);

  // Un clic en una tarjeta lateral la trae al frente en vez de abrir la demo
  stage.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card || card.classList.contains('front')) return;
    e.preventDefault();
    e.stopPropagation();
    focusCard(shown().indexOf(card));
  }, true);
  new MutationObserver(() => focusCard(0))
    .observe(stage, { subtree: true, attributes: true, attributeFilter: ['hidden'] });

  function fit() {
    // Se miden con alto natural y luego todas toman el de la más alta
    cards.forEach((c) => { c.style.height = 'auto'; });
    const tallest = Math.max(...cards.map((c) => c.offsetHeight));
    cards.forEach((c) => { c.style.height = '100%'; });
    const space = window.innerHeight - nav.offsetHeight - (narrow.matches ? 250 : 300);
    const zoom = Math.max(0.62, Math.min(1, space / tallest));
    stage.style.height = `${tallest}px`;
    stage.style.scale = String(zoom);
    stage.style.marginBlock = `${(-tallest * (1 - zoom)) / 2}px`;
  }

  // ─── Profundidad que sigue al cursor ────────────────────────
  // Solo se mueve la capa de fondo visible, como mucho una vez por cuadro
  let pointer = null;
  window.addEventListener('pointermove', (e) => {
    const waiting = pointer !== null;
    pointer = e;
    if (waiting) return;
    requestAnimationFrame(() => {
      const x = pointer.clientX / window.innerWidth - 0.5;
      const y = pointer.clientY / window.innerHeight - 0.5;
      screens[current].screen.firstElementChild.style.transform = `translate3d(${x * 60}px, ${y * 40}px, 0)`;
      pointer = null;
    });
  }, { passive: true });

  // ─── "Sobre mí" en pestañas para que quepa en la pantalla ───
  const about = document.querySelector('#sobre-mi .about-grid');
  const panels = [
    ['Quién soy', about.querySelector('.about-text')],
    ['Fortalezas', about.querySelector('.about-highlights')],
    ['Trayectoria', about.querySelector('.about-timeline')],
  ];
  const tabBar = document.createElement('div');
  tabBar.className = 'about-tabs';
  function showPanel(index) {
    panels.forEach(([, panel], i) => {
      panel.classList.toggle('shown', i === index);
      tabBar.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  panels.forEach(([label, panel], i) => {
    const tab = button('', label);
    tab.addEventListener('click', () => showPanel(i));
    tabBar.append(tab);
    panel.classList.add('about-panel');
    about.append(panel);
  });
  about.before(tabBar);
  showPanel(0);

  // ─── Ajustar cada pantalla a la altura disponible ───────────
  function fitScreens() {
    screens.filter((s) => s.id !== 'proyectos').forEach(({ section, scroller }) => {
      const content = section.querySelector(':scope > :is(.section-inner, .hero-content, .stats-bar-inner, .quote-strip-inner)');
      if (!content) return;
      content.style.zoom = '';
      // En pantallas angostas encoger dejaría la letra ilegible: se desliza
      if (narrow.matches) return;
      const style = getComputedStyle(section);
      const extra = [...scroller.children].filter((c) => c !== section).reduce((h, c) => h + c.offsetHeight, 0);
      const space = scroller.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - extra - 60;
      if (content.offsetHeight > space) content.style.zoom = String(Math.max(0.6, space / content.offsetHeight));
    });
  }
  window.addEventListener('resize', fitScreens);
  window.addEventListener('load', fitScreens);
  document.fonts?.ready.then(fitScreens);

  window.addEventListener('resize', fit);
  const start = screens.findIndex((s) => `#${s.id}` === location.hash);
  go(start < 0 ? 0 : start);
  fit();
  focusCard(0);
  fitScreens();
  window.dispatchEvent(new Event('resize'));
})();
