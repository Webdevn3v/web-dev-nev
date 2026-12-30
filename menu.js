/* The Digital Side menu. Change the lists here and every store page updates. */
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src).href;
  const PIECES = [
    ['Bracelet', '$65', 'tap-bracelet.html', 'tap/bracelet-black.webp'],
    ['Bag Charm', '$35', 'tap-bag-charm.html', 'tap/ch.webp'],
    ['Keychain', '$45', 'tap-keychain.html', 'tap/key-g.webp'],
    ['Duo', '$85', 'tap-bracelet-keychain-set.html', 'tap/duo-black.webp']
  ];
  /* every page: name, link, color, then photo and photo style if it has one */
  const PAGES = [
    ['Brand Voice Quiz', 'brand-voice-quiz.html', 'cream', 'shop/frederick-card.webp', 'phone'],
    ['Free About Me', 'about-me.html', 'cream', 'starters/about-me-classic.webp', 'phone'],
    ['$2 Templates', 'request-forms.html', 'cream', 'starters/request-form-soft-studio.webp', 'phone'],
    ['Business Cards', 'library.html#digital-business-card', 'cream', 'shop/rivermore-card.webp', 'phone'],
    ['Digital Door', 'library.html#digital-door', 'cream', 'shop/rivermore-door.webp', 'phone'],
    ['Mobilized Websites', 'library.html#mobilized-website', 'cream', 'shop/northline-website.webp', 'phone'],
    ['Connect the Dots', 'library.html#connect-the-dots', 'cream', 'shop/beauty-website.webp', 'phone'],
    ['Founder’s Library', 'founders-library.html', 'cream', 'starters/fl-001.webp?v=2', 'phone'],
    ['Lookbook|Worn, clipped, tapped', 'lookbook.html', 'night'],
    ['Collab With Us|TDS x Creator Collective', 'collab.html', 'night'],
    ['Philosophy + Technology', 'brand-philosophy.html', 'custard'],
    ['Questions + Help', 'help.html', 'custard']
  ];
  const SMALL = [
    ['Card made for you', 'card-setup.html'],
    ['Contact', 'project-inquiry.html'],
    ['Refunds and shipping', 'refunds-and-shipping.html']
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (text, href, price) =>
    '<a href="' + base + href + '"' + (price ? ' data-price="' + price + '"' : '') + (href === here ? ' aria-current="page"' : '') + '>' + text + '</a>';

  const pieces = () =>
    '<ul class="tdsm-pieces">' + PIECES.map(([name, price, href, img]) =>
      '<li><a href="' + base + href + '"' + (href === here ? ' aria-current="page"' : '') + '><span><img src="' + base + img + '" alt="" loading="lazy"></span>' + name + '<small>' + price + '</small></a></li>').join('') +
    '</ul><p class="tdsm-all">' + link('See all four', 'tap-jewelry.html') + '</p>';
  const name = title => { const [script, small] = title.split('|'); return '<em>' + script + (small ? '<small>' + small + '</small>' : '') + '</em>'; };
  const face = (title, img, kind) => name(title) + (img ? '<img class="' + kind + '" src="' + base + img + '" alt="">' : '');
  const tile = ([title, href, tone, img, kind]) =>
    '<a class="tdsm-tile ' + tone + '" href="' + base + href + '"' + (href === here ? ' aria-current="page"' : '') + '>' + face(title, img, kind) + '</a>';

  const menu = document.createElement('dialog');
  menu.className = 'tdsm';
  menu.id = 'tds-menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML =
    '<button type="button" class="tdsm-close" aria-label="Close menu">×</button>' +
    '<div class="tdsm-in">' +
    '<p class="tdsm-title" aria-hidden="true"><b>MENU</b><em>find your thing</em></p>' +
    '<nav aria-label="All pages">' +
    '<details class="tdsm-card cream"><summary class="tdsm-face">' + face('Tap Pieces', 'tap/bracelet-black.webp', 'cut') + '<i class="plus" aria-hidden="true"></i></summary><div class="tdsm-inside">' + pieces() + '</div></details>' +
    '<div class="tdsm-tiles">' + PAGES.map(tile).join('') + '</div>' +
    '<p class="tdsm-small">' + SMALL.map(l => link(...l)).join('') + '</p></nav></div>';
  const folds = [...menu.querySelectorAll('details')];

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
  sheet.href = base + 'menu.css?v=5';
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
