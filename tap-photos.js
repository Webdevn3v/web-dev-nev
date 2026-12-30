/* Tap piece pages: product color changes the photos, the piece and the page colors. */
(() => {
  'use strict';
  const NAMES = { black: 'Nocturne Black', white: 'Stone White' };
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('.piece-colors [data-finish]')];
  const photos = [...document.querySelectorAll('img[data-black][data-white]')];
  const links = [...document.querySelectorAll('.taplist a[href^="tap-"]')];
  const note = document.getElementById('photos-note');
  const row = document.querySelector('.gal-thumbs');
  const thumbs = row ? [...row.querySelectorAll('button')] : [];
  const zoom = document.querySelector('.gal-zoom');
  let color = 'black';
  let shown = [];
  let at = 0;
  function pick(i) {
    at = (i + shown.length) % shown.length;
    const big = zoom.querySelector('img');
    big.src = shown[at].querySelector('img').dataset[color];
    big.alt = NAMES[color] + ' ' + row.dataset.name + '. ' + shown[at].getAttribute('aria-label');
  }
  if (row && zoom) {
    thumbs.forEach(b => b.addEventListener('click', () => {
      pick(shown.indexOf(b));
      zoom.showModal();
    }));
    zoom.querySelector('.z-prev').addEventListener('click', () => pick(at - 1));
    zoom.querySelector('.z-next').addEventListener('click', () => pick(at + 1));
    zoom.addEventListener('click', e => {
      if (!e.target.closest('.z-prev, .z-next')) zoom.close();
    });
    zoom.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') pick(at - 1);
      if (e.key === 'ArrowRight') pick(at + 1);
    });
    let startX = 0;
    zoom.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    zoom.addEventListener('touchend', e => {
      const moved = e.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 45) pick(at + (moved < 0 ? 1 : -1));
    }, { passive: true });
  }
  function show(next) {
    color = next;
    root.classList.toggle('noir', color === 'white');
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === color)));
    photos.forEach(img => { img.src = img.dataset[color]; });
    links.forEach(a => { a.href = a.getAttribute('href').split('?')[0] + (color === 'white' ? '?color=white' : ''); });
    if (note) note.textContent = note.dataset[color];
    shown = thumbs.filter(b => b.querySelector('img').dataset[color]);
    thumbs.forEach(b => { b.hidden = !shown.includes(b); });
    if (row) row.hidden = !shown.length;
  }
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.finish)));
  show(new URLSearchParams(location.search).get('color') === 'white' ? 'white' : 'black');
})();
