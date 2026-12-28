/* Affiliate and promoter applications. Same inbox as the inquiry form. */
(() => {
  'use strict';
  const form = document.getElementById('apply');
  const kind = form.dataset.form;
  const msg = form.querySelector('.msg');
  const button = form.querySelector('button');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    const missing = [...form.querySelectorAll('[required]')].find(f => !f.value.trim() || !f.checkValidity());
    if (missing) {
      msg.textContent = missing.type === 'email' ? 'Add a valid email so we can reply.' : 'Fill in this one first.';
      missing.focus();
      return;
    }
    button.disabled = true;
    msg.textContent = 'Sending…';
    const payload = { form: kind, ...data, _subject: kind + ' from ' + data.name, _replyto: data.email };
    try {
      const r = await fetch('https://formspree.io/f/mjyvrdnj', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error('not sent');
      const done = document.createElement('div');
      done.className = 'card custard';
      done.tabIndex = -1;
      const h = document.createElement('h3');
      h.textContent = 'thank you, ' + data.name.split(/\s+/)[0];
      const p = document.createElement('p');
      p.textContent = 'Your application is in. We’ll reply by email.';
      done.append(h, p);
      form.replaceWith(done);
      done.focus();
    } catch {
      const a = document.createElement('a');
      a.href = 'mailto:handled@thedigitalside.org?subject=' + encodeURIComponent(kind) + '&body=' + encodeURIComponent(Object.entries(data).map(([k, v]) => k + ': ' + v).join('\n'));
      a.textContent = 'Email it instead';
      msg.replaceChildren('That didn’t send. ', a);
      button.disabled = false;
    }
  });
})();
