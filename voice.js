/* Brand voice quiz. No AI. Answers stay in this browser. */
(() => {
  'use strict';
  const box = document.getElementById('quiz');
  const intro = document.getElementById('intro');
  const C = window.TDS_CATALOG;
  const VOICES = {
    warm: { name: 'Warm Welcome', about: 'You make people feel like regulars the first time they meet you.', end: 'Come as you are.', say: ['Come say hi', 'Glad you’re here', 'Let’s chat'], skip: ['Submit', 'Clients', 'Per our policy'], button: 'Come say hi', style: 'golden-hour', colors: ['#17100B', '#C9A25C', '#F3E6D0'] },
    bold: { name: 'Loud and Clear', about: 'You say it straight, then you get it done.', end: 'Let’s get it done.', say: ['Done right', 'Here’s the price', 'Call now'], skip: ['Maybe', 'We strive to', 'Kindly'], button: 'Let’s go', style: 'high-vis', colors: ['#0B0C0A', '#C6F224', '#F4F4EF'] },
    calm: { name: 'Easy Does It', about: 'You take the pressure off, and people breathe easier around you.', end: 'No rush. You’re in good hands.', say: ['Take your time', 'Ask us anything', 'One step at a time'], skip: ['Hurry', 'Last chance', 'Act now'], button: 'Take a look', style: 'clearwater', colors: ['#173B47', '#0E8577', '#F7FBFA'] },
    classic: { name: 'Sharp and Kind', about: 'You’re on time, prepared and good to people. They trust you quickly.', end: 'Handled properly, every time.', say: ['Here’s the plan', 'Consider it handled', 'Book a meeting'], skip: ['Stuff', 'ASAP', 'No worries'], button: 'Book a meeting', style: 'brass-seal', colors: ['#24150C', '#A67C45', '#F6EFE5'] },
    bright: { name: 'Light and Lovely', about: 'You notice the details, and everything you touch looks better.', end: 'Made to feel like you.', say: ['Made for you', 'Your kind of space', 'Start here'], skip: ['Cheap', 'Basic', 'One size fits all'], button: 'Start here', style: 'linen', colors: ['#2B2622', '#9A614B', '#F7F1E8'] },
    quiet: { name: 'Quietly Confident', about: 'You don’t need to be loud. People feel how much you care.', end: 'Thoughtful, start to finish.', say: ['We’re here', 'With care', 'Whenever you’re ready'], skip: ['Amazing', 'Best ever', 'Don’t miss out'], button: 'Get in touch', style: 'candlelight', colors: ['#0C0C0C', '#B99B6B', '#F1EDE6'] }
  };
  /* words, then points for each voice */
  const QUESTIONS = [
    ['It’s 8:55 and you have a 9:00. Where are you?', [['Already there, coffee in hand', { classic: 2, quiet: 1 }], ['Walking in, saying hi to everyone', { warm: 2, bright: 1 }], ['Parking. I’ll make it', { bold: 2 }], ['It starts when I get there', { calm: 2 }]]],
    ['What does your desk look like right now?', [['One notebook, one pen', { classic: 2, quiet: 1 }], ['Flowers, a candle, good light', { bright: 2, quiet: 1 }], ['Three projects at once', { bold: 2, warm: 1 }], ['What desk?', { calm: 2, bold: 1 }]]],
    ['What’s playing while you work?', [['Jazz, turned down low', { classic: 2, quiet: 1 }], ['Rock, turned up', { bold: 2, calm: 1 }], ['Feel-good throwbacks', { warm: 2, bright: 1 }], ['Nothing. I like the quiet', { quiet: 2, calm: 1 }]]],
    ['A customer is nervous. What do you do first?', [['Make them laugh', { warm: 2, bold: 1 }], ['Slow down and listen', { calm: 2, quiet: 1 }], ['Show them the plan', { classic: 2, bold: 1 }], ['Make the room feel nice', { bright: 2, warm: 1 }]]],
    ['What would a regular say about you?', [['“They feel like family”', { warm: 3 }], ['“They get it done”', { bold: 3 }], ['“They never rush me”', { calm: 3 }], ['“They’re always on it”', { classic: 3 }], ['“They have the best taste”', { bright: 3 }], ['“They really care”', { quiet: 3 }]]]
  ];
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props || {}); n.append(...kids); return n; };
  const picks = [];
  const me = { name: '', does: '', place: '' };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function show(i, node) {
    intro.hidden = i > 0;
    const dots = el('div', { className: 'v-dots', ariaHidden: 'true' }, ...Array.from({ length: 6 }, (_, n) => el('i', { className: n <= i ? 'on' : '' })));
    const kids = i < 6 ? [dots, node] : [node];
    if (i > 0 && i < 6) { const back = el('button', { type: 'button', className: 'v-back' }, 'Back'); back.onclick = () => (i === 5 ? ask(4) : ask(i - 1)); kids.push(back); }
    box.replaceChildren(...kids);
    if (i > 0) { const h = box.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'instant' }); }
  }
  function ask(i) {
    const [q, choices] = QUESTIONS[i];
    const list = el('div', { className: 'v-choices' }, ...choices.map(([text], n) => {
      const b = el('button', { type: 'button' }, text);
      if (picks[i] === n) b.setAttribute('aria-pressed', 'true');
      b.onclick = () => { picks[i] = n; i < 4 ? ask(i + 1) : details(); };
      return b;
    }));
    show(i, el('section', {}, el('h2', { className: 'v-q' }, q), list));
  }
  function details() {
    const field = (label, key, hint, required) => {
      const input = el('input', { name: key, value: me[key], placeholder: hint, maxLength: 40, required, autocomplete: key === 'name' ? 'name' : 'off' });
      return el('label', {}, label, input);
    };
    const msg = el('p', { className: 'msg' });
    msg.setAttribute('role', 'status');
    const form = el('form', { className: 'card', noValidate: true }, field('Your name or business name', 'name', 'Maya Ellis', true), field('What you do', 'does', 'Hair stylist', true), field('Where', 'place', 'Columbia, MD', false), el('button', { type: 'submit', className: 'go' }, 'Show me'), msg, el('p', { className: 'fine' }, 'This stays in your browser. We don’t save it.'));
    form.onsubmit = e => {
      e.preventDefault();
      for (const k of Object.keys(me)) me[k] = form.elements[k].value.trim();
      if (!me.name || !me.does) { msg.textContent = 'Add your name and what you do.'; form.elements[me.name ? 'does' : 'name'].focus(); return; }
      result();
    };
    show(5, el('section', {}, el('h2', { className: 'v-q' }, 'Last one. Who are we putting on the page?'), form));
  }
  function voice() {
    const score = {};
    picks.forEach((n, i) => Object.entries(QUESTIONS[i][1][n][1]).forEach(([k, v]) => { score[k] = (score[k] || 0) + v; }));
    const last = Object.keys(QUESTIONS[4][1][picks[4]][1])[0];
    return Object.keys(VOICES).sort((a, b) => (score[b] || 0) - (score[a] || 0) || (b === last) - (a === last))[0];
  }
  /* put their words on the real card page */
  const SWAPS = {
    'golden-hour': { h: 'h1', role: '.meta', hide: '.broker' },
    'high-vis': { h: 'h1', role: 'h1+p', hide: '.northline-card-brand' },
    linen: { h: 'h1', role: 'h1+p', hide: '.atelier-owner-kicker', line: '.atelier-owner-signature' },
    clearwater: { h: 'h1', role: '.lumina-doctor-role', hide: '.lumina-doctor-kicker,.brand', line: '.lumina-doctor-lede' },
    'brass-seal': { h: 'h1', role: 'h1+p', hide: '.attorney-card-brand', line: '.attorney-card-line' },
    candlelight: { h: 'section h2', role: 'section .kicker', hide: '' }
  };
  function result() {
    const v = VOICES[voice()];
    const style = C.styles.find(s => s.id === v.style);
    const role = cap(me.does) + (me.place ? ' · ' + me.place : '');
    const line = cap(me.does) + (me.place ? ' in ' + me.place : '') + '. ' + v.end;
    const frame = el('iframe', { title: me.name + ' on the ' + style.name + ' card', tabIndex: -1 });
    const phone = el('div', { className: 'v-phone' }, frame);
    frame.onload = () => {
      /* some cards settle into place a moment after they load */
      setTimeout(() => {
        try { fill(frame.contentDocument, SWAPS[v.style], role, v.end); } catch { /* the plain example still shows */ }
        phone.classList.add('ready');
      }, 900);
    };
    frame.src = style.demos[0].card;
    const words = (title, list, tone) => el('section', { className: 'card ' + tone }, el('h3', {}, title), el('p', { className: 'v-words' }, ...list.map(w => el('span', {}, w))));
    const copy = el('button', { type: 'button', className: 'go' }, 'Copy my line');
    copy.onclick = () => navigator.clipboard.writeText(line).then(() => { copy.textContent = 'Copied'; }, () => { copy.textContent = 'Press and hold the line to copy'; });
    const again = el('button', { type: 'button', className: 'v-back' }, 'Start over');
    again.onclick = () => { picks.length = 0; ask(0); };
    const swatches = el('div', { className: 'v-colors' }, ...v.colors.map(c => { const s = el('span', {}); s.style.background = c; return s; }));
    swatches.setAttribute('aria-hidden', 'true');
    show(6, el('div', { className: 'v-result' },
      el('p', { className: 'lead' }, 'Your brand voice is'),
      el('h2', { className: 'v-name' }, v.name),
      el('p', { className: 'lead' }, v.about),
      phone,
      el('p', { className: 'fine v-note' }, 'Your name on the ' + style.name + ' style. Your photo and links go in when you set it up.'),
      swatches,
      el('div', { className: 'gos' }, el('a', { className: 'go', href: 'library.html#digital-business-card/' + style.id }, 'Get this card, $' + C.prices.card), el('a', { className: 'go line', href: 'tap-jewelry.html' }, 'See the tap pieces')),
      el('p', { className: 'fine v-note' }, 'Every tap piece comes with a free card in our standard look.'),
      el('div', { className: 'cards' },
        el('section', { className: 'card night' }, el('h3', {}, 'your line'), el('p', { className: 'v-line' }, line), el('div', { className: 'gos' }, copy)),
        words('say this', v.say, 'custard'), words('skip this', v.skip, ''), words('on your button', [v.button], 'flan')),
      again));
    if (typeof window.gtag === 'function') window.gtag('event', 'voice_match', { item_name: v.name });
  }
  function fill(doc, map, role, end) {
    const css = doc.createElement('style');
    css.textContent = '#tds-demo-label{display:none!important}::-webkit-scrollbar{display:none}';
    doc.head.append(css);
    const seen = n => n && n.checkVisibility();
    const heads = [...doc.querySelectorAll(map.h)].filter(n => seen(n) && n.getBoundingClientRect().bottom > 0 && n.getBoundingClientRect().top < 804);
    const h = heads[0];
    if (!h) return;
    h.textContent = me.name;
    if (me.name.length > 15) h.style.fontSize = Math.max(.55, 15 / me.name.length) * parseFloat(getComputedStyle(h).fontSize) + 'px';
    const put = (sel, text) => { const n = sel && [...doc.querySelectorAll(sel)].find(seen); if (n) n.textContent = text; };
    put(map.role, role);
    put(map.line, end);
    if (map.hide) doc.querySelectorAll(map.hide).forEach(n => { n.style.visibility = 'hidden'; });
  }
  ask(0);
})();
