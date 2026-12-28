/* Color picker on the tap piece pages: swaps the photos and the piece at the top. */
(() => {
  'use strict';
  const NAMES = { black: 'Nocturne Black', white: 'Stone White' };
  const buttons = [...document.querySelectorAll('.piece-colors [data-finish]')];
  const sets = [...document.querySelectorAll('[data-shots]')];
  const title = document.getElementById('photos-title');
  const hero = document.getElementById('heroPiece');
  function show(color) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === color)));
    sets.forEach(set => {
      set.hidden = set.dataset.shots !== color;
      if (!set.hidden) set.scrollLeft = 0;
    });
    if (title) title.textContent = NAMES[color];
    if (hero) hero.src = hero.dataset[color];
  }
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.finish)));
  if (new URLSearchParams(location.search).get('color') === 'white') show('white');
})();
