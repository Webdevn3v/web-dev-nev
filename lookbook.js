/* Clips play silently while they are on screen. With reduced motion they stay still. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const watch = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.play().catch(() => {});
    else e.target.pause();
  }), { threshold: .35 });
  document.querySelectorAll('.look video').forEach(v => { v.muted = true; watch.observe(v); });
})();
