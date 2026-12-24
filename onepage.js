/* One page for every screen, and the tap-to-website journey. */
(() => {
  'use strict';
  /* fold sections on a phone, lay them open on a computer */
  const wide = matchMedia('(min-width:860px)');
  const boxes = document.querySelectorAll('.store-disclosure');
  const lay = () => boxes.forEach(b => { b.classList.toggle('laid', wide.matches); b.open = wide.matches; });
  wide.addEventListener('change', lay);
  lay();

  const scene = document.getElementById('kit');
  const flip = scene.querySelector('.flip');
  const buttons = [...scene.querySelectorAll('[data-go]')];
  const order = buttons.map(b => b.dataset.go);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let turn = 0, timer = 0, chosen = false, seen = false;
  function go(step) {
    scene.dataset.step = step;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.go === step)));
    if (!still) { turn += 360; flip.style.setProperty('--spin', turn + (order.indexOf(step) % 2 ? 16 : -16) + 'deg'); }
  }
  const next = () => go(order[(order.indexOf(scene.dataset.step) + 1) % order.length]);
  function play() {
    clearInterval(timer);
    if (seen && !chosen && !still) timer = setInterval(next, 2800);
  }
  /* once someone picks a step, it stays put */
  buttons.forEach(b => b.addEventListener('click', () => { chosen = true; play(); go(b.dataset.go); }));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; play(); }, { threshold: .35 }).observe(scene);
})();
