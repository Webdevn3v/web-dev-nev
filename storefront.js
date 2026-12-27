/* Products, prices, demos and checkout links live in catalog.js. */
const CATALOG = window.TDS_CATALOG;
const FEATURED = CATALOG.styles.filter(s => s.featured);
const PRICES = CATALOG.prices;
const BUY_LINKS = Object.fromEntries(FEATURED.map(s => [s.id, s.buy]));
const DEMO_PAGES = Object.fromEntries(FEATURED.map(s => [s.id, s.demos[0]]));
const LOOKS = Object.fromEntries(FEATURED.map(s => [s.id, {
  img: s.shots,
  tag: s.name,
  industry: CATALOG.industries.find(x => x.id === s.demos[0].industry).name,
  setWording: s.setWording
}]));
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
/* Creator Collective. Leave COMMISSION empty until terms are approved;
   when set (e.g. '20%') the section shows it. */
const COMMISSION = '';
const FORM_ENDPOINT = 'https://formspree.io/f/mjyvrdnj';

'use strict';
/* shop order follows catalog.js */
const styles = FEATURED.map(c => c.id);
const PRODUCTS = CATALOG.products.filter(p => p.key !== 'kit');
const money = n => '$' + n;
const savings = PRICES.card + PRICES.door + PRICES.website - PRICES.kit;
const okBuy = u => { try { const x = new URL(u); return x.origin === 'https://buy.stripe.com' && x.pathname.length > 1; } catch { return false; } };
const $ = id => document.getElementById(id);
const rail = $('rail');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = styles[0];
let active = 1;
let timer;

function setPrice(el, n) {
  el.textContent = money(n);
}
/* some templates still have words written for one industry; see setWording in catalog.js */
function showWording(el, key) {
  const look = LOOKS[current];
  const fixed = key === 'kit' ? look.setWording.length > 0 : look.setWording.includes(key);
  el.textContent = fixed ? 'Some wording is written for ' + look.industry + '.' : '';
}
function setBuy(a, url, label) {
  if (okBuy(url)) {
    a.href = url;
    a.removeAttribute('aria-disabled');
    a.setAttribute('aria-label', 'Buy ' + label + ', ' + LOOKS[current].tag + ' style');
  } else {
    a.removeAttribute('href');
    a.setAttribute('aria-disabled', 'true');
    a.setAttribute('aria-label', label + ', ' + LOOKS[current].tag + ': not available yet');
  }
}

/* ---------- style picker: one button that opens all the styles as pictures ---------- */
const styleBox = $('styleBox');
$('styleOpen').addEventListener('click', () => styleBox.showModal());
$('styleClose').addEventListener('click', () => styleBox.close());
styleBox.addEventListener('click', e => { if (e.target === styleBox) styleBox.close(); });
for (const style of styles) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.setAttribute('aria-pressed', 'false');
  /* shoppers see the style name, never the business name in the preview */
  const shot = document.createElement('img');
  shot.src = 'shop/' + LOOKS[style].img + '-card.webp';
  shot.alt = '';
  shot.width = 420;
  shot.height = 840;
  shot.loading = 'lazy';
  b.append(shot, LOOKS[style].tag);
  b.addEventListener('click', () => { styleBox.close(); pick(style, true); });
  rail.append(b);
}
setPrice($('kitPrice'), PRICES.kit);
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
  $('pickName').textContent = p.name;
  $('pickLine').textContent = p.line;
  setPrice($('pickPrice'), PRICES[p.key]);
  setBuy($('pickBuy'), BUY_LINKS[current][p.key], p.name);
  showWording($('pickWording'), p.key);
  $('pickSetup').hidden = p.key !== 'card';
}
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
$('peek').addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  openDemo('kit');
});

/* ---------- style switch ---------- */
function pick(style, animate) {
  current = style;
  const look = LOOKS[style];
  $('styleNow').textContent = look.tag;
  $('styleOpen').setAttribute('aria-label', 'Style: ' + look.tag + '. Change style');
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
  setBuy($('kitBuy'), BUY_LINKS[style].kit, 'Connect the Dots Kit');
  showWording($('kitWording'), 'kit');
  const peek = $('peek');
  peek.href = DEMO_PAGES[style].kit;
  peek.setAttribute('aria-label', 'Try the Connect the Dots Kit live, ' + LOOKS[style].tag + ' style');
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
  note.textContent = LOOKS[current].tag + ' · ' + LOOKS[current].industry + ' demo · ' + NOTES[key];
  const chosen = key === 'kit' ? 'Connect the Dots Kit' : PRODUCTS.find(p => p.key === key).name;
  $('viewerBuy').textContent = 'Buy ' + money(PRICES[key]);
  setBuy($('viewerBuy'), BUY_LINKS[current][key], chosen);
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
  listForm.querySelector('button[type=submit]').textContent = live ? 'Get your download' : 'Get notified';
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

/* creators */
if (COMMISSION) $('commissionLine').textContent = 'Send people here with your own link and earn ' + COMMISSION + ' on eligible template sales.';
$('creatorForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget;
  const msg = f.querySelector('.form-msg');
  const name = $('cName').value.trim();
  const email = $('cEmail').value.trim();
  const handle = $('cHandle').value.trim();
  if (!name || !validEmail(email) || !handle) { msg.textContent = 'Add your name, a valid email and your handle.'; return; }
  send(f, {
    form: 'Creator Collective application',
    name, email,
    platform: $('cPlatform').value,
    handle,
    audience: $('cNote').value.trim(),
    _subject: 'Creator Collective application from ' + name,
    _replyto: email
  }, m => thankCreator(f, name), 'Creator Collective application');
});

function thankCreator(f, name) {
  const box = document.createElement('div');
  box.className = 'creator-thanks';
  box.tabIndex = -1;
  box.setAttribute('role', 'status');
  box.innerHTML = '<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="26" stroke="#C9A77E" stroke-width="2"/><path d="m17 29 8 8 15-17" stroke="#FFF9F0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><h3></h3><p>Your application is in. Every one gets a personal read, and a reply by email.</p><a href="library.html">Look around while you wait</a>';
  box.querySelector('h3').textContent = 'Thank you, ' + name.split(/\s+/)[0] + '!';
  f.replaceWith(box);
  box.focus();
}

/* ---------- More tabs ---------- */
const tabs = [...document.querySelectorAll('#moreTabs [role=tab]')];
function selectTab(t, focus) {
  tabs.forEach(x => {
    const on = x === t;
    x.setAttribute('aria-selected', String(on));
    x.tabIndex = on ? 0 : -1;
    $(x.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) t.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
  });
});
selectTab(tabs[0]);

/* ---------- open a collapsed section when a link points inside it ---------- */
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  const box = target && target.closest('.store-disclosure');
  if (!box) return;
  box.open = true;
  requestAnimationFrame(() => box.scrollIntoView({ block: 'start', behavior: 'instant' }));
}
window.addEventListener('hashchange', openFromHash);
window.addEventListener('load', openFromHash);
document.querySelectorAll('.jump a[href^="#"]').forEach(a => a.addEventListener('click', () => setTimeout(openFromHash)));
