/* Tap piece pages: product color changes the picture and the page colors. */
(() => {
  'use strict';
  const NAMES = { black: 'Nocturne Black', white: 'Stone White' };
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('.piece-colors [data-finish]')];
  const photos = [...document.querySelectorAll('img[data-black][data-white]')];
  const links = [...document.querySelectorAll('.more-pieces a')];
  const buys = [...document.querySelectorAll('a[data-buy-white]')];
  const note = document.getElementById('photos-note');
  function show(color) {
    root.classList.toggle('noir', color === 'white');
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === color)));
    photos.forEach(img => {
      img.src = img.dataset[color];
      if (img.dataset.name) img.alt = NAMES[color] + ' ' + img.dataset.name;
    });
    links.forEach(a => { a.href = a.getAttribute('href').split('?')[0] + (color === 'white' ? '?color=white' : ''); });
    /* checkout opens with the same color already picked */
    buys.forEach(a => { a.href = a.dataset[color === 'white' ? 'buyWhite' : 'buyBlack']; });
    if (note) note.textContent = note.dataset[color];
    /* the front page and the back button both come back to this piece in this color */
    const here = location.pathname.split('/').pop();
    if (buttons.length) try { sessionStorage.setItem('tdsPiece', JSON.stringify({ see: here, finish: color })); } catch { /* private window */ }
    const url = new URL(location.href);
    if (color === 'white') url.searchParams.set('color', 'white');
    else url.searchParams.delete('color');
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.finish)));
  show(new URLSearchParams(location.search).get('color') === 'white' ? 'white' : 'black');
})();
