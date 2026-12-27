// Animaciones y transiciones extra. Usa `reduceMotion` definido en main.js
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  // ─── Cómo funciona cada proyecto ────────────────────────────
  const FLOWS = {
    'TalentFlow': [
      ['Llega el CV', 'El candidato se postula a una vacante.'],
      ['El LLM lo lee', 'Analiza el CV y extrae la información del perfil.'],
      ['Embeddings', 'El perfil se convierte en un vector guardado en pgvector.'],
      ['Ranking', 'Se ordenan los candidatos por similitud coseno con la vacante.'],
      ['Prefiltro', 'Un bot de WhatsApp hace las preguntas configuradas.'],
    ],
    'Inbox Lab': [
      ['Plantilla', 'Se elige la marca y su plantilla.'],
      ['Editor', 'El correo se arma en un editor HTML visual.'],
      ['Contenido', 'GPT-4o genera los textos.'],
      ['Calendario', 'La campaña se agenda en el calendario.'],
      ['Envío', 'Se sincroniza con ActiveCampaign.'],
    ],
    'Chatbot IA': [
      ['Pregunta', 'El mensaje entra por un webhook de n8n.'],
      ['Embedding', 'La pregunta se convierte en un vector.'],
      ['Búsqueda', 'Se buscan los documentos más parecidos.'],
      ['Contexto', 'Se arma el contexto con lo encontrado.'],
      ['Respuesta', 'El modelo responde usando ese contexto.'],
    ],
    'Emociones': [
      ['Cámara', 'OpenCV captura el video.'],
      ['Puntos faciales', 'MediaPipe ubica los puntos del rostro.'],
      ['Clasificación', 'DeepFace identifica la emoción.'],
      ['Conversación', 'La respuesta se adapta a la emoción detectada.'],
    ],
    'Redactoria': [
      ['Proyecto', 'La landing se crea a partir de una plantilla.'],
      ['SEO y beneficios', 'Se definen el SEO, los beneficios y lo que debe incluir.'],
      ['Generación con IA', 'La IA redacta la página completa, por bloque o por fila.'],
      ['Revisión', 'El redactor edita y deja anotaciones.'],
      ['Gestión', 'El dashboard controla estado, prioridad y responsable.'],
    ],
    'Blogs': [
      ['Estructura', 'Se define el árbol del artículo.'],
      ['Redacción', 'La IA genera el contenido sección por sección.'],
      ['FAQs', 'Se crean las preguntas frecuentes.'],
      ['Gestión', 'El dashboard asigna redactor y estado.'],
    ],
    'Fraud Detect': [
      ['Documento', 'El usuario sube cédula, tarjeta o incapacidad.'],
      ['OCR', 'La API de documentos lee el archivo y extrae los datos.'],
      ['Indicadores', 'Se buscan señales de alteración.'],
      ['Riesgo', 'El caso recibe un puntaje de riesgo.'],
      ['Decisión', 'El agente aprueba, rechaza o marca fraude.'],
    ],
    'Scrape Scope': [
      ['Portales', 'Selenium recorre los portales de arriendo.'],
      ['Paginación', 'Avanza por todos los resultados.'],
      ['Normalización', 'Los datos quedan en un mismo formato.'],
      ['Comparación', 'Se comparan precios entre plataformas.'],
    ],
  };

  const tabs = document.querySelector('.flow-tabs');
  const track = document.querySelector('.flow-track');
  const detail = document.querySelector('.flow-detail');
  const playButton = document.querySelector('.flow-play');
  if (tabs && track && detail && playButton) {
    const names = Object.keys(FLOWS);
    let project = 0, step = 0, playing = !reduceMotion, visible = false;

    function showStep(next) {
      step = next;
      const steps = FLOWS[names[project]];
      [...track.querySelectorAll('.flow-node')].forEach((node, i) => {
        node.classList.toggle('done', i < step);
        node.classList.toggle('current', i === step);
        node.setAttribute('aria-pressed', String(i === step));
      });
      track.style.setProperty('--progress', step / (steps.length - 1));
      detail.textContent = steps[step][1];
      detail.classList.remove('pop');
      void detail.offsetWidth;
      detail.classList.add('pop');
    }

    function showProject(next) {
      project = next;
      [...tabs.children].forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === project)));
      const steps = FLOWS[names[project]];
      track.replaceChildren(el('i', 'flow-line'), ...steps.map(([title], i) => {
        const node = el('button', 'flow-node');
        node.type = 'button';
        node.style.setProperty('--i', i);
        node.append(el('span', 'flow-dot', String(i + 1)), el('span', 'flow-title', title));
        node.addEventListener('click', () => { setPlaying(false); showStep(i); });
        return node;
      }));
      track.style.setProperty('--count', steps.length);
      showStep(0);
    }

    function setPlaying(value) {
      playing = value;
      playButton.textContent = playing ? 'Pausar' : 'Reproducir';
    }

    names.forEach((name, i) => {
      const tab = el('button', '', name);
      tab.type = 'button';
      tab.addEventListener('click', () => showProject(i));
      tabs.append(tab);
    });
    playButton.addEventListener('click', () => setPlaying(!playing));
    showProject(0);
    setPlaying(playing);

    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 })
      .observe(track);
    setInterval(() => {
      if (!playing || !visible || document.hidden || track.closest('.screen:not(.active)')) return;
      if (step < FLOWS[names[project]].length - 1) showStep(step + 1);
      else showProject((project + 1) % names.length);
    }, 1900);
  }

  // ─── Cinta de tecnologías que reacciona al scroll ───────────
  const ribbon = document.querySelector('.ribbon-track');
  if (ribbon) {
    ribbon.innerHTML += ribbon.innerHTML;
    if (!reduceMotion) {
      let x = 0, boost = 0, lastY = window.scrollY, onScreen = false;
      const tick = () => {
        if (!onScreen) return;
        if (ribbon.closest('.screen:not(.active)')) { requestAnimationFrame(tick); return; }
        boost *= 0.93;
        x = (x + 0.6 + boost) % (ribbon.scrollWidth / 2);
        ribbon.style.transform = `translateX(${-x}px) skewX(${-Math.min(boost, 10)}deg)`;
        requestAnimationFrame(tick);
      };
      window.addEventListener('scroll', () => {
        boost = Math.min(boost + Math.abs(window.scrollY - lastY) * 0.06, 14);
        lastY = window.scrollY;
      }, { passive: true });
      new IntersectionObserver(([entry]) => {
        const was = onScreen;
        onScreen = entry.isIntersecting;
        if (onScreen && !was) requestAnimationFrame(tick);
      }).observe(ribbon.parentElement);
    }
  }

  // ─── La frase se ilumina palabra por palabra ────────────────
  const quote = document.querySelector('.quote-text');
  if (quote && !reduceMotion) {
    const words = [];
    [...quote.childNodes].forEach((node) => {
      // El tramo en degradado se ilumina entero para no romper el degradado
      if (node.nodeType !== Node.TEXT_NODE) { node.classList.add('word', 'accent'); words.push(node); return; }
      const parts = node.textContent.split(/(\s+)/).map((part) => {
        if (!part.trim()) return document.createTextNode(part);
        const word = el('span', 'word', part);
        words.push(word);
        return word;
      });
      node.replaceWith(...parts);
    });
    const light = () => {
      const r = quote.getBoundingClientRect();
      const progress = (window.innerHeight * 0.9 - r.top) / (window.innerHeight * 0.45);
      words.forEach((w, i) => w.classList.toggle('lit', i < progress * words.length));
    };
    window.addEventListener('scroll', light, { passive: true });
    light();
  }

  // ─── El nombre se "descifra" al cargar ──────────────────────
  const heroName = document.querySelector('.hero-text h1 span');
  if (heroName && !reduceMotion) {
    const final = heroName.textContent;
    const glyphs = '<>/{}[]=+*#01';
    let start = null;
    heroName.setAttribute('aria-label', final);
    const decode = (t) => {
      start ??= t;
      const solved = Math.floor(((t - start) / 1100) * final.length);
      heroName.textContent = [...final]
        .map((c, i) => (i < solved || c === ' ' ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
        .join('');
      if (solved < final.length) requestAnimationFrame(decode);
      else heroName.textContent = final;
    };
    requestAnimationFrame(decode);
  }

  // ─── Tarjetas 3D y botones magnéticos ───────────────────────
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform =
          `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    document.querySelectorAll('.hero-buttons a, .btn-send').forEach((button) => {
      button.addEventListener('pointermove', (e) => {
        const r = button.getBoundingClientRect();
        button.style.translate =
          `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      button.addEventListener('pointerleave', () => { button.style.translate = ''; });
    });
  }

  // ─── Transición al abrir una demo ───────────────────────────
  function openDemo(href, title, x, y) {
    if (reduceMotion) { location.href = href; return; }
    const curtain = el('div', 'demo-curtain');
    curtain.append(el('span', '', title));
    curtain.style.setProperty('--x', `${x}px`);
    curtain.style.setProperty('--y', `${y}px`);
    document.body.append(curtain);
    setTimeout(() => { location.href = href; }, 620);
  }
  // Al volver con el botón "atrás" la cortina no debe quedar puesta
  window.addEventListener('pageshow', () => document.querySelector('.demo-curtain')?.remove());

  const demos = [...document.querySelectorAll('.project-card')].map((card) => ({
    title: card.querySelector('h3').textContent,
    link: card.querySelector('.btn-demo'),
    mockup: card.querySelector('.mockup-content'),
  }));
  demos.forEach(({ title, link, mockup }) => {
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const r = link.getBoundingClientRect();
      openDemo(link.href, title, e.clientX || r.left + r.width / 2, e.clientY || r.top);
    });
    mockup.addEventListener('click', (e) => openDemo(link.href, title, e.clientX, e.clientY));
  });

  // ─── Paleta de comandos (Ctrl + K) ──────────────────────────
  const palette = document.getElementById('palette');
  const openButton = document.querySelector('.palette-open');
  if (palette && openButton) {
    const input = palette.querySelector('input');
    const list = palette.querySelector('ul');
    const goTo = (id) => () => document.getElementById(id).scrollIntoView();
    const commands = [
      ['Ir a Sobre mí', goTo('sobre-mi')],
      ['Ir a Skills', goTo('skills')],
      ['Ir a Proyectos', goTo('proyectos')],
      ['Ir a Cómo funciona', goTo('como-funciona')],
      ['Ir a Contacto', goTo('contacto')],
      ['Copiar correo', () => navigator.clipboard.writeText('tamaranrr@gmail.com')
        .then(() => toast('Correo copiado'), () => toast('No se pudo copiar: tamaranrr@gmail.com'))],
      ...demos.map((d) => [`Abrir demo: ${d.title}`, () => openDemo(d.link.href, d.title, innerWidth / 2, innerHeight / 2)]),
    ];
    let matches = commands, selected = 0;
    const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    function run(index) {
      const command = matches[index];
      if (!command) return;
      palette.close();
      command[1]();
    }
    function render() {
      list.replaceChildren(...matches.map(([label], i) => {
        const item = el('li', i === selected ? 'selected' : '', label);
        item.addEventListener('click', () => run(i));
        return item;
      }));
      if (!matches.length) list.append(el('li', 'empty', 'Sin resultados. Prueba con "demo" o "contacto".'));
      list.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
    }
    function open() {
      input.value = '';
      matches = commands;
      selected = 0;
      render();
      palette.showModal();
    }
    openButton.addEventListener('click', open);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (palette.open) palette.close(); else open();
      }
    });
    input.addEventListener('input', () => {
      matches = commands.filter(([label]) => plain(label).includes(plain(input.value)));
      selected = 0;
      render();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); run(selected); }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      selected = (selected + delta + matches.length) % (matches.length || 1);
      render();
    });
    palette.addEventListener('click', (e) => { if (e.target === palette) palette.close(); });
  }

  function toast(message) {
    const note = el('div', 'toast', message);
    note.setAttribute('role', 'status');
    document.body.append(note);
    setTimeout(() => note.remove(), 2600);
  }
})();
