/* Template Library: product, then style, then optional industry demos.
   Addresses:  library.html
               library.html#digital-door
               library.html#digital-door/golden-hour
               library.html#digital-door/golden-hour/real-estate
   Everything shown here comes from catalog.js. */
(() => {
  'use strict';
  const { prices, products, industries, styles } = window.TDS_CATALOG;
  const $ = id => document.getElementById(id);
  const TITLE = document.title;
  const PARTS = ['card', 'door', 'website'];
  const FILTER_AT = 12;
  const NEW_DAYS = 14;

  const make = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const picture = (src, eager) => make('img', { src, alt: '', loading: eager ? 'eager' : 'lazy', decoding: 'async' });
  const industryName = id => industries.find(i => i.id === id).name;
  const okBuy = url => /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(url || '');
  const save = prices.card + prices.door + prices.website - prices.kit;
  const isNew = style => {
    if (!style.added) return false;
    const age = (Date.now() - Date.parse(style.added)) / 864e5;
    return age >= 0 && age < NEW_DAYS;
  };

  /* one screenshot, or all three fanned out for the kit */
  function fillShot(node, style, product, demo, eager) {
    const base = 'shop/' + ((demo && demo.shots) || style.shots) + '-';
    const kit = product.key === 'kit';
    node.classList.add('st');
    node.classList.toggle('fan', kit);
    node.dataset.tint = style.id;
    node.style.removeProperty('--turn');
    const parts = (kit ? PARTS : [product.key]).map(k => window.TDS3D.phone(base + k + '.webp', eager));
    /* the people behind two styles whose card has no portrait of its own */
    const people = product.key === 'card' && ({ candlelight: 'shop/hallow-portrait.webp', 'copper-line': 'shop/marsh-portrait.webp' })[style.id];
    if (people) {
      const back = picture(people, eager);
      back.className = 'behind';
      parts.unshift(back);
    }
    node.replaceChildren(...parts);
    return node;
  }
  function setBuy(node, style, product) {
    const url = style.buy[product.key];
    if (okBuy(url)) {
      node.href = url;
      node.removeAttribute('aria-disabled');
    } else {
      node.removeAttribute('href');
      node.setAttribute('aria-disabled', 'true');
    }
    node.setAttribute('aria-label', (okBuy(url) ? 'Buy ' : 'Not available yet: ') + product.name + ' in ' + style.name + ', $' + prices[product.key]);
    return node;
  }

  /* some templates still have words written for one industry; see setWording in catalog.js */
  const wordingNote = (style, product) => (product.key === 'kit' ? style.setWording.length > 0 : style.setWording.includes(product.key))
    ? 'Some wording is written for ' + industryName(style.demos[0].industry) + '.' : '';

  /* ---------- 1. products ---------- */
  $('tiles').append(...products.map(product => {
    const style = styles.find(s => s.id === (product.key === 'website' ? 'golden-hour' : product.tile)) || styles[0];
    const link = make('a', { href: '#' + product.id },
      fillShot(make('span', { className: 'shot' }), style, product, null, true),
      make('b', {}, product.short || product.name),
      make('span', { className: 'price' }, '$' + prices[product.key]));
    if (product.key === 'kit' && save > 0) link.append(make('span', { className: 'save' }, 'Save $' + save));
    return make('li', { className: product.key === 'kit' ? 'is-kit' : '' }, link);
  }));

  /* ---------- 2. styles ---------- */
  let look = 'All';
  if (styles.length > FILTER_AT) {
    const names = ['All', ...new Set(styles.flatMap(s => s.looks))];
    $('looks').append(...names.map(name => {
      const chip = make('button', { type: 'button', className: 'chip' }, name);
      chip.setAttribute('aria-pressed', String(name === look));
      chip.addEventListener('click', () => {
        look = name;
        [...$('looks').children].forEach(x => x.setAttribute('aria-pressed', String(x === chip)));
        filterStyles();
      });
      return chip;
    }));
    $('looks').hidden = false;
  }
  function filterStyles() {
    [...$('styles').children].forEach((node, i) => {
      node.hidden = !(look === 'All' || styles[i].looks.includes(look));
    });
  }
  function showStyles(product) {
    $('style-title').textContent = product.name;
    $('style-price').textContent = '$' + prices[product.key];
    $('style-line').textContent = product.line;
    $('style-setup').hidden = true;
    $('style-ways').hidden = product.key !== 'card';
    document.querySelector('#step-style .sum').hidden = product.key === 'card';
    $('style-slogan').hidden = product.key !== 'card';
    $('styles').replaceChildren(...styles.map((style, i) => {
      const demo = style.demos[0];
      const link = make('a', { className: 'style-link', href: '#' + product.id + '/' + style.id },
        fillShot(make('span', { className: 'shot' }), style, product, null, i < 4),
        make('b', {}, style.name));
      const tryIt = make('button', { type: 'button', className: 'buy ghost' }, 'Try');
      tryIt.setAttribute('aria-label', 'Try ' + product.name + ' in ' + style.name + ' live');
      tryIt.addEventListener('click', () => openDemo(style, product, demo));
      const card = make('li', { className: 'style-card' }, link,
        make('div', { className: 'actions' }, tryIt, setBuy(make('a', { className: 'buy' }, 'Buy'), style, product)));
      card.dataset.tint = style.id;
      if (isNew(style)) card.append(make('span', { className: 'save' }, 'New'));
      return card;
    }));
    filterStyles();
  }

  /* what is in the zip: matches build.py in the templates repository */
  const INCLUDED = {
    card: ['Your digital business card page', 'Call, text, email and save-contact buttons'],
    door: ['Your Digital Door page, from entrance to next step', 'Buttons that take each visitor to their next step'],
    website: ['Your one-page mobile website', 'Sections for services, about and contact'],
    kit: ['All three pages: card, Digital Door and website', 'Already linked to each other']
  };
  const ALWAYS = ['One settings file for your words, colors, photos and links', 'A START-HERE guide for editing it and putting it online yourself', 'Easiest to set up on a computer', 'For one published website'];

  /* ---------- 3. one style, optional industry demos ---------- */
  let current = null;
  function showDetail(product, style, demo) {
    current = { product, style, demo };
    $('detail-back').href = '#' + product.id;
    $('detail-back-name').textContent = product.name;
    $('detail-title').textContent = style.name;
    $('detail-line').textContent = style.line;
    $('detail-product').textContent = product.name;
    $('detail-price').textContent = '$' + prices[product.key];
    fillShot($('detail-shot'), style, product, demo, true);
    $('detail-shot').setAttribute('aria-label', 'Try ' + product.name + ' in ' + style.name + ' live');
    setBuy($('detail-buy'), style, product);
    $('detail-setup').hidden = product.key !== 'card';
    $('detail-wording').textContent = demo === style.demos[0] ? wordingNote(style, product)
      : demo.included ? 'This version is in your download, ready for your words and photos.'
      : 'Your download starts with ' + industryName(style.demos[0].industry).toLowerCase() + ' words and photos. Swap in your own.';
    $('detail-wording').hidden = !$('detail-wording').textContent;
    $('detail-included').replaceChildren(...[...INCLUDED[product.key], ...ALWAYS].map(line => make('li', {}, line)));
    $('industries').replaceChildren(...style.demos.map(d => {
      const chip = make('button', { type: 'button', className: 'chip' }, industryName(d.industry));
      chip.setAttribute('aria-pressed', String(d === demo));
      chip.addEventListener('click', () => {
        history.replaceState(null, '', '#' + [product.id, style.id, d.industry].join('/'));
        showDetail(product, style, d);
        openDemo(style, product, d);
      });
      return chip;
    }));
    $('same').replaceChildren(...products.filter(p => p !== product).map(p => {
      const link = make('a', { href: '#' + p.id + '/' + style.id },
        fillShot(make('span'), style, p, null, false),
        make('b', {}, p.short || p.name, make('span', {}, '$' + prices[p.key])));
      link.dataset.tint = style.id;
      return make('li', {}, link);
    }));
  }
  $('detail-try').addEventListener('click', () => openDemo(current.style, current.product, current.demo));
  $('detail-shot').addEventListener('click', () => openDemo(current.style, current.product, current.demo));

  /* ---------- page address ---------- */
  const tops = {};
  let place = null;
  function render() {
    let address = '';
    try { address = decodeURIComponent(location.hash.slice(1)); } catch { /* broken address: show the products */ }
    const [productId, styleId, industryId] = address.split('/');
    const product = products.find(p => p.id === productId);
    const style = product && styles.find(s => s.id === styleId);
    const step = style ? 'detail' : product ? 'style' : 'product';
    if (style) showDetail(product, style, style.demos.find(d => d.industry === industryId) || style.demos[0]);
    else if (product) showStyles(product);
    if (style) document.body.dataset.tint = style.id; else delete document.body.dataset.tint;
    $('step-product').hidden = step !== 'product';
    $('step-style').hidden = step !== 'style';
    $('step-detail').hidden = step !== 'detail';
    document.title = style ? style.name + ' ' + product.name + ' | The Digital Side'
      : product ? product.name + ' styles | The Digital Side' : TITLE;
    const next = step === 'detail' ? 'detail' : step + (productId || '');
    if (place !== null) {
      scrollTo({ top: step === 'detail' ? 0 : tops[next] || 0, behavior: 'instant' });
      $(step + '-title').focus({ preventScroll: true });
    }
    place = next;
  }
  /* remember how far down each list was, so Back returns there */
  document.addEventListener('click', e => {
    if (e.target.closest('main a[href^="#"]')) tops[place] = scrollY;
  }, true);
  history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', () => { if ($('viewer').open) $('viewer').close(); render(); });
  if (history.state && history.state.demo) history.replaceState(null, '');
  render();

  /* ---------- live demo ---------- */
  const viewer = $('viewer');
  let frame = null;
  function fit() {
    if (!frame) return;
    const box = $('viewerScreen').getBoundingClientRect();
    const scale = box.width / 390;
    frame.style.height = box.height / scale + 'px';
    frame.style.transform = 'scale(' + scale + ')';
  }
  function openDemo(style, product, demo) {
    frame = make('iframe', {
      title: style.name + ' ' + product.name + ', ' + industryName(demo.industry) + ' demo',
      src: demo[product.key]
    });
    $('viewerScreen').replaceChildren(frame);
    $('viewerBuy').textContent = 'Buy $' + prices[product.key];
    setBuy($('viewerBuy'), style, product);
    $('viewerWording').textContent = wordingNote(style, product);
    viewer.showModal();
    /* Back closes the demo and stays on the same list */
    history.pushState({ demo: true }, '');
    $('viewerClose').focus();
    document.body.style.overflow = 'hidden';
    fit();
  }
  $('viewerClose').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    $('viewerScreen').replaceChildren();
    frame = null;
    document.body.style.overflow = '';
    if (history.state && history.state.demo) history.back();
  });
  window.addEventListener('popstate', () => { if (viewer.open && !(history.state && history.state.demo)) viewer.close(); });
  window.addEventListener('resize', fit);
})();
