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
/* image prefix + the style's own brand colour (used only as a soft glow) */
const LOOKS = {
  "Rivermore":            { img: "rivermore", tone: "#b9905d", tag: "Real estate" },
  "Lumina":               { img: "lumina",    tone: "#2aa596", tag: "Dental" },
  "Atelier House":        { img: "atelier",   tone: "#a56f55", tag: "Interior design" },
  "Northline Roofing":    { img: "northline", tone: "#c9f128", tag: "Roofing" },
  "Frederick Legacy Law": { img: "frederick", tone: "#b58b47", tag: "Law" },
  "Marsh Brothers":       { img: "marsh",     tone: "#c17a4a", tag: "HVAC" },
  "Hallow & Grace":       { img: "hallow",    tone: "#c8a96e", tag: "Funeral home" }
};
const PRICES = { card: 29, door: 79, website: 149, kit: 199 };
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
'use strict';
/* shop order: strongest demos first */
const STYLE_ORDER = ["Rivermore", "Northline Roofing", "Marsh Brothers", "Atelier House", "Lumina", "Frederick Legacy Law", "Hallow & Grace"];
const styles = STYLE_ORDER.filter(s => BUY_LINKS[s]).concat(Object.keys(BUY_LINKS).filter(s => !STYLE_ORDER.includes(s)));
const money = n => '$' + n;
const savings = PRICES.card + PRICES.door + PRICES.website - PRICES.kit;
const okBuy = u => { try { const x = new URL(u); return x.origin === 'https://buy.stripe.com' && x.pathname.length > 1; } catch { return false; } };
const rail = document.getElementById('rail');
const root = document.documentElement;
let current = styles[0];
let timer;

for (const style of styles) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.style.setProperty('--c', LOOKS[style].tone);
  b.setAttribute('aria-pressed', 'false');
  const dot = document.createElement('i');
  const name = document.createTextNode(style);
  const tag = document.createElement('small');
  tag.textContent = LOOKS[style].tag;
  b.append(dot, name, tag);
  b.addEventListener('click', () => pick(style, true));
  rail.append(b);
}

document.querySelectorAll('#demos .drop .price').forEach(el => {
  const key = el.closest('.drop').dataset.product;
  el.textContent = money(PRICES[key]);
  const s = document.createElement('small'); s.textContent = 'ONCE'; el.append(s);
});
document.getElementById('save').textContent = 'Save ' + money(savings);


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
  if (animate) { document.body.classList.add('swap'); timer = setTimeout(apply, 220); } else apply();
  document.querySelectorAll('#demos .drop').forEach(d => {
    const key = d.dataset.product;
    const a = d.querySelector('.buy');
    const url = BUY_LINKS[style][key];
    const label = key === 'kit' ? 'Connect the Dots Kit' : d.querySelector('h2').textContent;
    if (okBuy(url)) { a.href = url; a.removeAttribute('aria-disabled'); a.setAttribute('aria-label', 'Buy ' + label + ', ' + style + ' style'); }
    else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.setAttribute('aria-label', label + ', ' + style + ': not available yet'); }
  });
  const peek = document.getElementById('peek');
  peek.href = PREVIEW_LINKS[style];
  peek.setAttribute('aria-label', 'See the ' + style + ' style live');
}
pick(current, false);
const viewer = document.getElementById('viewer');
const frame = document.getElementById('viewerFrame');
const note = document.getElementById('viewerNote');
const NOTES = { card: 'Digital Business Card', door: 'Digital Door · tap Enter', website: 'Mobilized Website', kit: 'Connect the Dots · tap Enter, then scroll' };
function fitFrame() {
  const box = frame.parentElement.getBoundingClientRect();
  const s = box.width / 390;
  frame.style.height = (box.height / s) + 'px';
  frame.style.transform = 'scale(' + s + ')';
}
document.querySelectorAll('.try').forEach(btn => btn.addEventListener('click', () => {
  const key = btn.dataset.demo;
  frame.src = DEMO_PAGES[current][key];
  note.textContent = current + ' · ' + NOTES[key];
  viewer.showModal();
  document.body.style.overflow = 'hidden';
  fitFrame();
}));
function closeViewer() { viewer.close(); }
document.getElementById('viewerClose').addEventListener('click', closeViewer);
viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
viewer.addEventListener('close', () => { frame.src = 'about:blank'; document.body.style.overflow = ''; });
window.addEventListener('resize', () => { if (viewer.open) fitFrame(); });

/* Signature Collection finish toggle (black/white product photo swap). */
document.querySelectorAll('[data-finish]').forEach(button => {
  button.addEventListener('click', () => {
    const article = button.closest('.drop');
    const img = article.querySelector('.drop-photo');
    img.src = img.dataset[button.dataset.finish];
    img.alt = button.getAttribute('aria-label') + ' ' + article.querySelector('h2').textContent;
    article.querySelectorAll('[data-finish]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  });
});
