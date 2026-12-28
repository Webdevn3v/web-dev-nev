/* The Digital Side menu. Change the lists here and every store page updates. */
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src).href;
  const PIECES = [
    ['Bracelet', '$65', 'tap-bracelet.html', 'tap/br.webp'],
    ['Bag Charm', '$35', 'tap-bag-charm.html', 'tap/ch.webp'],
    ['Keychain', '$45', 'tap-keychain.html', 'tap/key-g.webp'],
    ['Duo', '$85', 'tap-bracelet-keychain-set.html', 'tap/duo-g.webp']
  ];
  /* title, color, photo, photo style, then a list of pages (opens) or one page (goes straight there) */
  const GROUPS = [
    ['tap pieces', 'cream', 'tap/br.webp', 'cut', 'pieces'],
    ['templates', 'night', 'shop/beauty-card.webp', 'phone', [
      ['Digital Business Cards', 'library.html#digital-business-card', '$29'],
      ['Digital Doors', 'library.html#digital-door', '$79'],
      ['Mobilized Websites', 'library.html#mobilized-website', '$149'],
      ['Connect the Dots Kit', 'library.html#connect-the-dots', '$199'],
      ['Find your style', 'find-your-style.html']
    ]],
    ['start small', 'custard', 'starters/about-me-classic.webp', 'phone', [
      ['About Me pages', 'about-me.html', 'Free'],
      ['Request Forms', 'request-forms.html', '$2'],
      ['Founder’s Library', 'founders-library.html', 'From $9']
    ]],
    ['done for you', 'flan', 'shop/rivermore-card.webp', 'phone', 'card-setup.html'],
    ['work together', 'cream', 'tap/ch.webp', 'cut', 'index.html#creators'],
    ['need a hand?', 'night', 'tap/key-g.webp', 'cut', [
      ['Help and guides', 'help.html'],
      ['Contact', 'project-inquiry.html'],
      ['Refunds and shipping', 'refunds-and-shipping.html']
    ]]
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (text, href, price) =>
    '<a href="' + base + href + '"' + (price ? ' data-price="' + price + '"' : '') + (href === here ? ' aria-current="page"' : '') + '>' + text + '</a>';

  const pieces = () =>
    '<ul class="tdsm-pieces">' + PIECES.map(([name, price, href, img]) =>
      '<li><a href="' + base + href + '"' + (href === here ? ' aria-current="page"' : '') + '><span><img src="' + base + img + '" alt="" loading="lazy"></span>' + name + '<small>' + price + '</small></a></li>').join('') +
    '</ul><p class="tdsm-all">' + link('See all four', 'tap-jewelry.html') + '</p>';
  const card = ([title, tone, img, kind, pages]) => {
    const face = '<em>' + title + '</em><img class="' + kind + '" src="' + base + img + '" alt="">';
    if (typeof pages === 'string' && pages !== 'pieces')
      return '<a class="tdsm-card tdsm-face ' + tone + '" href="' + base + pages + '">' + face + '<i aria-hidden="true">→</i></a>';
    return '<details class="tdsm-card ' + tone + '" name="tds-menu"><summary class="tdsm-face">' + face + '<i class="plus" aria-hidden="true"></i></summary><div class="tdsm-inside">' +
      (pages === 'pieces' ? pieces() : '<ul>' + pages.map(l => '<li>' + link(...l) + '</li>').join('') + '</ul>') + '</div></details>';
  };

  const menu = document.createElement('dialog');
  menu.className = 'tdsm';
  menu.id = 'tds-menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML =
    '<button type="button" class="tdsm-close" aria-label="Close menu">×</button>' +
    '<div class="tdsm-in">' +
    '<p class="tdsm-title" aria-hidden="true"><b>MENU</b><em>find your thing</em></p>' +
    '<nav class="tdsm-cards" aria-label="All pages">' + GROUPS.map(card).join('') + '</nav></div>';
  /* one open at a time, on every browser */
  const folds = [...menu.querySelectorAll('details')];
  folds.forEach(d => d.addEventListener('toggle', () => { if (d.open) folds.forEach(o => { if (o !== d) o.open = false; }); }));

  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'tdsm-open';
  open.setAttribute('aria-label', 'Open menu');
  open.setAttribute('aria-haspopup', 'dialog');
  open.innerHTML = '<span><i></i><i></i><i></i></span>';

  const root = document.documentElement;
  open.addEventListener('click', () => {
    folds.forEach(d => { d.open = false; });
    menu.showModal();
    menu.scrollTop = 0;
    root.style.overflow = 'hidden';
  });
  menu.querySelector('.tdsm-close').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => { root.style.overflow = ''; });
  /* a link to a spot on the page you are already on: close, then go there */
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.close(); });

  /* tuck the button away while reading down, bring it back on the way up */
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - last) < 8) return;
    open.classList.toggle('away', y > last && y > 160);
    last = y;
  }, { passive: true });
  open.addEventListener('focus', () => open.classList.remove('away'));

  document.body.prepend(open);
  /* sealed off, so no page's own styles can change how the menu looks */
  const host = document.createElement('div');
  host.style.cssText = 'all:initial';
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = base + 'menu.css?v=1';
  host.attachShadow({ mode: 'open' }).append(sheet, menu);
  document.body.append(host);

  /* open a folded section when a link points inside it */
  const reveal = () => {
    const id = location.hash.slice(1);
    const spot = /^[\w-]+$/.test(id) && document.getElementById(id);
    const fold = spot && spot.closest('details');
    if (fold && !fold.open) { fold.open = true; spot.scrollIntoView(); }
  };
  addEventListener('hashchange', reveal);
  reveal();
})();
