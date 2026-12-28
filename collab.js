/* TDS x Creator Collective: one application, with questions for each side. */
(() => {
  'use strict';
  const form = document.getElementById('apply');
  const msg = form.querySelector('.msg');
  const button = form.querySelector('button');
  const groups = [...form.querySelectorAll('.c-more')];
  const side = () => form.elements.side.value;
  const sync = () => groups.forEach(g => { g.hidden = side() !== 'Both' && side() !== g.dataset.for; });
  form.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', sync));
  document.querySelectorAll('[data-side]').forEach(a => a.addEventListener('click', () => {
    form.elements.side.value = a.dataset.side;
    sync();
  }));
  sync();
  const used = f => !f.closest('[hidden]');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[data-need]')].find(f => used(f) && (!f.value.trim() || !f.checkValidity()));
    if (bad) {
      msg.textContent = bad.type === 'email' ? 'Add a valid email so we can reply.' : 'Fill in this one first.';
      bad.focus();
      return;
    }
    const data = {};
    for (const f of form.elements) if (f.name && f.type !== 'radio' && used(f) && f.value.trim()) data[f.name] = f.value.trim();
    const kind = 'TDS x Creator Collective: ' + side();
    button.disabled = true;
    msg.textContent = 'Sending…';
    try {
      const r = await fetch('https://formspree.io/f/mjyvrdnj', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: kind, applying_as: side(), ...data, _subject: kind + ' from ' + data.name, _replyto: data.email }) });
      if (!r.ok) throw new Error('not sent');
      const done = document.createElement('div');
      done.className = 'card custard';
      done.id = 'apply';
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
