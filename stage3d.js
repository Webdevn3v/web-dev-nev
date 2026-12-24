/* Builds the lit 3D phones and lets them turn: with a mouse, or as they pass by on a phone.
   Loads before the page scripts, which call TDS3D.phone(). */
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make = (tag, cls) => Object.assign(document.createElement(tag), { className: cls || '' });
  const wrap = img => {
    const p = make('span', 'p3');
    p.append(make('i'), make('i'), make('i'), make('i'), img);
    return p;
  };
  const phone = (src, eager) => {
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    if (!eager) img.loading = 'lazy';
    img.src = src;
    return wrap(img);
  };
  window.TDS3D = { phone, wrap, still };

  /* pictures already in the page: <span class="st" data-tint="…"><img …></span> */
  document.querySelectorAll('.st>img:not(.behind)').forEach(img => {
    const mark = document.createComment('');
    img.replaceWith(mark);
    const p = wrap(img);
    if (img.dataset.flat !== undefined) p.classList.add('flat');
    mark.replaceWith(p);
  });
  if (still) return;

  let due = 0;
  const sweep = () => {
    due = 0;
    const h = innerHeight, w = innerWidth;
    document.querySelectorAll('.st').forEach(s => {
      if (s.matches(':hover') && matchMedia('(hover:hover)').matches) return;
      const b = s.getBoundingClientRect();
      if (b.bottom < -60 || b.top > h + 60 || !b.width) return;
      const side = s.closest('.picks') ? ((b.left + b.width / 2) / w - .5) * 46 : ((b.top + b.height / 2) / h - .5) * 30;
      s.style.setProperty('--turn', Math.max(-30, Math.min(30, side)).toFixed(1) + 'deg');
    });
  };
  const ask = () => { if (!due) due = requestAnimationFrame(sweep); };
  addEventListener('scroll', ask, { passive: true, capture: true });
  addEventListener('resize', ask);
  addEventListener('hashchange', () => setTimeout(ask, 60));
  addEventListener('load', ask);
  ask();
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const s = e.target.closest && e.target.closest('.st');
    if (!s) return;
    const b = s.getBoundingClientRect();
    s.style.setProperty('--turn', (((e.clientX - b.left) / b.width - .5) * 56).toFixed(1) + 'deg');
    s.style.setProperty('--px', ((.5 - (e.clientY - b.top) / b.height) * 20).toFixed(1) + 'deg');
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const s = e.target.closest && e.target.closest('.st');
    if (s && !s.contains(e.relatedTarget)) { s.style.removeProperty('--px'); ask(); }
  });
})();
