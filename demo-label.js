/* Credits template previews to The Digital Side.
   When a demo is opened on its own, for example from a pin or a shared link, it also
   offers the way back to the template (2026-12-23). Inside the shop's demo window it
   shows nothing, because that window has its own Buy button. */
(function () {
  if (document.getElementById('tds-demo-label')) return;
  var alone = false;
  try { alone = window.top === window.self; } catch (e) { alone = false; }
  if (!alone) return;

  /* start of the file name -> style in the Template Library */
  var STYLES = [
    [/^(key-)?atelier/, 'linen'],
    [/^(avery|realtor)/, 'golden-hour'],
    [/^(key-|door-)?frederick/, 'brass-seal'],
    [/^(key-)?hallow/, 'candlelight'],
    [/^hvac/, 'copper-line'],
    [/^(key-)?lumina/, 'clearwater'],
    [/^(key-)?northline/, 'high-vis']
  ];
  var file = location.pathname.split('/').pop();
  var match = STYLES.filter(function (s) { return s[0].test(file); })[0];
  var view = new URLSearchParams(location.search).get('view');
  var product = /key/.test(file) || view === 'card' ? 'digital-business-card'
    : /door/.test(file) ? 'digital-door' : 'mobilized-website';
  var shop = 'library.html' + (match ? '#' + product + '/' + match[1] : '');
  var label = match ? 'Get this template' : 'See templates';
  /* free pages and request forms live one folder down and have their own shop pages */
  if (/\/free-about\//.test(location.pathname)) { shop = '../about-me.html'; label = 'Get it free'; }
  else if (/\/request-demos\//.test(location.pathname)) { shop = '../request-forms.html'; label = 'Get this form'; }

  var s = document.createElement('style');
  s.textContent = '#tds-demo-label{position:fixed;left:8px;bottom:8px;z-index:2147483000;max-width:calc(100vw - 16px);padding:5px 10px;border-radius:999px;background:rgba(8,10,12,.86);color:#f4f4f1;font:600 11px/1.3 "Trebuchet MS",system-ui,sans-serif;letter-spacing:.02em;pointer-events:none;border:1px solid rgba(244,244,241,.28)}'
    + '#tds-demo-label.shop{left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;width:max-content;padding:6px 6px 6px 16px;font-size:12px;pointer-events:auto;background:rgba(8,8,8,.94);box-shadow:0 14px 30px -10px #000;transition:bottom .25s}'
    + '#tds-demo-label.top{top:8px;bottom:auto}'
    + '#tds-demo-label a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:#FFF9F0;color:#080808;font:700 14px/1.2 "Trebuchet MS",system-ui,sans-serif;text-decoration:none;white-space:nowrap}'
    + '#tds-demo-label a:focus-visible{outline:2px solid #C9A77E;outline-offset:2px}'
    + '@media print{#tds-demo-label{display:none}}';
  document.head.appendChild(s);

  var d = document.createElement('div');
  d.id = 'tds-demo-label';
  d.setAttribute('role', 'note');
  d.className = 'shop';
  var t = document.createElement('span');
  t.textContent = 'Template by The Digital Side';
  /* a card fills the whole screen with buttons at the bottom, so its bar goes on top */
  if (product === 'digital-business-card') d.classList.add('top');
  var a = document.createElement('a');
  a.href = shop;
  a.textContent = label;
  d.append(t, a);
  document.body.appendChild(d);
  if (d.classList.contains('top')) return;

  /* stay clear of a demo's own bottom bar */
  function place() {
    var lift = 0, me = d.getBoundingClientRect();
    document.querySelectorAll('nav,div,a,footer,section').forEach(function (n) {
      if (n === d || d.contains(n)) return;
      var c = getComputedStyle(n);
      if ((c.position !== 'fixed' && c.position !== 'sticky') || c.visibility === 'hidden' || c.display === 'none' || +c.opacity === 0) return;
      var b = n.getBoundingClientRect();
      if (b.height > 30 && b.height < 130 && b.width > 60 && b.right > me.left && b.left < me.right && b.bottom > innerHeight - 40 && b.top < innerHeight - 20) lift = Math.max(lift, innerHeight - b.top);
    });
    d.style.bottom = lift + 8 + 'px';
  }
  var due = 0;
  function later() { clearTimeout(due); due = setTimeout(place, 350); }
  document.body.style.paddingBottom = (parseFloat(getComputedStyle(document.body).paddingBottom) || 0) + 68 + 'px';
  place();
  ['load', 'resize', 'scroll', 'click', 'hashchange'].forEach(function (n) { window.addEventListener(n, later, { passive: true }); });
})();
