/* Front page video. Her card, a tap, her card again, then one fact per tap, ending on her card. Plays once. */
(() => {
  'use strict';
  const box = document.querySelector('.ht-wrap');
  if (!box || !box.animate) return;
  const again = box.querySelector('.ht-again');
  const stage = box.querySelector('.herotap');
  const phone = box.querySelector('.ht-phone');
  const ring = box.querySelector('.ht-ring');
  const screens = [...box.querySelectorAll('.ht-screen')];
  const pieces = n => [...box.querySelectorAll('[data-piece="' + n + '"]')];
  const END = 22000;
  const HOOK = 1300;
  const TAPS = [4300, 8000, 11300, 14600, 17900];
  const LAST = 21000;
  const UP = 'translateY(-34px) rotate(0)';
  const DOWN = 'translateY(0) rotate(0)';
  const RIGHT = 'translate(360px,-120px) rotate(24deg)';
  const LEFT = 'translate(-360px,-120px) rotate(-24deg)';
  let runs = [];
  /* frames: [milliseconds, styles]; the whole film shares one clock */
  const film = (el, frames) => {
    const keys = frames.map(([ms, style]) => ({ offset: ms / END, easing: 'ease-in-out', ...style }));
    if (keys[0].offset > 0) keys.unshift({ ...keys[0], offset: 0 });
    if (keys[keys.length - 1].offset < 1) keys.push({ ...keys[keys.length - 1], offset: 1 });
    runs.push(el.animate(keys, { duration: END, fill: 'both' }));
  };
  const rise = (el, ms) => film(el, [[ms, { transform: 'translateY(102%)' }], [ms + 420, { transform: 'translateY(0)' }]]);
  const dip = tap => [[tap - 260, { transform: UP }], [tap, { transform: DOWN }], [tap + 380, { transform: UP }]];
  function build() {
    runs.forEach(r => r.cancel());
    runs = [];
    rise(screens[1], HOOK);
    TAPS.forEach((tap, i) => rise(screens[i + 2], tap + 60));
    rise(screens[7], LAST);
    /* the first bracelet is there from the start and comes back at the end */
    pieces(0).forEach(el => film(el, [
      [0, { opacity: 1, transform: UP }],
      ...dip(TAPS[0]).map(([ms, s]) => [ms, { opacity: 1, ...s }]),
      [6500, { opacity: 1, transform: UP }],
      [7100, { opacity: 1, transform: LEFT }],
      [7110, { opacity: 0, transform: LEFT }],
      [LAST - 510, { opacity: 0, transform: RIGHT }],
      [LAST - 500, { opacity: 1, transform: RIGHT }],
      [LAST + 400, { opacity: 1, transform: UP }]
    ]));
    [1, 2, 3, 4].forEach(n => pieces(n).forEach((el, k) => {
      const tap = TAPS[n];
      const out = n < 4 ? TAPS[n + 1] - 1250 : LAST - 950;
      const lag = k * 90;
      film(el, [
        [tap - 1210 + lag, { opacity: 0, transform: RIGHT }],
        [tap - 1200 + lag, { opacity: 1, transform: RIGHT }],
        [tap - 420 + lag, { opacity: 1, transform: UP }],
        [tap + lag, { opacity: 1, transform: DOWN }],
        [tap + 380 + lag, { opacity: 1, transform: UP }],
        [out - lag, { opacity: 1, transform: UP }],
        [out + 600 - lag, { opacity: 1, transform: LEFT }],
        [out + 610 - lag, { opacity: 0, transform: LEFT }]
      ]);
    }));
    film(phone, TAPS.flatMap(t => [[t - 40, { transform: 'none' }], [t + 80, { transform: 'translateY(7px)' }], [t + 320, { transform: 'none' }]]));
    film(ring, TAPS.flatMap(t => [
      [t - 10, { opacity: 0, transform: 'scale(.3)' }],
      [t, { opacity: .9, transform: 'scale(.4)' }],
      [t + 850, { opacity: 0, transform: 'scale(4)' }]
    ]));
  }
  const label = text => { again.textContent = text; again.hidden = false; };
  function stop() {
    runs.forEach(r => r.cancel());
    runs = [];
    label('Play again');
  }
  function play() {
    build();
    label('Pause');
    const mine = runs[0];
    mine.onfinish = () => { if (runs[0] === mine) stop(); };
  }
  again.addEventListener('click', () => {
    if (!runs.length) play();
    else if (runs[0].playState === 'paused') { runs.forEach(r => r.play()); label('Pause'); }
    else { runs.forEach(r => r.pause()); label('Play'); }
  });
  let seen = false;
  try { seen = sessionStorage.getItem('tdsTapVideo') === '1'; } catch { /* private window */ }
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { stop(); return; }
  const watch = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    watch.disconnect();
    try { sessionStorage.setItem('tdsTapVideo', '1'); } catch { /* private window */ }
    play();
  }, { threshold: .35 });
  watch.observe(stage);
})();
