/* Color picker on the tap piece pages: swaps every photo and the piece at the top. */
(() => {
  'use strict';
  const NAMES = { black: 'Nocturne Black', white: 'Stone White' };
  const NOTES = { black: 'Glossy resin teardrop. Gold-tone clip.', white: 'Matte resin teardrop. Gold-tone clip.' };
  const buttons = [...document.querySelectorAll('.piece-colors [data-finish]')];
  const photos = [...document.querySelectorAll('img[data-black][data-white]')];
  const title = document.getElementById('photos-title');
  const note = document.getElementById('photos-note');
  function show(color) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === color)));
    photos.forEach(img => { img.src = img.dataset[color]; });
    if (title) title.textContent = NAMES[color];
    if (note) note.textContent = NOTES[color];
  }
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.finish)));
  if (new URLSearchParams(location.search).get('color') === 'white') show('white');
})();
