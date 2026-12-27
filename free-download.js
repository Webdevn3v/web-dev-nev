/* Free About Me pages: email first, then the download opens on the page.
   The email goes to the same Formspree form as the rest of the site.
   If that send fails, the visitor still gets the file.
   A copy is also emailed (n8n: TDS 8). The page says so only after the email has gone out. */
(() => {
  'use strict';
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
  const FILES = { 'ABT-CLASSIC': 'classic', 'ABT-NOCTURNE': 'nocturne', 'ABT-SOFT': 'soft-neutral', 'ABT-EDITORIAL': 'editorial', 'ABT-SIGNATURE': 'signature' };
  const box = document.getElementById('getFree');
  const form = document.getElementById('getForm');
  const email = document.getElementById('getEmail');
  const msg = document.getElementById('getMsg');
  const send = document.getElementById('getSend');
  const ask = document.getElementById('getAsk');
  const done = document.getElementById('getDone');
  const count = (name, item) => { if (typeof window.gtag === 'function') window.gtag('event', name, { item_name: item }); };
  let file = '', style = '';

  document.querySelectorAll('[data-sku^="ABT-"]').forEach(a => {
    const id = FILES[a.dataset.sku];
    const name = a.closest('article').querySelector('h2').textContent;
    a.addEventListener('click', e => {
      e.preventDefault();
      file = 'free-about/about-me-' + id + '.zip';
      style = name;
      document.getElementById('getTitle').textContent = name + ' About Me page';
      msg.textContent = '';
      ask.hidden = false;
      done.hidden = true;
      box.showModal();
      count('free_form_open', name);
    });
  });
  document.getElementById('getClose').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const to = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { msg.textContent = 'Add a valid email first.'; email.focus(); return; }
    send.disabled = true;
    send.textContent = 'One moment…';
    const sending = mail(to, file.replace('free-about/about-me-', '').replace('.zip', ''), document.getElementById('getConsent').checked, form.elements._gotcha.value);
    let ok = false;
    try {
      const stop = new AbortController();
      const t = setTimeout(() => stop.abort(), 8000);
      const r = await fetch(FORM, {
        method: 'POST', signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          form: 'Free download: About Me ' + style, email: to,
          marketing_consent: document.getElementById('getConsent').checked ? 'yes' : 'no',
          consent_wording: document.getElementById('getConsentText').textContent.trim(),
          came_from: (window.TDS_SOURCE || 'direct or unknown'), page: location.pathname,
          _gotcha: form.elements._gotcha.value,
          _subject: 'Free download: About Me ' + style, _replyto: to
        })
      });
      clearTimeout(t);
      ok = r.ok;
    } catch {}
    send.disabled = false;
    send.textContent = 'Get your download';
    const link = document.getElementById('getLink');
    link.href = file;
    const make = document.getElementById('getMake');
    make.href = 'make-your-page.html?style=' + file.replace('free-about/about-me-', '').replace('.zip', '');
    link.setAttribute('download', '');
    document.getElementById('getNote').textContent = ok ? '' : 'Your email did not reach us, but the page is still yours.';
    sending.then(sent => { if (sent) document.getElementById('getNote').textContent = 'A copy is on its way to ' + to + '.'; });
    ask.hidden = true;
    done.hidden = false;
    make.focus();
    try { localStorage.setItem('tds-free-done', '1'); } catch {}
    count('free_signup', style);
  });
  document.getElementById('getLink').addEventListener('click', () => count('free_download', style));
})();
