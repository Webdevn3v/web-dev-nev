/* "Before you go": one free-page offer for a visitor who is about to leave.
   Computer: the mouse leaves through the top of the window, after 8 seconds.
   Phone: at least 25 seconds in, past 35% of the page, then a quick scroll back up.
   Shows once, then stays away for 30 days. Never shows again after a signup,
   never after a Buy tap in this visit, and never over another open box.
   Preview: add ?stay=preview to the address. */
(() => {
  'use strict';
  if (!window.HTMLDialogElement) return;
  const FORM = 'https://formspree.io/f/mjyvrdnj';
  /* Emails the free page. Resolves true only when the email really went out. */
  const MAIL = 'https://tds-hq.app.n8n.cloud/webhook/tds-free-page';
  const mail = (to, id, yes, trap) => {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    return fetch(MAIL, {
      method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: to, style: id, consent: yes, trap })
    }).then(r => r.ok ? r.json() : {}).then(d => d.sent === true).catch(() => false).finally(() => clearTimeout(t));
  };
  const STYLES = [['Classic', 'classic'], ['Nocturne', 'nocturne'], ['Soft Neutral', 'soft-neutral'], ['Editorial', 'editorial'], ['Signature', 'signature']];
  const MONTH = 30 * 864e5;
  const preview = new URLSearchParams(location.search).get('stay') === 'preview';
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const count = (name, item) => { if (typeof window.gtag === 'function') window.gtag('event', name, { item_name: item }); };
  if (!preview && (get('tds-free-done') || Date.now() - Number(get('tds-stay-seen') || 0) < MONTH)) return;

  const box = document.createElement('dialog');
  box.className = 'stay';
  box.setAttribute('aria-labelledby', 'stayTitle');
  box.innerHTML = `
<button type="button" class="stay-x" data-no aria-label="Close">✕</button>
<div class="stay-top" aria-hidden="true">
<img src="starters/about-me-nocturne.webp" alt="" width="560" height="1120">
<img src="starters/about-me-editorial.webp" alt="" width="560" height="1120">
<img src="starters/about-me-soft-neutral.webp" alt="" width="560" height="1120">
</div>
<form class="stay-in" novalidate>
<div data-ask>
<h2 id="stayTitle">Don’t leave without your free page.</h2>
<p class="stay-line">Pick a style. It’s yours to keep.</p>
<fieldset class="stay-pick"><legend>Style</legend>${STYLES.map(([n, f], i) => `<label><input type="radio" name="style" value="${f}" data-name="${n}"${i === 2 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
<label class="stay-lab" for="stayEmail">Email</label>
<input class="stay-email" id="stayEmail" type="email" autocomplete="email" inputmode="email" required>
<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
<label class="stay-tick"><input type="checkbox" id="stayConsent"> <span id="stayConsentText">Also email me new styles, tips and offers. Optional.</span></label>
<p class="stay-msg" role="status"></p>
<button type="submit" class="stay-go">Get your free page</button>
<button type="button" class="stay-no" data-no>No thanks</button>
</div>
<div data-done hidden>
<h2 tabindex="-1">It’s yours.</h2>
<p class="stay-line">Add your name, photo and links. No code.</p>
<a class="stay-go" data-make>Make it yours →</a>
<a class="stay-no" data-file download>Or download the files ↓</a>
<p class="stay-small" data-note role="status"></p>
<p class="stay-small">Need a hand? <a href="help.html">See the steps</a></p>
</div>
<p class="stay-small"><a href="privacy.html">Privacy</a></p>
</form>`;
  document.body.append(box);
  const $ = s => box.querySelector(s);
  const form = $('form'), email = $('#stayEmail'), msg = $('.stay-msg'), go = $('button.stay-go');
  let shown = false, off = false;

  function show(how) {
    if (shown || off || document.querySelector('dialog[open]')) return;
    const at = document.activeElement;
    if (at && /^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName)) return;
    shown = true;
    if (!preview) set('tds-stay-seen', String(Date.now()));
    box.showModal();
    $('#stayTitle').tabIndex = -1;
    $('#stayTitle').style.outline = 'none';
    $('#stayTitle').focus({ preventScroll: true });
    count('stay_open', how);
  }
  box.querySelectorAll('[data-no]').forEach(b => b.addEventListener('click', () => box.close()));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[href*="buy.stripe.com"]')) off = true; }, true);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const to = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { msg.textContent = 'Add a valid email first.'; email.focus(); return; }
    const pick = $('input[name=style]:checked'), name = pick.dataset.name;
    go.disabled = true; go.textContent = 'One moment…';
    const sending = mail(to, pick.value, $('#stayConsent').checked, form.elements._gotcha.value);
    let ok = false;
    try {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000);
      const r = await fetch(FORM, {
        method: 'POST', signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          form: 'Free download: About Me ' + name, email: to,
          marketing_consent: $('#stayConsent').checked ? 'yes' : 'no',
          consent_wording: $('#stayConsentText').textContent.trim(),
          came_from: (window.TDS_SOURCE || 'direct or unknown'), page: location.pathname + ' (before you go box)',
          _gotcha: form.elements._gotcha.value,
          _subject: 'Free download: About Me ' + name, _replyto: to
        })
      });
      clearTimeout(t); ok = r.ok;
    } catch {}
    go.disabled = false; go.textContent = 'Get your free page';
    $('[data-file]').href = 'free-about/about-me-' + pick.value + '.zip';
    $('[data-make]').href = 'make-your-page.html?style=' + pick.value;
    $('[data-note]').textContent = ok ? '' : 'Your email did not reach us, but the page is still yours.';
    sending.then(sent => { if (sent) $('[data-note]').textContent = 'A copy is on its way to ' + to + '.'; });
    $('[data-ask]').hidden = true;
    $('[data-done]').hidden = false;
    $('[data-done] h2').focus();
    set('tds-free-done', '1');
    count('free_signup', name + ' (before you go)');
  });
  $('[data-file]').addEventListener('click', () => count('free_download', $('input[name=style]:checked').dataset.name));

  if (preview) { setTimeout(() => show('preview'), 300); return; }
  const start = Date.now();
  document.addEventListener('mouseout', e => {
    if (!e.relatedTarget && e.clientY <= 0 && Date.now() - start > 8000) show('mouse left');
  });
  if (matchMedia('(pointer:coarse)').matches) {
    let deep = 0, last = scrollY, lastT = Date.now();
    addEventListener('scroll', () => {
      const now = Date.now(), room = document.documentElement.scrollHeight - innerHeight;
      deep = Math.max(deep, room > 0 ? scrollY / room : 0);
      if (now - lastT > 250) { last = scrollY; lastT = now; return; }
      if (now - start > 25000 && deep > .35 && last - scrollY > 260) show('quick scroll up');
    }, { passive: true });
  }
})();
