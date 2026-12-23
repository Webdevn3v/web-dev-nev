/* Two small jobs for the store pages.
   1. Cards lean a little toward a mouse. Never on touch, never with reduced motion.
   2. Shop taps are counted in Google Analytics where the page already loads it.
      Product names only. Nothing about the visitor is sent from here. */
(() => {
  'use strict';
  const moves = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const LEAN = '.tiles a,.style-card,.start,.book>img';
  let on = null;
  const rest = n => { n.style.removeProperty('--rx'); n.style.removeProperty('--ry'); };
  document.addEventListener('pointermove', e => {
    if (!moves.matches) return;
    const n = e.target.closest ? e.target.closest(LEAN) : null;
    if (on && on !== n) rest(on);
    on = n;
    if (!n) return;
    const b = n.getBoundingClientRect();
    n.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 5 + 'deg');
    n.style.setProperty('--rx', (.5 - (e.clientY - b.top) / b.height) * 5 + 'deg');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { if (on) rest(on); on = null; });

  const count = (name, item) => { if (typeof window.gtag === 'function') window.gtag('event', name, { item_name: item.slice(0, 90) }); };
  const label = n => (n.getAttribute('aria-label') || n.textContent || '').replace(/\s+/g, ' ').trim();
  document.addEventListener('click', e => {
    const n = e.target.closest ? e.target.closest('a,button') : null;
    if (!n) return;
    const href = n.getAttribute('href') || '';
    if (/^https:\/\/buy\.stripe\.com\//.test(href)) count('shop_buy_tap', label(n));
    else if (/^(pickTry|kitTry|peek|detail-try|detail-shot)$/.test(n.id) || /^Try /.test(label(n))) count('shop_try_tap', n.id === 'pickTry' ? label(document.getElementById('pickName')) : label(n));
    else if (n.matches('.start,.library-entry')) count('shop_open_collection', n.dataset.name || 'Template Library');
    else if (/^guides\//.test(href)) count('guide_open', href.slice(7));
  }, true);
})();
