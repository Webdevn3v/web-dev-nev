/* Front page: tap pieces first. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const track = $('track');
const slides = [...track.children];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let at = 0;
let finishNow = 'black';
/* Coming back from a piece lands on that same piece and color. */
const KEEP = 'tdsPiece';
const keep = () => { try { sessionStorage.setItem(KEEP, JSON.stringify({ see: slides[at].dataset.see, finish: finishNow })); } catch { /* private window */ } };
/* checkout opens with the same color already picked */
const buyLink = d => finishNow === 'white' ? d.buyWhite : d.buy;
const seeLink = d => d.see + (finishNow === 'white' ? '?color=white' : '');
function mark(i) {
  at = i;
  const d = slides[i].dataset;
  $('pSee').textContent = d.name;
  $('pPrice').textContent = d.price + (d.note ? ' · ' + d.note : '');
  $('pSee').href = seeLink(d);
  $('pBuy').href = buyLink(d);
  $('pBuy').setAttribute('aria-label', 'Buy ' + d.name + ', ' + d.price);
  keep();
}
const go = i => {
  const n = (i + slides.length) % slides.length;
  track.scrollTo({ left: n * track.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  mark(n);
};
$('prev').addEventListener('click', () => go(at - 1));
$('next').addEventListener('click', () => go(at + 1));
let settle = 0;
track.addEventListener('scroll', () => {
  clearTimeout(settle);
  settle = setTimeout(() => mark(Math.round(track.scrollLeft / Math.max(1, track.clientWidth))), 90);
}, { passive: true });
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at + (e.key === 'ArrowRight' ? 1 : -1)); }
});
addEventListener('resize', () => track.scrollTo({ left: at * track.clientWidth, behavior: 'auto' }));
const colors = [...document.querySelectorAll('.colors [data-finish]')];
function paint(finish) {
  finishNow = finish;
  slides.forEach(slide => {
    const img = slide.querySelector('img');
    img.src = img.dataset[finish];
    img.alt = (finish === 'black' ? 'Nocturne Black ' : 'Stone White ') + slide.dataset.name;
    slide.querySelector('a').href = seeLink(slide.dataset);
  });
  $('pSee').href = seeLink(slides[at].dataset);
  $('pBuy').href = buyLink(slides[at].dataset);
  colors.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.finish === finish)));
  document.documentElement.classList.toggle('noir', finish === 'white');
  keep();
}
colors.forEach(button => button.addEventListener('click', () => paint(button.dataset.finish)));
function restore() {
  let was = null;
  try { was = JSON.parse(sessionStorage.getItem(KEEP)); } catch { /* nothing saved */ }
  if (!was) return;
  const n = slides.findIndex(s => s.dataset.see === was.see);
  if (n < 0) return;
  if (was.finish !== finishNow) paint(was.finish === 'white' ? 'white' : 'black');
  track.scrollTo({ left: n * track.clientWidth, behavior: 'instant' });
  mark(n);
}
restore();
addEventListener('pageshow', e => { if (e.persisted) restore(); });

const FORM_ENDPOINT = 'https://formspree.io/f/mjyvrdnj';
/* ---------- forms (Formspree, same endpoint as the inquiry form) ---------- */
async function send(form, payload, done, fallbackSubject) {
  const btn = form.querySelector('button[type=submit]');
  const msg = form.querySelector('.form-msg');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  msg.textContent = '';
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error('send failed');
    done(msg);
    form.reset();
  } catch {
    msg.textContent = "That didn't send. ";
    const a = document.createElement('a');
    a.href = 'mailto:handled@thedigitalside.org?subject=' + encodeURIComponent(fallbackSubject) + '&body=' + encodeURIComponent(Object.entries(payload).filter(([k]) => !k.startsWith('_')).map(([k, v]) => k + ': ' + v).join('\n'));
    a.textContent = 'Email it instead →';
    msg.append(a);
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const wide = matchMedia('(min-width:860px)');
const boxes = document.querySelectorAll('.store-disclosure');
const lay = () => boxes.forEach(b => { b.classList.toggle('laid', wide.matches); b.open = wide.matches; });
wide.addEventListener('change', lay);
lay();
/* ---------- open a collapsed section when a link points inside it ---------- */
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  const box = target && target.closest('.store-disclosure, .ask-all');
  if (!box) return;
  box.open = true;
  requestAnimationFrame(() => box.scrollIntoView({ block: 'start', behavior: 'instant' }));
}
window.addEventListener('hashchange', openFromHash);
window.addEventListener('load', openFromHash);
document.querySelectorAll('.jump a[href^="#"]').forEach(a => a.addEventListener('click', () => setTimeout(openFromHash)));
})();
