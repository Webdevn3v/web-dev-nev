/* Find your style: three taps turn a ring of real templates until one stops in front.
   Answers stay on the device. Prices, links and holds come from catalog.js. */
(() => {
  'use strict';
  const { prices, products, styles } = window.TDS_CATALOG;
  const { phone, still } = window.TDS3D;
  const box = document.getElementById('quiz');
  const ring = document.getElementById('ring');
  const page = document.body;
  const byId = id => styles.find(s => s.id === id);
  const ok = u => /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(u || '');
  const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const track = (name, item) => { if (typeof window.gtag === 'function') window.gtag('event', name, { item_name: item }); };
  const shot = (style, key) => 'shop/' + style.shots + '-' + (key === 'kit' ? 'website' : key) + '.webp';

  /* ---------- the ring ---------- */
  const STEP = 360 / styles.length;
  const spin = make('div', { className: 'spin' });
  const phones = styles.map((s, i) => { const p = phone(shot(s, 'website'), true); p.dataset.tint = s.id; p.dataset.i = i; return p; });
  spin.append(...phones);
  ring.append(spin);
  let angle = 0, goal = 0, raf = 0, front = 0, radius = 0;
  function measure() { radius = phones[0].offsetWidth * 1.42; draw(); }
  function draw() {
    spin.style.transform = 'translateZ(' + -radius + 'px) rotateX(-5deg) rotateY(' + angle + 'deg)';
    phones.forEach((p, i) => {
      const a = ((i * STEP + angle) % 360 + 540) % 360 - 180;
      p.style.transform = 'rotateY(' + i * STEP + 'deg) translateZ(' + radius + 'px)';
      const near = Math.cos(a * Math.PI / 180);
      p.style.filter = 'brightness(' + (.5 + .5 * Math.max(0, near)).toFixed(2) + ')';
      p.classList.toggle('away', near < 0);
      p.style.pointerEvents = near > .2 ? 'auto' : 'none';
    });
  }
  function move() {
    angle += (goal - angle) * .075;
    if (Math.abs(goal - angle) < .05) { angle = goal; raf = 0; } else raf = requestAnimationFrame(move);
    draw();
  }
  function go() { if (ring.classList.contains('wait')) return; if (still) { angle = goal; draw(); } else if (!raf) raf = requestAnimationFrame(move); }
  /* always at least `turns` full turns, so an answer feels like one */
  function face(i, turns = 0) {
    front = i;
    let to = -i * STEP;
    while (to > goal - turns * 360) to -= 360;
    if (!turns) { to = -i * STEP + Math.round((goal + i * STEP) / 360) * 360; }
    goal = to;
    page.dataset.tint = styles[i].id;
    go();
  }
  /* a screen is swapped only once its picture has loaded */
  const ready = src => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
  const loadAll = key => Promise.all(styles.map(s => ready(shot(s, key))));
  let wanted = 'website';
  function screens(key) {
    wanted = key;
    loadAll(key).then(() => {
      if (wanted !== key) return;
      ring.classList.add('change');
      setTimeout(() => {
        phones.forEach((p, i) => { p.querySelector('img').src = shot(styles[i], key); });
        ring.classList.remove('change');
      }, still ? 0 : 220);
    });
  }
  let start = null, from = 0, moved = false;
  ring.addEventListener('pointerdown', e => { start = e.clientX; from = goal; moved = false; });
  addEventListener('pointermove', e => {
    if (start === null) return;
    const d = e.clientX - start;
    if (Math.abs(d) > 6) moved = true;
    goal = from + d * .42;
    go();
  }, { passive: true });
  const drop = () => {
    if (start === null) return;
    start = null;
    if (moved) face(((Math.round(-goal / STEP) % styles.length) + styles.length) % styles.length);
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  phones.forEach((p, i) => p.addEventListener('click', () => { if (!moved) face(i); }));
  addEventListener('resize', measure);

  /* ---------- questions ---------- */
  const QUESTIONS = [
    { key: 'need', ask: 'What do you need first?', choices: [['card', 'A card people save', 'clearwater'], ['door', 'A link that guides people', 'golden-hour'], ['website', 'A phone-first website', 'high-vis'], ['kit', 'All three, linked', 'linen']] },
    { key: 'work', ask: 'What kind of work do you do?', choices: [['golden-hour', 'Real estate'], ['high-vis', 'Roofing or trades'], ['copper-line', 'Heating and cooling'], ['linen', 'Design or creative'], ['clearwater', 'Health or wellness'], ['brass-seal', 'Law or advice'], ['candlelight', 'Memorial or ceremony'], ['', 'Something else']] },
    { key: 'feel', ask: 'How should it feel?', choices: [
      ['Warm', 'Warm', 'and personal', 'linear-gradient(150deg,#F3C98B,#A85A24)', 'radial-gradient(circle at 34% 30%,#FFE9C4,#D07A2C)', '#1E0F05', 'italic 400 1.9rem/1 Georgia,serif', '50%'],
      ['Bold', 'Bold', 'and direct', 'linear-gradient(150deg,#1C1F12,#0A0B07)', 'linear-gradient(135deg,#E4FF52,#93AE12)', '#F6FBDD', '900 2rem/1 Impact,"Arial Black",sans-serif', '14px', '0'],
      ['Calm', 'Calm', 'and quiet', 'linear-gradient(150deg,#1E7F86,#0A2C38)', 'radial-gradient(circle at 34% 30%,#D9FFFA,#2BA79D)', '#F0FFFD', '300 1.9rem/1 var(--heading)', '50%'],
      ['Classic', 'Classic', 'and established', 'linear-gradient(150deg,#40250F,#1B0F06)', 'conic-gradient(from 40deg,#F1D08A,#8C6427,#F1D08A,#8C6427,#F1D08A)', '#F8E8C6', '400 1.9rem/1 Georgia,serif', '50%'],
      ['Light', 'Bright', 'and airy', 'linear-gradient(150deg,#FFFDF8,#E3D2BA)', 'linear-gradient(135deg,#FFFFFF,#C98F75)', '#2A1C12', '700 1.9rem/1 var(--heading)', '34% 66% 60% 40%'],
      ['Dark', 'Dark', 'and polished', 'linear-gradient(150deg,#2B2825,#050505)', 'linear-gradient(135deg,#B8B2A8,#1D1B19 70%)', '#FFF9F0', '700 1.9rem/1 var(--heading)', '20px']
    ] }
  ];
  const answers = {};

  function picture(q, c) {
    if (q.key === 'feel') {
      const [, word, rest, bg, orb, ink, face3, rad, ls] = c;
      const m = make('span', { className: 'mood' }, make('strong', {}, word), make('small', {}, rest));
      m.style.cssText = 'background:' + bg + ';--orb:' + orb + ';--ink:' + ink + ';--face:' + face3 + ';--rad:' + rad + (ls ? ';--ls:' + ls : '');
      return m;
    }
    const style = byId(q.key === 'need' ? c[2] : c[0]) || byId('linen');
    const st = make('span', { className: 'st' });
    st.dataset.tint = style.id;
    if (c[0] === 'kit' || c[0] === '') {
      st.classList.add('fan');
      const set = c[0] === 'kit' ? ['card', 'door', 'website'].map(k => [style, k]) : [['linen', 'website'], ['high-vis', 'card'], ['clearwater', 'website']].map(([s, k]) => [byId(s), k]);
      st.append(...set.map(([s, k]) => phone(shot(s, k), true)));
    } else st.append(phone(shot(style, q.key === 'need' ? c[0] : answers.need || 'card'), true));
    const box2 = make('span', {}, st, make('em', {}, c[1]));
    return box2;
  }
  function step(i, focus) {
    const q = QUESTIONS[i];
    ring.classList.remove('won');
    const line = make('div', { className: 'dotline' }, ...QUESTIONS.map((_, n) => make('i', { className: n <= i ? 'on' : '' })));
    line.setAttribute('aria-hidden', 'true');
    const legend = make('legend', { tabIndex: -1 }, make('span', { className: 'sr-only' }, 'Question ' + (i + 1) + ' of 3. '), q.ask);
    const choices = make('div', { className: 'choices' + (q.choices.length === 6 ? ' three' : '') }, ...q.choices.map((c, n) => {
      const b = make('button', { type: 'button' }, picture(q, c));
      b.style.setProperty('--i', n);
      b.addEventListener('click', () => answer(i, c[0]));
      return b;
    }));
    const kids = [line, make('fieldset', {}, legend, choices)];
    if (i) { const back = make('button', { type: 'button', className: 'step-back' }, 'Back'); back.addEventListener('click', () => step(i - 1, true)); kids.push(back); }
    box.replaceChildren(...kids);
    if (focus) { legend.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' }); }
  }
  function answer(i, value) {
    answers[QUESTIONS[i].key] = value;
    if (i === 0) { screens(value); face((front + 2) % styles.length, 1); }
    if (i === 1) face(value ? styles.findIndex(s => s.id === value) : (front + 3) % styles.length, 1);
    if (i < 2) step(i + 1, true); else result();
  }

  function result() {
    const product = products.find(p => p.key === answers.need);
    /* trade counts most, then feel; a product that is on sale breaks a tie */
    const score = s => (s.id === answers.work ? 5 : 0) + (s.looks.includes(answers.feel) ? 3 : 0) + (ok(s.buy[product.key]) ? 1 : 0);
    const ranked = [...styles].sort((a, b) => score(b) - score(a));
    const top = ranked[0];
    const address = s => 'library.html#' + product.id + '/' + s.id;
    ring.classList.add('won');
    measure();
    face(styles.indexOf(top), 2);
    const title = make('h2', { tabIndex: -1 }, top.name);
    const buy = make('a', { className: 'buy' }, 'Buy $' + prices[product.key]);
    if (ok(top.buy[product.key])) buy.href = top.buy[product.key];
    else { buy.textContent = 'Available soon'; buy.setAttribute('aria-disabled', 'true'); }
    const again = make('button', { type: 'button', className: 'again' }, 'Start over');
    again.addEventListener('click', () => step(0, true));
    const near = make('ul', {}, ...ranked.slice(1, 3).map(s => {
      const st = make('span', { className: 'st' }, phone(shot(s, product.key), true));
      const a = make('a', { href: address(s) }, st, make('b', {}, s.name));
      a.dataset.tint = s.id;
      return make('li', {}, a);
    }));
    box.replaceChildren(make('div', { className: 'match' },
      make('p', { className: 'kicker' }, 'Your match'), title, make('p', {}, top.line),
      make('p', { className: 'sample' }, product.name + ', $' + prices[product.key] + (product.key === 'kit' ? '. Card, door and website.' : '')),
      make('div', { className: 'cta' }, buy, make('a', { className: 'buy ghost', href: address(top) }, 'See it live')),
      make('div', { className: 'jobs' }, make('h2', {}, 'Also close'), near), again));
    title.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    track('style_match', top.name + ' / ' + product.name);
  }
  measure();
  page.dataset.tint = styles[0].id;
  ring.classList.add('wait');
  if (!still) { angle = 300; draw(); }
  Promise.race([loadAll('website'), new Promise(r => setTimeout(r, 4000))]).then(() => {
    ring.classList.remove('wait');
    go();
    loadAll('card');
    loadAll('door');
  });
  step(0, false);
})();
