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
  const GROUPS = [
    ['templates', 'night', [
      ['Digital Business Cards', 'library.html#digital-business-card', '$29'],
      ['Digital Doors', 'library.html#digital-door', '$79'],
      ['Mobilized Websites', 'library.html#mobilized-website', '$149'],
      ['Connect the Dots Kit', 'library.html#connect-the-dots', '$199'],
      ['Find your style', 'find-your-style.html']
    ]],
    ['start small', 'cream', [
      ['About Me pages', 'about-me.html', 'Free'],
      ['Request Forms', 'request-forms.html', '$2'],
      ['Founder’s Library', 'founders-library.html', 'From $9']
    ]],
    ['done for you', 'flan', [
      ['Your card, made for you', 'card-setup.html', '$100']
    ]],
    ['work together', 'custard', [
      ['Creator Collective', 'index.html#creators']
    ]],
    ['need a hand?', 'cream', [
      ['Help and guides', 'help.html'],
      ['Contact', 'project-inquiry.html'],
      ['Refunds and shipping', 'refunds-and-shipping.html']
    ]]
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const link = (text, href, price) =>
    '<a href="' + base + href + '"' + (price ? ' data-price="' + price + '"' : '') + (href === here ? ' aria-current="page"' : '') + '>' + text + '</a>';

  const menu = document.createElement('dialog');
  menu.className = 'tdsm';
  menu.id = 'tds-menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML =
    '<button type="button" class="tdsm-close" aria-label="Close menu">×</button>' +
    '<div class="tdsm-in">' +
    '<p class="tdsm-title" aria-hidden="true"><b>MENU</b><em>find your thing</em></p>' +
    '<nav aria-label="All pages">' +
    '<div class="tdsm-head"><h2>tap pieces</h2>' + link('See all', 'tap-jewelry.html') + '</div>' +
    '<ul class="tdsm-pieces">' + PIECES.map(([name, price, href, img]) =>
      '<li><a href="' + base + href + '"' + (href === here ? ' aria-current="page"' : '') + '><span><img src="' + base + img + '" alt="" loading="lazy"></span>' + name + '<small>' + price + '</small></a></li>').join('') + '</ul>' +
    '<div class="tdsm-groups">' + GROUPS.map(([title, tone, links]) =>
      '<section class="tdsm-group ' + tone + '"><h2>' + title + '</h2><ul>' + links.map(l => '<li>' + link(...l) + '</li>').join('') + '</ul></section>').join('') +
    '</div></nav></div>';

  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'tdsm-open';
  open.setAttribute('aria-label', 'Open menu');
  open.setAttribute('aria-haspopup', 'dialog');
  open.innerHTML = '<span><i></i><i></i><i></i></span>';

  const root = document.documentElement;
  open.addEventListener('click', () => {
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
  document.body.append(menu);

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
