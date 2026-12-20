const BUY_LINKS = {
  "Rivermore": {
    "card": "https://buy.stripe.com/7sY4gzbOI2dSekc9Pd6oo00",
    "door": "https://buy.stripe.com/7sY6oH1a47ycfogf9x6oo01",
    "website": "https://buy.stripe.com/6oU9ATdWQg4I3Fy9Pd6oo02",
    "kit": "https://buy.stripe.com/3cIeVd7ysf0E7VO2mL6oo03"
  },
  "Lumina": {
    "card": "https://buy.stripe.com/3cI4gz2e8g4IgskgdB6oo04",
    "door": "https://buy.stripe.com/dRm5kD1a4aKo0tm6D16oo05",
    "website": "https://buy.stripe.com/dRmeVdbOI3hWcc4f9x6oo06",
    "kit": "https://buy.stripe.com/5kQcN55qkg4Ia3W5yX6oo07"
  },
  "Atelier House": {
    "card": "https://buy.stripe.com/3cI9AT6uo5q47VO4uT6oo08",
    "door": "https://buy.stripe.com/aFabJ1cSMf0Ea3W6D16oo0a",
    "website": "https://buy.stripe.com/dRm3cv2e89Gka3W9Pd6oo0b",
    "kit": "https://buy.stripe.com/00w8wP2e8dWA6RK5yX6oo0c"
  },
  "Northline Roofing": {
    "card": "https://buy.stripe.com/00wfZh8Cw5q41xqf9x6oo0d",
    "door": "https://buy.stripe.com/28E28r8Cw05K1xq6D16oo0e",
    "website": "https://buy.stripe.com/aFa5kD4mg7ycgsk6D16oo0f",
    "kit": "https://buy.stripe.com/4gM5kD6uocSw3Fyd1p6oo0g"
  },
  "Frederick Legacy Law": {
    "card": "https://buy.stripe.com/cNi7sLdWQ9Gkdg83qP6oo0h",
    "door": "https://buy.stripe.com/cNiaEX7ys6u8a3W4uT6oo0i",
    "website": "https://buy.stripe.com/14A6oH8Cw5q4b80f9x6oo0j",
    "kit": "https://buy.stripe.com/28E00j6uobOsfogf9x6oo0k"
  },
  "Marsh Brothers": {
    "card": "https://buy.stripe.com/3cI5kDf0U3hWekc0eD6oo0l",
    "door": "https://buy.stripe.com/3cIcN50605q41xq2mL6oo0m",
    "website": "https://buy.stripe.com/aFafZhf0U9Gk4JC2mL6oo0n",
    "kit": "https://buy.stripe.com/eVq14n9GA5q43Fy9Pd6oo0o"
  },
  "Hallow & Grace": {
    "card": "https://buy.stripe.com/7sY00jaKE05K4JC6D16oo0p",
    "door": "https://buy.stripe.com/8x23cv4mgdWAgsk7H56oo0q",
    "website": "https://buy.stripe.com/28E8wP3ic8Cgekc0eD6oo0r",
    "kit": "https://buy.stripe.com/cNi28r2e8g4IfogbXl6oo0s"
  }
};
const PREVIEW_LINKS = {
  "Rivermore": "https://thedigitalside.org/avery-cole-door.html",
  "Lumina": "https://thedigitalside.org/lumina-door.html",
  "Atelier House": "https://thedigitalside.org/atelier-door.html",
  "Northline Roofing": "https://thedigitalside.org/northline-door.html",
  "Frederick Legacy Law": "https://thedigitalside.org/door-frederick-legacy-law.html",
  "Marsh Brothers": "https://thedigitalside.org/hvac-door.html",
  "Hallow & Grace": "https://thedigitalside.org/hallow-grace-door.html"
};
/* image prefix + the style's own brand colour (used only as a soft glow).
   `tag` is the customer-facing industry label; the object key stays the internal
   style name used by Stripe mappings, images, demos and fulfillment. */
const LOOKS = {
  "Rivermore":            { img: "rivermore", tone: "#b9905d", tag: "Real Estate" },
  "Lumina":               { img: "lumina",    tone: "#2aa596", tag: "Dental" },
  "Atelier House":        { img: "atelier",   tone: "#a56f55", tag: "Interior Design" },
  "Northline Roofing":    { img: "northline", tone: "#c9f128", tag: "Roofing" },
  "Frederick Legacy Law": { img: "frederick", tone: "#b58b47", tag: "Law" },
  "Marsh Brothers":       { img: "marsh",     tone: "#c17a4a", tag: "HVAC" },
  "Hallow & Grace":       { img: "hallow",    tone: "#c8a96e", tag: "Funeral Home" }
};
const PRICES = { card: 29, door: 79, website: 149, kit: 199 };
/* ---------- Done For You ----------
   One entry per product. `buy` is a buy.stripe.com link, or null when none exists yet.
   With no `buy`, the option shows "Get a quote" and opens the inquiry form with the
   product and industry already filled in.
   `price` is the amount shown today. `from: true` keeps the existing "From" wording.
   NOT approved yet: fixed prices for door, website and kit, and checkout links for them.
   Set price/from/buy here once the founder approves scope and price; no markup changes needed. */
const DFY = {
  card:    { price: 100,  from: false, buy: 'https://buy.stripe.com/9B6aEXdWQdWAgsk9Pd6oo0t', interest: 'Digital Business Card' },
  door:    { price: 250,  from: true,  buy: null, interest: 'Digital Door' },
  website: { price: 300,  from: true,  buy: null, interest: 'Mobilized Website' },
  kit:     { price: null, from: false, buy: null, interest: 'Connect the Dots' }
};
/* live demo for each product, per style (same-folder pages) */
const DEMO_PAGES = {
  "Rivermore": {
    "card": "avery-cole-door.html?view=card",
    "door": "avery-cole-door.html?view=paths",
    "website": "avery-mobile-site.html",
    "kit": "avery-cole-door.html"
  },
  "Atelier House": {
    "card": "atelier-door.html?view=card",
    "door": "atelier-door.html?view=paths",
    "website": "atelier-house-mobile-site.html",
    "kit": "atelier-door.html"
  },
  "Northline Roofing": {
    "card": "northline-door.html?view=card",
    "door": "northline-door.html?view=paths",
    "website": "northline-mobile-site.html",
    "kit": "northline-door.html"
  },
  "Marsh Brothers": {
    "card": "hvac-door.html?view=card",
    "door": "hvac-door.html?view=paths",
    "website": "hvac-index.html",
    "kit": "hvac-door.html"
  },
  "Lumina": {
    "card": "lumina-door.html?view=card",
    "door": "lumina-door.html?view=paths",
    "website": "lumina-mobile-site.html",
    "kit": "lumina-door.html"
  },
  "Frederick Legacy Law": {
    "card": "door-frederick-legacy-law.html?view=card",
    "door": "door-frederick-legacy-law.html?view=paths",
    "website": "frederick-legacy-law-mobile.html",
    "kit": "door-frederick-legacy-law.html"
  },
  "Hallow & Grace": {
    "card": "hallow-grace-door.html?view=card",
    "door": "hallow-grace-door.html?view=paths",
    "website": "hallow-grace-index.html",
    "kit": "hallow-grace-door.html"
  }
};
/* ---------- Free + $2 starters ----------
   status 'soon'  = waitlist only (email signup, nothing sold).
   status 'live'  = About Me: email gate, then show `download`.
                    Request Form: Buy button goes to `buy` (must be buy.stripe.com).
   Flip these only once the product actually exists. */
const STARTERS = {
  aboutme: { status: 'soon', download: '', name: 'About Me Page', kicker: 'Free',
    soon: 'Launching soon. Leave your email and it is yours the day it drops.',
    live: 'Enter your email and the download opens right away.' },
  request: { status: 'soon', buy: '', name: 'Request Form', kicker: '$2',
    soon: 'Five styles for makers and service pros. Get a heads-up when they drop.' }
};
const FORM_ENDPOINT = 'https://formspree.io/f/mjyvrdnj';

'use strict';
/* shop order: strongest demos first */
const STYLE_ORDER = ["Rivermore", "Northline Roofing", "Marsh Brothers", "Atelier House", "Lumina", "Frederick Legacy Law", "Hallow & Grace"];
const styles = STYLE_ORDER.filter(s => BUY_LINKS[s]).concat(Object.keys(BUY_LINKS).filter(s => !STYLE_ORDER.includes(s)));
const PRODUCTS = [
  { key: 'card', num: '01 / Tap card', name: 'Digital Business Card', line: 'Call, text, email, save. One tap.' },
  { key: 'door', num: '02 / Front door', name: 'Digital Door', line: 'Every scan lands somewhere useful.' },
  { key: 'website', num: '03 / Full site', name: 'Mobilized Website', line: "Built for the screen they're holding." }
];
const money = n => '$' + n;
const savings = PRICES.card + PRICES.door + PRICES.website - PRICES.kit;
const okBuy = u => { try { const x = new URL(u); return x.origin === 'https://buy.stripe.com' && x.pathname.length > 1; } catch { return false; } };
const $ = id => document.getElementById(id);
const rail = $('rail');
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = styles[0];
let mode = 'self';   // 'self' = Make It Yours, 'dfy' = Done For You
const label = style => LOOKS[style].tag;
let active = 1;
let timer;

function setPrice(el, text, small) {
  el.textContent = text;
  if (small) {
    const s = document.createElement('small');
    s.textContent = small;
    el.append(s);
  }
}
/* A CTA is always a real <a href> so referral.js can tag Stripe links.
   Stripe links must pass okBuy; inquiry links stay on this site. */
function setCta(a, { href, text, aria }) {
  a.textContent = text;
  if (href) {
    a.href = href;
    a.removeAttribute('aria-disabled');
    a.setAttribute('aria-label', aria);
  } else {
    a.removeAttribute('href');
    a.setAttribute('aria-disabled', 'true');
    a.setAttribute('aria-label', aria + ': not available yet');
  }
}
function offer(key, m = mode) {
  const name = key === 'kit' ? 'Connect the Dots Kit' : PRODUCTS.find(p => p.key === key).name;
  const style = label(current);
  if (m === 'self') {
    const url = BUY_LINKS[current][key];
    return { price: money(PRICES[key]), small: 'ONCE', sub: money(PRICES[key]) + ' · Instant download',
      note: 'The finished template as a download. You add your details.',
      cta: { href: okBuy(url) ? url : null, text: key === 'kit' ? 'Buy the kit' : 'Buy', aria: 'Buy ' + name + ', ' + style + ' style' } };
  }
  const d = DFY[key];
  const priceText = d.price == null ? 'Quote' : (d.from ? 'From ' : '') + money(d.price);
  const sub = (d.price == null ? 'Quote' : priceText) + ' · We personalize it';
  const note = d.buy && okBuy(d.buy)
    ? 'We personalize this template for you. After you pay, a short form for this product collects your details.'
    : 'We personalize this template for you. Price confirmed in your quote.';
  const quote = 'project-inquiry.html?interest=' + encodeURIComponent(d.interest) + '&style=' + encodeURIComponent(style);
  return { price: priceText, small: d.price != null && !d.from ? 'ONCE' : '', sub, note,
    cta: d.buy && okBuy(d.buy)
      ? { href: d.buy, text: 'Buy Done For You', aria: 'Buy Done For You ' + name + ', ' + style + ' style' }
      : { href: quote, text: 'Get a quote', aria: 'Get a quote for Done For You ' + name + ', ' + style + ' style' } };
}
/* remember the choice so the post-payment intake can pre-fill it (a hint, never proof of purchase) */
function rememberSelection(key) {
  try { sessionStorage.setItem('tdsSel', JSON.stringify({ style: label(current), product: key, mode })); } catch {}
}

/* ---------- style chips ---------- */
for (const style of styles) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.style.setProperty('--c', LOOKS[style].tone);
  b.setAttribute('aria-pressed', 'false');
  const dot = document.createElement('i');
  b.append(dot, document.createTextNode(LOOKS[style].tag));
  b.addEventListener('click', () => pick(style, true));
  rail.append(b);
}
$('save').textContent = 'Save ' + money(savings);

/* ---------- phone carousel ---------- */
const phones = [...document.querySelectorAll('#stage .phone')];
const dots = [...document.querySelectorAll('#trioDots button')];
function show(i) {
  active = (i + 3) % 3;
  phones.forEach((p, n) => {
    const pos = n === active ? 'center' : n === (active + 2) % 3 ? 'left' : 'right';
    p.dataset.pos = pos;
    p.setAttribute('aria-label', PRODUCTS[n].name + (pos === 'center' ? ': tap to try the live demo' : ': show this template'));
  });
  dots.forEach((d, n) => {
    d.setAttribute('aria-selected', String(n === active));
    d.tabIndex = n === active ? 0 : -1;
  });
  const p = PRODUCTS[active];
  $('pickNum').textContent = p.num;
  $('pickName').textContent = p.name;
  $('pickLine').textContent = p.line;
  const o = offer(p.key);
  setPrice($('pickPrice'), o.price, o.small);
  $('pickNote').textContent = o.note;
  setCta($('pickBuy'), o.cta);
  renderMode();
  rememberSelection(p.key);
}
/* ---------- purchase option (Make It Yours / Done For You) ---------- */
const modeGroups = [...document.querySelectorAll('[data-mode-group]')];
function renderMode() {
  const keys = { pick: PRODUCTS[active].key, kit: 'kit' };
  modeGroups.forEach((g, gi) => {
    const key = gi === 0 ? keys.pick : keys.kit;
    ['self', 'dfy'].forEach(m => {
      const btn = g.querySelector('[data-mode="' + m + '"]');
      const on = m === mode;
      btn.setAttribute('aria-checked', String(on));
      btn.tabIndex = on ? 0 : -1;
      btn.querySelector('small').textContent = offer(key, m).sub;
    });
  });
  const k = offer('kit');
  setPrice($('kitPrice'), k.price, k.small);
  $('kitNote').textContent = k.note;
  setCta($('kitBuy'), k.cta);
}
function setMode(m, focusGroup) {
  mode = m;
  show(active);
  if (focusGroup) focusGroup.querySelector('[data-mode="' + m + '"]').focus();
}
modeGroups.forEach(g => {
  g.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
    btn.addEventListener('keydown', e => {
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault();
        setMode(mode === 'self' ? 'dfy' : 'self', g);
      }
    });
  });
});
$('trioPrev').addEventListener('click', () => show(active - 1));
$('trioNext').addEventListener('click', () => show(active + 1));
dots.forEach((d, n) => {
  d.addEventListener('click', () => show(n));
  d.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(active + (e.key === 'ArrowRight' ? 1 : -1));
      dots[active].focus();
    }
  });
});
let startX = null;
let swiped = false;
const stage = $('stage');
stage.addEventListener('pointerdown', e => { startX = e.clientX; swiped = false; });
stage.addEventListener('pointerup', e => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 40) { swiped = true; show(active + (dx < 0 ? 1 : -1)); }
});
stage.addEventListener('pointercancel', () => { startX = null; });
phones.forEach((p, n) => p.addEventListener('click', () => {
  if (swiped) { swiped = false; return; }
  if (n === active) openDemo(PRODUCTS[n].key);
  else show(n);
}));
$('pickTry').addEventListener('click', () => openDemo(PRODUCTS[active].key));
$('kitTry').addEventListener('click', () => openDemo('kit'));

/* ---------- style switch ---------- */
function pick(style, animate) {
  current = style;
  const look = LOOKS[style];
  root.style.setProperty('--tone', look.tone);
  rail.querySelectorAll('.chip').forEach((c, i) => c.setAttribute('aria-pressed', String(styles[i] === style)));
  const apply = () => {
    document.querySelectorAll('img[data-shot]').forEach(img => {
      img.src = 'shop/' + look.img + '-' + img.dataset.shot + '.webp';
      img.alt = '';
    });
    document.body.classList.remove('swap');
  };
  clearTimeout(timer);
  if (animate && !reduced) { document.body.classList.add('swap'); timer = setTimeout(apply, 220); } else apply();
  const peek = $('peek');
  peek.href = PREVIEW_LINKS[style];
  peek.setAttribute('aria-label', 'See the ' + label(style) + ' style live');
  show(active);
}
pick(current, false);

/* ---------- live demo viewer ---------- */
const viewer = $('viewer');
const frame = $('viewerFrame');
const note = $('viewerNote');
const NOTES = { card: 'Digital Business Card', door: 'Digital Door · tap Enter', website: 'Mobilized Website', kit: 'Connect the Dots · tap Enter, then scroll' };
function fitFrame() {
  const box = frame.parentElement.getBoundingClientRect();
  const s = box.width / 390;
  frame.style.height = (box.height / s) + 'px';
  frame.style.transform = 'scale(' + s + ')';
}
function openDemo(key) {
  frame.src = DEMO_PAGES[current][key];
  note.textContent = label(current) + ' · ' + NOTES[key];
  viewer.showModal();
  document.body.style.overflow = 'hidden';
  fitFrame();
}
$('viewerClose').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { frame.src = 'about:blank'; document.body.style.overflow = ''; });
window.addEventListener('resize', () => { if (viewer.open) fitFrame(); });

/* ---------- Signature Collection ---------- */
document.querySelectorAll('[data-finish]').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.item');
    const img = item.querySelector('.drop-photo');
    img.src = img.dataset[button.dataset.finish];
    img.alt = button.getAttribute('aria-label') + ' ' + item.querySelector('h3').textContent;
    item.querySelectorAll('[data-finish]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  });
});
const shelf = $('shelf');
const items = [...shelf.querySelectorAll('.item')];
const shelfDots = [...document.querySelectorAll('#shelfDots i')];
const shelfIndex = () => Math.round(shelf.scrollLeft / Math.max(1, items[0].offsetWidth + 28));
function markShelf() {
  const i = shelfIndex();
  shelfDots.forEach((d, n) => d.classList.toggle('on', n === i));
  document.querySelector('[data-shelf="-1"]').disabled = i <= 0;
  document.querySelector('[data-shelf="1"]').disabled = i >= items.length - 1;
}
document.querySelectorAll('[data-shelf]').forEach(b => b.addEventListener('click', () => {
  const i = Math.min(items.length - 1, Math.max(0, shelfIndex() + Number(b.dataset.shelf)));
  shelf.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
}));
shelf.addEventListener('scroll', () => requestAnimationFrame(markShelf), { passive: true });
shelf.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    document.querySelector('[data-shelf="' + (e.key === 'ArrowRight' ? 1 : -1) + '"]').click();
  }
});
markShelf();

/* ---------- forms (Formspree, same endpoint as the inquiry form) ---------- */
async function send(form, payload, done, fallbackSubject) {
  const btn = form.querySelector('button[type=submit]');
  const msg = form.querySelector('.form-msg');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  msg.textContent = '';
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error('send failed');
    done(msg);
    form.reset();
  } catch {
    msg.textContent = "That didn't send. ";
    const a = document.createElement('a');
    a.href = 'mailto:handled@thedigitalside.org?subject=' + encodeURIComponent(fallbackSubject) + '&body=' + encodeURIComponent(Object.entries(payload).filter(([k]) => !k.startsWith('_')).map(([k, v]) => k + ': ' + v).join('\n'));
    a.textContent = 'Email it instead →';
    msg.append(a);
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* starters */
const listDialog = $('listDialog');
const listForm = $('listForm');
let listFor = 'aboutme';
document.querySelectorAll('[data-starter]').forEach(card => {
  const s = STARTERS[card.dataset.starter];
  card.querySelector('[data-status]').textContent = s.status === 'live' ? '' : 'Launching soon';
});
const reqBuy = document.querySelector('[data-starter-buy]');
if (STARTERS.request.status === 'live' && okBuy(STARTERS.request.buy)) {
  reqBuy.href = STARTERS.request.buy;
  reqBuy.textContent = 'Buy for $2';
} else {
  reqBuy.setAttribute('role', 'button');
  reqBuy.tabIndex = 0;
  const open = e => { e.preventDefault(); openList('request'); };
  reqBuy.addEventListener('click', open);
  reqBuy.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(e); });
}
document.querySelector('[data-open-list="aboutme"]').addEventListener('click', () => openList('aboutme'));
function openList(key) {
  listFor = key;
  const s = STARTERS[key];
  const live = key === 'aboutme' && s.status === 'live' && s.download;
  $('listKicker').textContent = s.kicker;
  $('listTitle').textContent = s.name;
  $('listLine').textContent = live ? s.live : s.soon;
  listForm.querySelector('button[type=submit]').textContent = live ? 'Get my download' : 'Notify me';
  listForm.querySelector('.form-msg').textContent = '';
  listDialog.showModal();
}
listDialog.querySelector('[data-close-list]').addEventListener('click', () => listDialog.close());
listDialog.addEventListener('click', e => { if (e.target === listDialog) listDialog.close(); });
listForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = $('lEmail').value.trim();
  const msg = listForm.querySelector('.form-msg');
  if (!validEmail(email)) { msg.textContent = 'Add a valid email first.'; $('lEmail').focus(); return; }
  const s = STARTERS[listFor];
  const live = listFor === 'aboutme' && s.status === 'live' && s.download;
  send(listForm, {
    form: live ? 'Free download: ' + s.name : 'Waitlist: ' + s.name,
    email,
    marketing_consent: $('lConsent').checked ? 'yes' : 'no',
    source: location.pathname,
    _subject: (live ? 'Free download — ' : 'Waitlist — ') + s.name,
    _replyto: email
  }, m => {
    if (live) {
      m.textContent = 'Done. ';
      const a = document.createElement('a');
      a.href = s.download;
      a.textContent = 'Download your About Me page →';
      a.setAttribute('download', '');
      m.append(a);
    } else {
      m.textContent = "You're on the list. Watch your inbox.";
    }
  }, 'Waitlist: ' + s.name);
});

/* creators: one application, either or both pathways. No terms are shown until approved. */
$('creatorForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget;
  const msg = f.querySelector('.form-msg');
  const name = $('cName').value.trim();
  const email = $('cEmail').value.trim();
  const handle = $('cHandle').value.trim();
  const pathways = [...f.querySelectorAll('input[name=pathway]:checked')].map(c => c.value);
  if (!pathways.length) { msg.textContent = 'Pick Affiliate Partner, Product Promoter, or both.'; return; }
  if (!name || !validEmail(email) || !handle) { msg.textContent = 'Add your name, a valid email and your handle.'; return; }
  send(f, {
    form: 'Creators application',
    pathways: pathways.join(', '),
    name, email,
    platform: $('cPlatform').value,
    handle,
    audience: $('cNote').value.trim(),
    _subject: 'Creators application from ' + name,
    _replyto: email
  }, m => { m.textContent = 'Application sent. You will hear back by email.'; }, 'Creators application');
});
