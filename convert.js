/* Movement and the books. Nothing here touches prices, links or checkout.
   People who ask their device for less motion get none of it; the books still open. */
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n, a) => Math.max(-a, Math.min(a, n));

  /* one small spring per object, asleep unless it is moving */
  function turner(node, rest = 0) {
    let x = 0, y = rest, tx = 0, ty = rest, raf = 0;
    const tick = () => {
      x += (tx - x) * .12;
      y += (ty - y) * .12;
      node.style.setProperty('--rx', x.toFixed(2) + 'deg');
      node.style.setProperty('--ry', y.toFixed(2) + 'deg');
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .05 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    return {
      to(a, b) { tx = a; ty = b; wake(); },
      from(b) { y = b; tx = 0; ty = rest; wake(); },
      rest() { tx = 0; ty = rest; wake(); }
    };
  }
  function follow(area, node, max, rest) {
    const t = turner(node, rest);
    let start = null;
    area.addEventListener('pointerdown', e => { start = e.clientX; });
    area.addEventListener('pointermove', e => {
      const b = area.getBoundingClientRect();
      if (e.pointerType === 'mouse') t.to((.5 - (e.clientY - b.top) / b.height) * max * .6, ((e.clientX - b.left) / b.width - .5) * 2 * max);
      else if (start !== null) t.to(0, clamp((e.clientX - start) * .16, max));
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => area.addEventListener(n, () => { start = null; t.rest(); }));
    return t;
  }

  if (!still) {
    /* the three phones swing in once, then follow the finger */
    const stage = document.getElementById('stage');
    if (stage) {
      const t = follow(stage, stage, 13, 0);
      t.from(-24);
      const rail = document.getElementById('rail');
      if (rail) rail.addEventListener('click', e => { if (e.target.closest('.chip')) t.from(-18); });
    }
    document.querySelectorAll('.trio3').forEach(n => follow(n, n.firstElementChild, 16, 0).from(-24));

    /* tap pieces: turn with a mouse, or as they slide past on a phone */
    const turn = (img, deg) => {
      img.style.setProperty('--ry', deg.toFixed(1) + 'deg');
      img.style.setProperty('--g', (Math.abs(deg) / 160).toFixed(3));
      img.style.setProperty('--sx', deg.toFixed(1));
    };
    document.querySelectorAll('.item,.card.piece').forEach(box => {
      const img = box.querySelector('img');
      box.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const b = box.getBoundingClientRect();
        turn(img, ((e.clientX - b.left) / b.width - .5) * 52);
        img.style.setProperty('--rx', ((.5 - (e.clientY - b.top) / b.height) * 18).toFixed(1) + 'deg');
      }, { passive: true });
      box.addEventListener('pointerleave', () => { turn(img, 0); img.style.setProperty('--rx', '0deg'); });
    });
    const shelf = document.getElementById('shelf');
    if (shelf) {
      let due = 0;
      shelf.addEventListener('scroll', () => {
        if (due) return;
        due = requestAnimationFrame(() => {
          due = 0;
          const mid = shelf.getBoundingClientRect().left + shelf.clientWidth / 2;
          shelf.querySelectorAll('.item').forEach(i => {
            const b = i.getBoundingClientRect();
            turn(i.querySelector('img'), clamp((b.left + b.width / 2 - mid) / shelf.clientWidth * 60, 40));
          });
        });
      }, { passive: true });
    }
  }

  /* Founder's Library: tap the cover to open it, tap again to turn each sample page */
  document.querySelectorAll('.book').forEach(book => {
    const cover = book.querySelector(':scope > img');
    const samples = [...book.querySelectorAll('.pages img')];
    if (!cover || !samples.length) return;
    const title = book.querySelector('h2').textContent;
    const make = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
    const holder = document.createElement('div');
    const button = make('button', 'book3d');
    const volume = make('span', 'volume');
    const sheets = make('span', 'sheets');
    const lid = make('span', 'cover');
    const hint = make('p', 'book-hint');
    const inside = new Image();
    const leaf = new Image();
    let at = -1;
    leaf.className = 'leaf';
    leaf.alt = inside.alt = '';
    inside.loading = 'lazy';
    inside.src = samples[0].getAttribute('src');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open ' + title);
    hint.textContent = 'Tap the cover to open it';
    cover.before(holder);
    sheets.append(inside);
    hint.setAttribute('aria-live', 'polite');
    lid.append(cover, document.createElement('i'));
    volume.append(sheets, leaf, lid);
    button.append(volume);
    holder.append(button, hint);
    button.addEventListener('click', () => {
      const from = at;
      at = at + 1 < samples.length ? at + 1 : -1;
      const open = at >= 0;
      if (from >= 0 && open) {
        leaf.src = samples[from].getAttribute('src');
        if (!still && leaf.animate) leaf.animate([{ transform: 'rotateY(0)', opacity: 1 }, { transform: 'rotateY(-80deg)', opacity: 1, offset: .75 }, { transform: 'rotateY(-100deg)', opacity: 0 }], { duration: 650, easing: 'ease-in' });
      }
      if (open) inside.src = samples[at].getAttribute('src');
      if (from === -1) samples.forEach(s => { new Image().src = s.getAttribute('src'); });
      const last = at === samples.length - 1;
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', !open ? 'Open ' + title : last ? 'Close ' + title : 'Next page of ' + title);
      hint.textContent = !open ? 'Tap the cover to open it' : (at + 1) + ' of ' + samples.length + '. ' + (last ? 'Tap to close' : 'Tap to turn the page');
      if (at === 0 && typeof window.gtag === 'function') window.gtag('event', 'book_open', { item_name: title });
    });
    if (!still) follow(button, volume, 20, -12);
  });
})();
