/* Layers drift at different speeds as you scroll. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layers = [...document.querySelectorAll('.dream [data-speed]')];
  let queued = false;
  function move() {
    queued = false;
    const middle = innerHeight / 2;
    for (const el of layers) {
      const box = el.closest('.dscene').getBoundingClientRect();
      const from = Math.max(-420, Math.min(420, box.top + Math.min(box.height, innerHeight) / 2 - middle));
      el.style.setProperty('--y', (from * -el.dataset.speed).toFixed(1) + 'px');
    }
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  move();
})();
