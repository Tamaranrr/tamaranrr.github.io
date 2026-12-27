// Personajes animados. Usa `reduceMotion` definido en main.js
(() => {
  const svg = (markup, className, viewBox) => {
    const box = document.createElement('div');
    box.innerHTML = `<svg viewBox="${viewBox}" class="${className}" aria-hidden="true">${markup}</svg>`;
    return box.firstElementChild;
  };
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  // ─── Nicoll programando ─────────────────────────────────────
  const avatar = document.querySelector('.avatar-circle');
  if (avatar) {
    const eye = (x) => `
      <ellipse cx="${x}" cy="72" rx="7" ry="7.5" fill="#fff"/>
      <g class="look"><circle cx="${x}" cy="73" r="4.6" fill="#5b3a29"/><circle cx="${x}" cy="73" r="2.4" fill="#1b1024"/>
      <circle cx="${x + 1.8}" cy="71" r="1.6" fill="#fff"/></g>`;
    const arm = (side, x1, hx) => `
      <g class="arm arm-${side}">
        <path d="M${x1} 112Q${x1 + (side === 'l' ? -14 : 14)} 132 ${hx} 136" fill="none" stroke="#7c3aed" stroke-width="13" stroke-linecap="round"/>
        <ellipse cx="${hx}" cy="136" rx="7" ry="5.5" fill="#f6c19c"/>
      </g>`;
    avatar.replaceChildren(svg(`
      <defs>
        <linearGradient id="pHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3420"/><stop offset="1" stop-color="#2a160f"/></linearGradient>
        <linearGradient id="pHoodie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
        <radialGradient id="pBg"><stop offset="0" stop-color="#fdf4ff"/><stop offset="1" stop-color="#c4b5fd"/></radialGradient>
        <radialGradient id="pGlow"><stop offset="0" stop-color="#f9a8d4" stop-opacity=".9"/><stop offset="1" stop-color="#f9a8d4" stop-opacity="0"/></radialGradient>
      </defs>
      <circle cx="80" cy="80" r="80" fill="url(#pBg)"/>
      <g class="head">
        <path class="hair-back" d="M80 26C48 26 40 52 42 76c2 22-8 30-10 48 14 8 28 4 32-6h32c4 10 18 14 32 6-2-18-12-26-10-48 2-24-6-50-38-50z" fill="url(#pHair)"/>
      </g>
      <path d="M40 160c2-36 16-58 40-58s38 22 40 58z" fill="url(#pHoodie)"/>
      <path d="M64 106q16 20 32 0" fill="none" stroke="#ede9fe" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 116v14M88 116v14" stroke="#ede9fe" stroke-width="2" stroke-linecap="round"/>
      <g class="head">
        <rect x="72" y="92" width="16" height="17" rx="7" fill="#e8a882"/>
        <circle cx="51" cy="74" r="6" fill="#f6c19c"/><circle cx="109" cy="74" r="6" fill="#f6c19c"/>
        <circle cx="50" cy="83" r="2.6" fill="#fbbf24"/><circle cx="110" cy="83" r="2.6" fill="#fbbf24"/>
        <path d="M52 62c0-20 12-30 28-30s28 10 28 30v12c0 18-14 28-28 28S52 92 52 74z" fill="#ffd0ab"/>
        <path d="M50 68c-2-26 10-42 32-42 20 0 32 14 29 40-12-3-21-10-25-20-8 13-20 20-36 22z" fill="url(#pHair)"/>
        <path d="M62 38q14-10 32-2" fill="none" stroke="#9a6a45" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <path d="M58 61q7-5 15-1M87 60q8-4 15 1" fill="none" stroke="#3b2015" stroke-width="2.4" stroke-linecap="round"/>
        <g class="eyes">${eye(66)}${eye(94)}</g>
        <g fill="none" stroke="#db2777" stroke-width="2.2"><rect x="55" y="62" width="22" height="20" rx="9"/><rect x="83" y="62" width="22" height="20" rx="9"/><path d="M77 70q3-3 6 0"/></g>
        <path d="M80 77q-2 6 2 7" fill="none" stroke="#d99572" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="59" cy="87" rx="6" ry="3.5" fill="#fb7185" opacity=".45"/><ellipse cx="101" cy="87" rx="6" ry="3.5" fill="#fb7185" opacity=".45"/>
        <g class="mouth"><path d="M71 89q9 11 18 0z" fill="#be3a5a"/><path d="M73 90h14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>
      </g>
      ${arm('l', 52, 62)}${arm('r', 108, 98)}
      <circle class="screen-glow" cx="80" cy="140" r="34" fill="url(#pGlow)"/>
      <path d="M54 122h52a4 4 0 0 1 4 4l-3 30H53l-3-30a4 4 0 0 1 4-4z" fill="#e2e8f0"/>
      <path class="logo-heart" d="M80 145c-9-5-9-13-4-13 2 0 4 2 4 3 0-1 2-3 4-3 5 0 5 8-4 13z" fill="#ec4899"/>
      <rect x="34" y="154" width="92" height="8" rx="3" fill="#94a3b8"/>
      <g transform="translate(-8 -8)"><g class="mug"><path class="steam" d="M126 128q-5-6 0-11t0-11" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M118 134h16v16a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5z" fill="#f472b6"/><path d="M134 138q8 0 6 6t-6 5" fill="none" stroke="#f472b6" stroke-width="3"/></g></g>
    `, 'dev-girl', '0 0 160 160'));

    // Símbolos de código que salen del portátil
    const stage = document.createElement('div');
    stage.className = 'avatar-stage';
    avatar.replaceWith(stage);
    stage.append(avatar);
    ['</>', '{ }', 'IA', '♥', '( )'].forEach((text, i) => {
      const bit = document.createElement('span');
      bit.className = 'code-bit';
      bit.textContent = text;
      bit.style.setProperty('--i', i);
      stage.append(bit);
    });

    const looks = avatar.querySelectorAll('.look');
    window.addEventListener('pointermove', (e) => {
      if (reduceMotion) return;
      const r = avatar.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      looks.forEach((l) => { l.style.transform = `translate(${(dx / d) * 2.6}px, ${(dy / d) * 2.2}px)`; });
    }, { passive: true });
  }

  // ─── Personitas y gato que recorren las olas ────────────────
  const person = ({ skin, hair, shirt, pants, long, prop = '' }) => svg(`
    <g class="bob">
      <g class="limb leg-back"><rect x="22" y="46" width="7" height="19" rx="3.5" fill="${pants}" opacity=".75"/><ellipse cx="27" cy="65" rx="6" ry="3" fill="#0f172a"/></g>
      <g class="limb arm-back"><rect x="22" y="31" width="6" height="18" rx="3" fill="${shirt}" opacity=".75"/><circle cx="25" cy="49" r="3.4" fill="${skin}"/></g>
      ${long ? `<path class="ponytail" d="M18 14C2 16 6 34 2 40c10 0 18-8 20-20z" fill="${hair}"/>` : ''}
      <rect x="17" y="29" width="17" height="21" rx="8" fill="${shirt}"/>
      <circle cx="26" cy="18" r="13" fill="${skin}"/>
      <path d="M12 19C11 7 18 2 27 3s14 7 13 15c-8 0-14-3-17-8-2 5-6 8-11 9z" fill="${hair}"/>
      <g class="face"><circle cx="29" cy="19" r="1.9" fill="#1b1024"/><circle cx="36" cy="19" r="1.9" fill="#1b1024"/>
      <path d="M29 24q4 4 7 0" fill="none" stroke="#9f3a52" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="27" cy="23" r="2" fill="#fb7185" opacity=".5"/></g>
      <g class="limb leg-front"><rect x="23" y="46" width="7" height="19" rx="3.5" fill="${pants}"/><ellipse cx="29" cy="65" rx="6" ry="3" fill="#1e293b"/></g>
      <g class="limb arm-front"><rect x="23" y="31" width="6" height="18" rx="3" fill="${shirt}"/><circle cx="26" cy="49" r="3.4" fill="${skin}"/>${prop}</g>
    </g>`, 'actor-art', '0 0 52 70');

  const cat = (color) => svg(`
    <g class="bob">
      <path class="tail" d="M14 48C0 46 2 28 8 26" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
      <g class="limb paw-a"><rect x="16" y="52" width="6" height="15" rx="3" fill="${color}"/></g>
      <g class="limb paw-b"><rect x="34" y="52" width="6" height="15" rx="3" fill="${color}"/></g>
      <ellipse cx="27" cy="50" rx="17" ry="11" fill="${color}"/>
      <g class="limb paw-b"><rect x="21" y="53" width="6" height="14" rx="3" fill="${color}"/></g>
      <g class="limb paw-a"><rect x="38" y="53" width="6" height="14" rx="3" fill="${color}"/></g>
      <path d="M31 36l2-14 8 8zM51 36l-2-14-8 8z" fill="${color}"/>
      <circle cx="41" cy="39" r="12" fill="${color}"/>
      <g class="face"><circle cx="38" cy="37" r="2" fill="#1b1024"/><circle cx="47" cy="37" r="2" fill="#1b1024"/>
      <path d="M41 43q2 2 4 0" fill="none" stroke="#1b1024" stroke-width="1.4"/></g>
    </g>`, 'actor-art', '0 0 56 70');

  const laptop = '<path d="M22 48h16l3 10H25z" fill="#cbd5e1"/><circle cx="31" cy="53" r="2" fill="#ec4899"/>';
  const balloons = '<g class="balloons"><path d="M26 49Q20 20 14 6M26 49Q34 24 40 10" fill="none" stroke="#94a3b8"/><ellipse cx="13" cy="0" rx="8" ry="10" fill="#f472b6"/><ellipse cx="41" cy="4" rx="8" ry="10" fill="#38bdf8"/></g>';
  const flag = '<path d="M27 49V14" stroke="#64748b" stroke-width="2"/><path class="flag" d="M27 14h18l-5 6 5 6H27z" fill="#4ade80"/>';

  const CAST = [
    [
      { art: () => person({ skin: '#ffd0ab', hair: '#4a2a1a', shirt: '#8b5cf6', pants: '#334155', long: true, prop: laptop }), at: 0.62 },
      { art: () => cat('#fb923c'), at: 0.5, speed: 1.15 },
    ],
    [
      { art: () => person({ skin: '#c68a63', hair: '#1f1720', shirt: '#ec4899', pants: '#475569' }), at: 0.15, board: true, speed: 1.8 },
      { art: () => person({ skin: '#ffd0ab', hair: '#b45309', shirt: '#38bdf8', pants: '#1e3a8a', long: true, prop: balloons }), at: 0.8, speed: 0.7 },
    ],
    [
      { art: () => person({ skin: '#8d5a3b', hair: '#111827', shirt: '#4ade80', pants: '#374151', prop: flag }), at: 0.3 },
      { art: () => cat('#94a3b8'), at: 0.75, speed: 1.4 },
    ],
    [
      { art: () => person({ skin: '#ffd0ab', hair: '#7c2d12', shirt: '#f59e0b', pants: '#1f2937', long: true }), at: 0.2 },
      { art: () => person({ skin: '#c68a63', hair: '#312e81', shirt: '#6366f1', pants: '#0f766e', prop: laptop }), at: 0.7 },
    ],
  ];

  const scenes = [];
  document.querySelectorAll('.wave-sep').forEach((wave, i) => {
    if (reduceMotion) return;
    const actors = CAST[i % CAST.length].map((spec) => {
      const node = document.createElement('div');
      node.className = `actor${spec.board ? ' on-board' : ''}`;
      node.append(spec.art());
      if (spec.board) node.insertAdjacentHTML('beforeend', '<i class="board"></i>');
      wave.append(node);
      const actor = {
        node, x: spec.at * (wave.clientWidth - 70), dir: Math.random() < 0.5 ? -1 : 1,
        speed: spec.speed ?? 1, mode: 'walk', until: 0, jump: 0, up: 0,
      };
      const hop = () => { if (!actor.jump && !actor.up) actor.up = 330; };
      node.addEventListener('pointerenter', hop);
      node.addEventListener('click', () => { hop(); actor.mode = 'dance'; actor.until = performance.now() + 2000; });
      return actor;
    });
    const scene = { wave, actors, visible: false };
    new IntersectionObserver(([entry]) => { scene.visible = entry.isIntersecting; }).observe(wave);
    scenes.push(scene);
  });

  let last = 0;
  function step(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    scenes.filter((s) => s.visible && !s.wave.closest('.screen:not(.active)')).forEach(({ wave, actors }) => {
      const max = wave.clientWidth - 70;
      actors.forEach((a) => {
        if (now > a.until) {
          a.mode = a.node.classList.contains('on-board') ? pick(['run', 'run', 'walk'])
            : pick(['walk', 'walk', 'run', 'run', 'wave', 'dance']);
          a.until = now + 1200 + Math.random() * 2200;
          if (Math.random() < 0.3) a.up = a.up || 300;
        }
        const pace = a.mode === 'run' ? 130 : a.mode === 'walk' ? 50 : 0;
        a.x += a.dir * pace * a.speed * dt;
        if (a.x < 4 || a.x > max) { a.dir *= -1; a.x = Math.max(4, Math.min(max, a.x)); }
        // Salto con gravedad
        a.jump += a.up * dt;
        if (a.jump > 0) a.up -= 1100 * dt;
        if (a.jump <= 0) { a.jump = 0; if (a.up < 0) a.up = 0; }
        a.node.dataset.mode = a.jump ? 'jump' : a.mode;
        a.node.style.transform = `translate(${a.x}px, ${-a.jump}px)`;
        a.node.style.setProperty('--dir', a.dir);
      });
    });
    requestAnimationFrame(step);
  }
  if (scenes.length) requestAnimationFrame(step);

  // ─── Astronauta que cruza la frase ──────────────────────────
  const quoteSection = document.getElementById('quote-strip');
  if (quoteSection) {
    for (let i = 0; i < 14; i++) {
      const star = document.createElement('i');
      star.className = 'star';
      star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${-Math.random() * 3}s`;
      quoteSection.append(star);
    }
    quoteSection.insertAdjacentHTML('beforeend', '<i class="comet"></i>');
    quoteSection.append(svg(`
      <g class="flame"><path d="M32 78q5 30 5 30t6-30z" fill="#fb923c"/><path d="M35 78q2 18 2 18t4-18z" fill="#fde047"/></g>
      <rect x="28" y="48" width="16" height="32" rx="6" fill="#94a3b8"/>
      <rect x="38" y="50" width="34" height="36" rx="14" fill="#f1f5f9"/>
      <g class="kick kick-a"><rect x="44" y="80" width="11" height="23" rx="5.5" fill="#e2e8f0"/></g>
      <g class="kick kick-b"><rect x="57" y="80" width="11" height="23" rx="5.5" fill="#cbd5e1"/></g>
      <g class="salute"><rect x="66" y="38" width="10" height="28" rx="5" fill="#e2e8f0"/></g>
      <circle cx="55" cy="32" r="24" fill="#f1f5f9"/>
      <ellipse cx="58" cy="32" rx="17" ry="14" fill="#1e1b4b"/>
      <g class="blink" fill="#a5b4fc"><circle cx="52" cy="31" r="2.6"/><circle cx="65" cy="31" r="2.6"/></g>
      <path d="M53 38q6 4 11 0" fill="none" stroke="#a5b4fc" stroke-width="2" stroke-linecap="round"/>
      <rect x="47" y="60" width="16" height="10" rx="3" fill="#f472b6"/>
    `, 'astronaut', '0 0 100 112'));
  }
})();
