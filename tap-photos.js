/* Shop gallery and color picker on the tap piece pages. */
(() => {
  'use strict';
  const NAMES = { black: 'Nocturne Black', white: 'Stone White' };
  const NOTES = { black: 'Glossy resin teardrop', white: 'Matte resin teardrop' };
  const main = document.querySelector('.gal-main');
  const mainImg = main.querySelector('img');
  const thumbs = [...document.querySelectorAll('.gal-thumbs button')];
  const zoom = document.querySelector('.gal-zoom');
  const zoomImg = zoom.querySelector('img');
  const buttons = [...document.querySelectorAll('.piece-colors [data-finish]')];
  const photos = [...document.querySelectorAll('img[data-black][data-white]')];
  const note = document.getElementById('photos-note');
  let at = 0;
  let color = 'black';
  function pick(i) {
    at = (i + thumbs.length) % thumbs.length;
    const src = thumbs[at].querySelector('img').dataset[color];
    const alt = NAMES[color] + ' teardrop keychain. ' + thumbs[at].getAttribute('aria-label');
    mainImg.src = src;
    mainImg.alt = alt;
    if (zoom.open) {
      zoomImg.src = src;
      zoomImg.alt = alt;
    }
    thumbs.forEach((b, n) => b.setAttribute('aria-pressed', String(n === at)));
  }
  function show(next) {
    color = next;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === color)));
    photos.forEach(img => { img.src = img.dataset[color]; });
    if (note) note.textContent = NOTES[color];
    pick(at);
  }
  thumbs.forEach((b, n) => b.addEventListener('click', () => pick(n)));
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.finish)));
  main.addEventListener('click', () => {
    zoom.showModal();
    pick(at);
  });
  zoom.querySelector('.z-prev').addEventListener('click', () => pick(at - 1));
  zoom.querySelector('.z-next').addEventListener('click', () => pick(at + 1));
  zoom.addEventListener('click', e => {
    if (!e.target.closest('.z-prev, .z-next')) zoom.close();
  });
  zoom.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') pick(at - 1);
    if (e.key === 'ArrowRight') pick(at + 1);
  });
  let startX = null;
  [main, zoom].forEach(el => {
    el.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => {
      const moved = e.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 45) pick(at + (moved < 0 ? 1 : -1));
    }, { passive: true });
  });
  if (new URLSearchParams(location.search).get('color') === 'white') show('white');
})();
