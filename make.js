/* The free page editor. Everything stays on the visitor's device: nothing typed or picked here is sent anywhere.
   The finished page is one index.html inside a zip, which works on any web host. */
(() => {
'use strict';
const PAGES = window.TDS_PAGES, KEY = 'tds-make-1';
const NAMES = { 'soft-neutral': 'Soft Neutral', nocturne: 'Nocturne', classic: 'Classic', editorial: 'Editorial', signature: 'Signature' };
/* [name, background, text, accent]. Light sets suit designs with white or pale cards. */
const LIGHT = [['Blush', '#f9e9e8', '#663d49', '#dba9b5'], ['Cream', '#f3e9d8', '#392b22', '#ddc39c'], ['Sage', '#dfe8df', '#244238', '#f4f1e8'], ['Sky', '#e3edf4', '#1f3b52', '#b4cfe0'], ['Lilac', '#ece6f5', '#43305f', '#cbb8e4'], ['Butter', '#fbf1cf', '#4b3a12', '#edce73']];
const DARK = [['Midnight', '#151517', '#e8d2a6', '#e8d2a6'], ['Plum', '#2a1626', '#f3d6e4', '#f3d6e4'], ['Navy', '#101c33', '#dbe6f7', '#dbe6f7'], ['Forest', '#12251d', '#dcead9', '#dcead9'], ['Espresso', '#261a14', '#f0dcc6', '#f0dcc6']];
const COLORS = { 'soft-neutral': LIGHT, signature: LIGHT.map(c => [c[0], c[1], c[2], '#fffaf4']), nocturne: [...DARK, LIGHT[1]], classic: [LIGHT[1], ...LIGHT.filter((c, i) => i !== 1), DARK[0], DARK[2]], editorial: [...LIGHT, DARK[0]] };
/* Small top lines that suit anyone. The others are only examples, so they never reach a finished page. */
const KEEP_KICKER = { classic: 1, editorial: 1 };
const $ = s => document.querySelector(s), clean = v => String(v == null ? '' : v).trim();
const count = (n, i) => { if (typeof window.gtag === 'function') window.gtag('event', n, { item_name: i }); };
const blank = style => ({ style, name: '', title: '', kicker: '', aboutHeading: '', about: '', sections: [{}, {}, {}], links: [{}, {}], buttonText: '', buttonLink: '', email: '', instagram: '', tiktok: '', linkedin: '', photo: '', photoY: 35, noPhoto: false, colors: null, credit: true });

const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k in e && !k.includes('-')) e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...kids.filter(x => x != null));
  return e;
};

/* ---------- saved work ---------- */
let d, tab = 'look', finishing = false, target = null, past = [];
const want = new URLSearchParams(location.search).get('style');
/* Only known fields of the right kind are taken from saved or opened work. */
function take(o) {
  const b = blank(PAGES[o && o.style] ? o.style : 'soft-neutral');
  if (!o) return b;
  for (const k of Object.keys(b)) if (k !== 'style' && typeof o[k] === typeof b[k] && b[k] !== null && !Array.isArray(b[k])) b[k] = o[k];
  const text = (x, keys) => Object.fromEntries(keys.map(k => [k, typeof x?.[k] === 'string' ? x[k] : '']));
  if (Array.isArray(o.sections)) b.sections = o.sections.slice(0, 6).map(x => text(x, ['title', 'text']));
  if (Array.isArray(o.links)) b.links = o.links.slice(0, 5).map(x => text(x, ['label', 'url']));
  if (!/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(b.photo)) b.photo = '';
  b.photoY = Math.min(100, Math.max(0, Number(b.photoY) || 0));
  const c = o.colors;
  if (c && ['bg', 'text', 'accent'].every(k => /^#[0-9a-f]{6}$/i.test(c[k]))) b.colors = { bg: c.bg, text: c.text, accent: c.accent };
  return b;
}
try { d = take(JSON.parse(localStorage.getItem(KEY))); } catch { d = take(null); }
const had = d.name || d.photo || d.about;
if (PAGES[want]) d.style = want;
let saveT;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(d)); $('#saved').textContent = 'Saved on this ' + (innerWidth < 860 ? 'phone' : 'device'); }
    catch { $('#saved').textContent = 'Not saved. Finish before you close this.'; }
  }, 350);
}
/* One undo step per burst of typing in the same place. */
let lastField = '', lastAt = 0;
function change(where, fn, how) {
  const now = Date.now();
  if (where !== lastField || now - lastAt > 1500) { past.push(JSON.stringify(d)); if (past.length > 40) past.shift(); }
  lastField = where; lastAt = now;
  fn();
  $('#undo').disabled = false;
  marks(); save(); draw(how === 'now' ? 0 : 220);
}
$('#undo').addEventListener('click', () => {
  if (!past.length) return;
  d = JSON.parse(past.pop()); lastField = '';
  $('#undo').disabled = !past.length;
  marks(); save(); panel(); draw(0);
});

/* ---------- the page itself ---------- */
function url(u) {
  u = clean(u);
  if (!u || /\s/.test(u)) return '';
  if (/^(https?:\/\/|mailto:|tel:)\S+/i.test(u)) return u;
  if (/^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/.test(u)) return 'mailto:' + u;
  if (/^\+?[\d().-]{7,}$/.test(u)) return 'tel:' + u.replace(/[().-]/g, '');
  return /^[\w-]+(\.[\w-]+)*\.[a-z]{2,}([/?#]|$)/i.test(u) ? 'https://' + u : '';
}
const flat = t => (Array.isArray(t) ? t : [t]).map(x => Array.isArray(x) ? x.join(' ') : x).join('\n');
const paras = t => clean(t).split(/\n+/).map(clean).filter(Boolean);
/* final: only what the person added. Otherwise empty places show the example, so the design still makes sense. */
function settings(final) {
  const s = PAGES[d.style].sample, or = (mine, example) => clean(mine) || (final ? '' : example || '');
  const secs = d.sections.map((x, i) => {
    const e = s.sections[i];
    if (final && !clean(x.text)) return null;
    if (!clean(x.text) && !clean(x.title) && !e) return null;
    return { title: clean(x.title) || (e ? e.title : 'More about me'), text: clean(x.text) ? paras(x.text) : e ? e.text : ['Your words go here.'] };
  }).filter(Boolean);
  const links = d.links.map((x, i) => {
    const e = s.links[i], u = url(x.url);
    if (u) return [clean(x.label) || u.replace(/^(https?:\/\/(www\.)?|mailto:|tel:)/i, '').split(/[/?#]/)[0], u];
    return final ? null : clean(x.label) ? [clean(x.label), 'https://example.com'] : e || null;
  }).filter(Boolean);
  const name = or(d.name, s.name);
  return {
    kicker: clean(d.kicker) || (!final || KEEP_KICKER[d.style] ? s.kicker || '' : ''),
    name, title: or(d.title, s.title),
    photo: d.noPhoto ? '' : d.photo || (final ? '' : s.photo), photoDescription: d.photo ? 'Photo of ' + name : '',
    aboutHeading: clean(d.aboutHeading) || s.aboutHeading || '',
    about: clean(d.about) ? paras(d.about) : final ? [] : s.about,
    sections: secs, links,
    buttonText: clean(d.buttonText) || s.buttonText, buttonLink: url(d.buttonLink),
    email: or(d.email, s.email), instagram: or(d.instagram, s.instagram), tiktok: or(d.tiktok, s.tiktok), linkedin: clean(d.linkedin),
    colors: d.colors || s.colors, showCredit: d.credit
  };
}
const safe = o => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/* Hides a jump link when the part it points to is empty. */
const TIDY = 'document.querySelectorAll(".jump a").forEach(function(a){var t=document.querySelector(a.getAttribute("href"));if(!t||t.hidden||(!t.children.length&&!t.textContent.trim()))a.hidden=true});';
function build(final) {
  const s = settings(final);
  const head = `<meta name="description" content="${attr(s.title || s.name)}"><meta property="og:title" content="${attr(s.name)}"><meta name="theme-color" content="${s.colors.bg}"><style>#photo img{object-position:50% ${d.photoY}%}#photo[hidden]{display:none!important}</style></head>`;
  let html = PAGES[d.style].page.replace('</head>', () => head).replace('<!--SETTINGS-->', () => `<script>window.SETTINGS=${safe(s)}</script>`).replace('</body>', () => `<script>${TIDY}</script></body>`);
  if (final) {
    const { photo, ...rest } = d;
    html = html.replace('<title>About me</title>', () => `<title>${attr(s.name)}</title>`).replace('</body>', () => `<script type="application/json" id="tds-edit">${safe(rest)}</script></body>`);
  }
  return html;
}

/* ---------- preview: two frames, so the page never blinks ---------- */
let front = $('#viewA'), back = $('#viewB'), drawT, run = 0, top0 = false;
function draw(wait) { clearTimeout(drawT); drawT = setTimeout(render, wait); }
function render() {
  const me = ++run, f = back, y = front.contentWindow ? front.contentWindow.scrollY : 0;
  f.onload = () => {
    if (me !== run) return;
    const doc = f.contentDocument;
    if (!doc || !doc.querySelector('main')) return;
    doc.head.append(Object.assign(doc.createElement('style'), { textContent: 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}body *{cursor:pointer}main{padding-bottom:60px!important}' }));
    const open = target && /^#sections:(\d)$/.exec(target);
    if (open) { const all = doc.querySelectorAll('#sections details'); if (all[open[1]]) all[open[1]].open = true; }
    f.contentWindow.scrollTo(0, top0 ? 0 : y); top0 = false;
    aim(doc);
    doc.addEventListener('click', tapped);
    [front, back] = [f, front];
    front.classList.remove('off'); front.removeAttribute('aria-hidden'); front.removeAttribute('tabindex');
    back.classList.add('off'); back.setAttribute('aria-hidden', 'true'); back.tabIndex = -1;
  };
  f.srcdoc = build(finishing);
}
function aim(doc) {
  if (!target || finishing) return;
  const m = /^#sections:(\d)$/.exec(target), t = m ? doc.querySelectorAll('#sections details')[m[1]] : doc.querySelector(target);
  if (t && !t.hidden) t.scrollIntoView({ block: 'center' });
}
function look(sel) { target = sel; const doc = front.contentDocument; if (doc && doc.querySelector('main')) aim(doc); }
/* Tapping the page opens the matching field. */
function tapped(e) {
  const a = e.target.closest('a'); if (a) e.preventDefault();
  $('#hint').classList.add('gone');
  if (finishing) return;
  const at = s => e.target.closest(s);
  if (at('#photo')) return go('photo');
  if (at('#links')) return go('links', 'l0');
  if (at('#social')) return go('links', 'email');
  if (at('#cta')) return go('links', 'buttonText');
  const s = at('#sections details');
  if (s) { const i = [...s.parentNode.children].indexOf(s); return go('words', 't' + i, true); }
  if (at('#aboutbox')) return go('words', at('[data-t=title]') ? 'title' : 'about');
  if (at('h1')) return go('words', 'name');
  if (at('[data-t=title]')) return go('words', 'title');
  if (at('[data-t=kicker]')) return go('words', 'kicker');
  if (at('footer')) return go('look');
  if (at('.banner')) return go('look');
}

/* ---------- panels ---------- */
function field(id, label, value, set, o = {}) {
  const box = el(o.rows ? 'textarea' : 'input', { id: 'f-' + id, value, placeholder: o.ex || '', maxLength: o.max || 200, autocomplete: o.auto || 'off' });
  if (o.rows) box.rows = o.rows; else box.type = o.type || 'text';
  if (o.mode) box.inputMode = o.mode;
  if (o.plain) { box.autocapitalize = 'none'; box.spellcheck = false; }
  if (!label) box.setAttribute('aria-label', o.name);
  box.addEventListener('input', () => change(id, () => set(box.value)));
  if (o.at) box.addEventListener('focus', () => look(o.at));
  return label ? el('label', { className: 'f' }, el('span', {}, label), box) : box;
}
const checkUrl = (get, box) => { const w = el('p', { className: 'warn', hidden: true }, 'That link looks unfinished. Try yourname.com'); w.setAttribute('role', 'status'); const t = () => { w.hidden = !clean(get()) || !!url(get()); }; box.addEventListener('focusout', t); if (clean(get())) t(); return w; };
const lum = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(c => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

const TABS = {
  look() {
    const row = el('div', { className: 'styles', role: 'group', 'aria-label': 'Style' });
    Object.keys(NAMES).forEach(id => row.append(el('button', { type: 'button', 'aria-pressed': d.style === id, onclick: () => { change('style', () => { d.style = id; d.colors = null; }, 'now'); panel(); count('maker_style', NAMES[id]); } },
      el('i', {}, el('img', { src: 'starters/about-me-' + id + '.webp', alt: '', width: 560, height: 1120 })), NAMES[id])));
    const now = d.colors || PAGES[d.style].sample.colors, same = c => ['bg', 'text', 'accent'].every(k => c[k].toLowerCase() === now[k].toLowerCase());
    const s0 = PAGES[d.style].sample.colors, sets = [['Original', s0.bg, s0.text, s0.accent], ...COLORS[d.style].filter(c => !(c[1] === s0.bg && c[2] === s0.text))];
    const dots = el('div', { className: 'dots', role: 'group', 'aria-label': 'Colors' });
    sets.forEach(([n, bg, text, accent]) => { const c = { bg, text, accent }, b = el('button', { type: 'button', title: n, 'aria-label': n, 'aria-pressed': same(c), onclick: () => { change('colors', () => { d.colors = c; }, 'now'); panel(); } }); b.style.setProperty('--a', bg); b.style.setProperty('--b', text); dots.append(b); });
    const warn = el('p', { className: 'warn', role: 'status', style: 'margin-top:10px', hidden: true }, 'Those two are close together, so words may be hard to read.');
    const judge = () => { const c = d.colors || s0; warn.hidden = Math.min(ratio(c.bg, c.text), d.style === 'soft-neutral' ? ratio('#ffffff', c.text) : 21, d.style === 'signature' ? ratio(c.accent, c.text) : 21) >= 4.5; };
    const own = el('div', { className: 'own', hidden: true });
    [['bg', 'Page'], ['text', 'Words'], ['accent', 'Extra']].forEach(([k, n]) => own.append(el('label', {}, el('input', { type: 'color', value: now[k], oninput: e => { change('own' + k, () => { d.colors = { ...(d.colors || now), [k]: e.target.value }; }); judge(); } }), n)));
    judge();
    const more = el('button', { type: 'button', className: 'text-btn', 'aria-expanded': false, onclick: () => { own.hidden = !own.hidden; more.setAttribute('aria-expanded', !own.hidden); } }, 'Use my own colors');
    return [el('h2', {}, 'Style'), row, el('h2', {}, 'Colors'), dots, more, own, warn,
      el('label', { className: 'tick' }, el('input', { type: 'checkbox', checked: d.credit, onchange: e => { target = '#credit'; change('credit', () => { d.credit = e.target.checked; }, 'now'); } }), 'Show the small “The Digital Side” line')];
  },
  photo() {
    target = '#photo';
    const out = [el('h2', {}, 'Your photo')];
    const pick = t => el('button', { type: 'button', className: 'big' + (d.photo ? ' line' : ''), onclick: () => $('#photoFile').click() }, t);
    if (d.photo) {
      const im = el('img', { src: d.photo, alt: 'Your photo' }); im.style.objectPosition = '50% ' + d.photoY + '%';
      out.push(el('div', { className: 'pic' }, el('i', {}, im), el('label', {}, el('span', { className: 'lab' }, 'Move it up or down'), el('input', { type: 'range', min: 0, max: 100, value: d.photoY, oninput: e => { im.style.objectPosition = '50% ' + e.target.value + '%'; change('photoY', () => { d.photoY = +e.target.value; }); } }))),
        pick('Choose a different one'), el('button', { type: 'button', className: 'text-btn', onclick: () => { change('photo', () => { d.photo = ''; }, 'now'); panel(); } }, 'Remove photo'));
    } else out.push(pick('Choose a photo'), el('label', { className: 'tick' }, el('input', { type: 'checkbox', checked: d.noPhoto, onchange: e => change('noPhoto', () => { d.noPhoto = e.target.checked; }, 'now') }), 'No photo. Keep it simple.'));
    out.push(el('p', { className: 'warn', id: 'photoMsg', role: 'status', style: 'margin:8px 0 0' }));
    return out;
  },
  words() {
    const s = PAGES[d.style].sample, S = (k, v) => { d[k] = v; };
    const out = [el('h2', {}, 'About you'),
      field('name', 'Your name', d.name, v => S('name', v), { ex: s.name, auto: 'name', max: 60, at: 'h1' }),
      field('title', 'What you do', d.title, v => S('title', v), { ex: s.title, max: 120, at: '[data-t=title]' }),
      field('about', 'A little about you', d.about, v => S('about', v), { ex: s.about[0], rows: 4, max: 1200, at: '#aboutbox' })];
    if (s.kicker) out.push(field('kicker', 'Small line up top', d.kicker, v => S('kicker', v), { ex: s.kicker, max: 60, at: '[data-t=kicker]' }));
    if (s.aboutHeading) out.push(field('aboutHeading', 'Title above it', d.aboutHeading, v => S('aboutHeading', v), { ex: s.aboutHeading, max: 60, at: '#aboutbox' }));
    out.push(el('h2', {}, 'Tap-to-open boxes'));
    d.sections.forEach((x, i) => {
      const e = s.sections[i];
      out.push(el('div', { className: 'block' },
        el('div', { className: 'row' }, field('h' + i, '', x.title || '', v => { d.sections[i].title = v; }, { ex: e ? e.title : 'Box title', name: 'Title of box ' + (i + 1), max: 60, at: '#sections:' + i }),
          el('button', { type: 'button', className: 'x', 'aria-label': 'Remove box ' + (i + 1), onclick: () => { change('del', () => { d.sections.splice(i, 1); }, 'now'); panel(); } }, '✕')),
        field('t' + i, '', x.text || '', v => { d.sections[i].text = v; }, { ex: e ? flat(e.text) : 'Your words', name: 'Words in box ' + (i + 1), rows: 3, max: 900, at: '#sections:' + i })));
    });
    if (d.sections.length < 6) out.push(el('button', { type: 'button', className: 'big line', onclick: () => { change('add', () => { d.sections.push({ title: '', text: '' }); }, 'now'); panel(); focus('h' + (d.sections.length - 1)); } }, '+ Add a box'));
    return out;
  },
  links() {
    const s = PAGES[d.style].sample, S = (k, v) => { d[k] = v; };
    const bl = field('buttonLink', 'Where it goes', d.buttonLink, v => S('buttonLink', v), { ex: 'Leave empty to use your email', plain: 1, mode: 'url', at: '#cta', max: 500 });
    const out = [el('h2', {}, 'Reach you'),
      field('email', 'Email people can see', d.email, v => S('email', v), { ex: 'you@email.com', type: 'email', auto: 'email', plain: 1, at: '#social' }),
      field('instagram', 'Instagram', d.instagram, v => S('instagram', v), { ex: 'yourname', plain: 1, at: '#social' }),
      field('tiktok', 'TikTok', d.tiktok, v => S('tiktok', v), { ex: 'yourname', plain: 1, at: '#social' }),
      field('linkedin', 'LinkedIn', d.linkedin, v => S('linkedin', v), { ex: 'yourname', plain: 1, at: '#social' }),
      el('h2', {}, 'Main button'),
      field('buttonText', 'What it says', d.buttonText, v => S('buttonText', v), { ex: s.buttonText, max: 40, at: '#cta' }), bl, checkUrl(() => d.buttonLink, bl),
      el('h2', {}, 'More links')];
    d.links.forEach((x, i) => {
      const u = field('u' + i, '', x.url || '', v => { d.links[i].url = v; }, { ex: 'yourshop.com', name: 'Address of link ' + (i + 1), plain: 1, mode: 'url', at: '#links', max: 500 });
      out.push(el('div', { className: 'block' }, el('div', { className: 'row' }, field('l' + i, '', x.label || '', v => { d.links[i].label = v; }, { ex: s.links[i] ? s.links[i][0] : 'What it says', name: 'Words on link ' + (i + 1), max: 60, at: '#links' }),
        el('button', { type: 'button', className: 'x', 'aria-label': 'Remove link ' + (i + 1), onclick: () => { change('dell', () => { d.links.splice(i, 1); }, 'now'); panel(); } }, '✕')), u, checkUrl(() => d.links[i] && d.links[i].url, u)));
    });
    if (d.links.length < 5) out.push(el('button', { type: 'button', className: 'big line', onclick: () => { change('addl', () => { d.links.push({ label: '', url: '' }); }, 'now'); panel(); focus('l' + (d.links.length - 1)); } }, '+ Add a link'));
    return out;
  }
};
function finish() {
  if (!clean(d.name)) return [el('h2', {}, 'Almost there'), el('p', { style: 'margin-bottom:14px' }, 'Add your name first. Everything else is up to you.'), el('button', { type: 'button', className: 'big', onclick: () => go('words', 'name') }, 'Add my name')];
  const miss = [];
  if (!d.photo && !d.noPhoto) miss.push(['a photo', 'photo']);
  if (!clean(d.about)) miss.push(['a little about you', 'words', 'about']);
  if (!clean(d.email) && !url(d.buttonLink) && !clean(d.instagram) && !clean(d.tiktok) && !clean(d.linkedin)) miss.push(['a way to reach you', 'links', 'email']);
  const out = [el('h2', {}, 'This is your page')];
  if (miss.length) { const n = el('p', { className: 'note' }, 'Empty parts stay hidden. You can still add '); miss.forEach(([t, a, b], i) => n.append(i ? (i === miss.length - 1 ? ' or ' : ', ') : '', el('button', { type: 'button', className: 'text-btn', onclick: () => go(a, b) }, t))); n.append('.'); out.push(n); }
  const got = el('p', { className: 'warn', role: 'status', style: 'margin:10px 0 0' });
  const steps = el('ol', { className: 'steps' },
    el('li', {}, el('h3', {}, 'Save it'), el('button', { type: 'button', className: 'big', onclick: () => download(got) }, 'Save my page ↓'), got),
    el('li', {}, el('h3', {}, 'Put it online, free'),
      el('ol', {}, el('li', {}, 'Open Netlify and sign up or log in.'), el('li', {}, 'Tap ', el('b', {}, 'Upload your project'), '.'), el('li', {}, 'Pick the file you saved: ', el('b', {}, fileName()), '.')),
      el('a', { className: 'big line', href: 'https://app.netlify.com/drop', target: '_blank', rel: 'noopener', onclick: () => count('maker_host', 'Netlify') }, 'Open Netlify ↗'),
      el('p', { style: 'margin:12px 0 0' }, 'Netlify is a separate company. Without an account, it removes your page after an hour.')),
    el('li', {}, el('h3', {}, 'Share it'), el('p', {}, 'Netlify gives you a link. Put it in your bio, or wear it.'),
      el('a', { className: 'big line', href: 'tap-jewelry.html', onclick: () => count('maker_tap', 'finish') }, 'See tap jewelry')));
  out.push(steps, el('button', { type: 'button', className: 'text-btn', onclick: () => go('look') }, '← Keep editing'), el('br'),
    el('button', { type: 'button', className: 'text-btn', onclick: () => { if (startSure) { past.push(JSON.stringify(d)); d = blank(d.style); $('#undo').disabled = false; startSure = false; marks(); save(); go('look'); } else { startSure = true; panel(); } } }, startSure ? 'Tap again to clear everything' : 'Start over'));
  return out;
}
let startSure = false;
function panel() {
  const p = $('#panel'), sheet = $('#sheet'), y = sheet.scrollTop;
  p.replaceChildren(...(finishing ? finish() : [...TABS[tab](), ...(tab === 'look' && !had ? [el('button', { type: 'button', className: 'text-btn', onclick: () => $('#pageFile').click() }, 'Open a page I saved before')] : [])]));
  document.querySelectorAll('#dock button').forEach(b => b.setAttribute('aria-current', !finishing && b.dataset.tab === tab));
  sheet.scrollTop = y;
  const on = p.querySelector('.styles [aria-pressed=true]');
  if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.clientWidth / 2 + 42;
}
function focus(id, show) { const f = document.getElementById('f-' + id); if (!f) return; f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' }); }
function go(t, id) {
  const was = finishing; finishing = false; if (tab !== t || was) { tab = t; target = null; $('#sheet').scrollTop = 0; }
  panel(); if (was) draw(0); else if (t === 'photo') look('#photo');
  if (id) focus(id);
}
function marks() {
  const ok = { look: false, photo: d.photo || d.noPhoto, words: clean(d.name) && (clean(d.title) || clean(d.about)), links: clean(d.email) || clean(d.instagram) || clean(d.tiktok) || clean(d.linkedin) || url(d.buttonLink) };
  document.querySelectorAll('#dock button').forEach(b => b.classList.toggle('ok', !!ok[b.dataset.tab]));
}
document.querySelectorAll('#dock button').forEach(b => b.addEventListener('click', () => { $('#hint').classList.add('gone'); go(b.dataset.tab); }));
$('#done').addEventListener('click', () => { finishing = true; startSure = false; target = null; top0 = true; $('#hint').classList.add('gone'); if (document.activeElement) document.activeElement.blur(); $('#sheet').scrollTop = 0; panel(); draw(0); count('maker_finish', NAMES[d.style]); });

/* ---------- photo ---------- */
$('#photoFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  const say = t => { const m = $('#photoMsg'); if (m) m.textContent = t; };
  say('One moment…');
  const src = URL.createObjectURL(f);
  try {
    const im = new Image(); im.src = src; await im.decode();
    const k = Math.min(1, 1000 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    const data = c.toDataURL('image/jpeg', .84);
    change('photo', () => { d.photo = data; d.photoY = 35; d.noPhoto = false; }, 'now'); panel(); count('maker_photo', 'added');
  } catch { say('That picture wouldn’t open. Try a different one, or a screenshot of it.'); }
  URL.revokeObjectURL(src);
});

/* ---------- save and reopen ---------- */
const fileName = () => (clean(d.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'my') + '-page.zip';
function crc(b) { let c = -1; for (let i = 0; i < b.length; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return (c ^ -1) >>> 0; }
/* A plain, uncompressed zip with one file in it. */
function zip(name, bytes) {
  const n = new TextEncoder().encode(name), sum = crc(bytes), t = new Date(), time = t.getHours() << 11 | t.getMinutes() << 5 | t.getSeconds() >> 1, day = t.getFullYear() - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
  const part = (sig, list) => { const a = [sig & 255, sig >> 8 & 255, sig >> 16 & 255, sig >>> 24]; list.forEach(([v, w]) => { for (let i = 0; i < w; i++) a.push(Math.floor(v / 2 ** (8 * i)) & 255); }); return new Uint8Array(a); };
  const same = [[20, 2], [0x800, 2], [0, 2], [time, 2], [day, 2], [sum, 4], [bytes.length, 4], [bytes.length, 4], [n.length, 2], [0, 2]];
  const one = part(0x04034b50, same), two = part(0x02014b50, [[20, 2], ...same, [0, 2], [0, 2], [0, 2], [0, 4], [0, 4]]);
  const start = one.length + n.length + bytes.length;
  return new Blob([one, n, bytes, two, n, part(0x06054b50, [[0, 2], [0, 2], [1, 2], [1, 2], [two.length + n.length, 4], [start, 4], [0, 2]])], { type: 'application/zip' });
}
async function download(msg) {
  const name = fileName(), file = zip('index.html', new TextEncoder().encode(build(true)));
  count('maker_save', NAMES[d.style]);
  /* Browsers inside apps often block saving. Sharing the file reaches Save to Files there. */
  const inApp = /FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Pinterest|Snapchat|; wv\)/i.test(navigator.userAgent);
  if (inApp) {
    try { const f = new File([file], name, { type: 'application/zip' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    msg.textContent = 'This app may block saving. Tap its menu, choose “Open in browser”, and save from there. You’d start fresh, so do it before you add much.';
  }
  const a = el('a', { href: URL.createObjectURL(file), download: name }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  if (!inApp) msg.textContent = 'Look for ' + name + ' in your downloads.';
}
$('#pageFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || f.size > 12e6) return;
  try {
    const t = await f.text(), a = t.match(/<script type="application\/json" id="tds-edit">(.*?)<\/script>/s), b = t.match(/<script>window\.SETTINGS=(\{.*?\})<\/script>/s);
    const work = take({ ...JSON.parse(a[1]), photo: JSON.parse(b[1]).photo });
    change('open', () => { d = work; }, 'now'); panel(); $('#saved').textContent = 'Opened';
  } catch { $('#saved').textContent = 'That file isn’t a page made here.'; }
});

/* ---------- room for the keyboard ---------- */
const vv = window.visualViewport;
function size() {
  const h = vv ? vv.height : innerHeight, r = document.documentElement, typing = innerWidth < 860 && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && !/^(checkbox|range|color)$/.test(document.activeElement.type) && h < tall * .78;
  if (!typing && h > tall) tall = h;
  r.style.setProperty('--h', Math.round(h) + 'px'); r.style.setProperty('--top', Math.round(vv ? vv.offsetTop : 0) + 'px');
  if (typing !== document.body.classList.contains('typing')) { document.body.classList.toggle('typing', typing); if (typing) setTimeout(() => { const a = document.activeElement; if (a.scrollIntoView) a.scrollIntoView({ block: 'center' }); aim(front.contentDocument); }, 60); }
}
let tall = vv ? vv.height : innerHeight;
if (vv) { vv.addEventListener('resize', size); vv.addEventListener('scroll', size); }
addEventListener('orientationchange', () => { tall = 0; setTimeout(size, 300); });
document.addEventListener('focusout', () => setTimeout(size, 50));
size(); marks(); panel(); draw(0);
if (had) { $('#hint').textContent = 'Welcome back. Your work is here.'; }
setTimeout(() => $('#hint').classList.add('gone'), 5000);
count('maker_open', NAMES[d.style]);
})();
