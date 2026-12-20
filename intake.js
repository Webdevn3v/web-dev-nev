/* Paid intake engine. Renders the schema for the product(s) on a verified order.
   Nothing here decides what was bought: the Worker returns the order's products
   for the signed token in the URL fragment, and the page just renders them. */
(function () {
  'use strict';
  const WORKER_URL = 'https://tds-downloads.handled-4f7.workers.dev';
  const MAX_BYTES = 10 * 1024 * 1024;
  const $ = id => document.getElementById(id);
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => { if (v === true) n.setAttribute(k, ''); else if (v !== false && v != null) n.setAttribute(k, v); });
    kids.forEach(k => n.append(k));
    return n;
  };

  const token = (new URLSearchParams(location.hash.slice(1)).get('t') || '').trim();
  const validToken = /^[A-Za-z0-9._-]{20,2000}$/.test(token);
  const api = (path, opts = {}) => fetch(WORKER_URL.replace(/\/$/, '') + path, Object.assign({}, opts, {
    headers: Object.assign({ Authorization: 'Bearer ' + token }, opts.headers || {})
  }));

  function say(kicker, title, lead, extra) {
    $('kicker').textContent = kicker;
    $('title').textContent = title;
    $('lead').textContent = lead;
    const s = $('state');
    s.replaceChildren();
    if (extra) { s.append(extra); s.hidden = false; } else s.hidden = true;
  }
  const helpLink = () => el('p', { class: 'card' }, 'Need help? Email ', el('a', { href: 'mailto:handled@thedigitalside.org' }, 'handled@thedigitalside.org'), ' with your receipt.');

  if (!validToken) {
    say('Done For You', 'This page opens from your order', 'Use the button on your order confirmation, or the link we emailed you after you paid.', helpLink());
    return;
  }

  let session, schema, answers = {}, saveTimer, sending = false;
  const submissionKey = () => 'tdsSub:' + session.order_ref;
  const submissionId = () => {
    let id = null;
    try { id = sessionStorage.getItem(submissionKey()); } catch {}
    if (!id) {
      id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
      try { sessionStorage.setItem(submissionKey(), id); } catch {}
    }
    return id;
  };

  const visible = f => !f.showIf || String(answers[f.showIf.id] || '') === f.showIf.eq;
  const empty = (f, v) => f.type === 'file' ? !(v && v.length) : f.type === 'checkboxes' ? !(v && v.length) : !String(v == null ? '' : v).trim();

  function fieldError(f) {
    const v = answers[f.id];
    if (f.required && empty(f, v)) return f.type === 'file' ? 'Add a file.' : f.type === 'checkboxes' || f.type === 'radio' ? 'Choose an option.' : 'This is required.';
    if (!empty(f, v)) {
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email.';
      if (f.type === 'url') { try { const u = new URL(v); if (!/^https?:$/.test(u.protocol)) throw 0; } catch { return 'Enter a full link starting with https://'; } }
    }
    return '';
  }

  function sectionState(sec) {
    const fs = sec.fields.filter(visible);
    const req = fs.filter(f => f.required);
    return { complete: req.every(f => !fieldError(f)) && fs.every(f => !fieldError(f)), hasRequired: req.length > 0 };
  }

  function refresh() {
    let done = 0;
    schema.forEach(sec => {
      const d = document.querySelector('details[data-sec="' + sec.id + '"]');
      const st = sectionState(sec);
      const ok = st.complete && (st.hasRequired || sec.fields.some(f => !empty(f, answers[f.id])));
      if (ok) done++;
      if (ok) d.setAttribute('data-done', ''); else d.removeAttribute('data-done');
      d.querySelector('.tick').textContent = ok ? 'Done' : (st.hasRequired ? 'To do' : 'Optional');
      sec.fields.forEach(f => {
        const w = document.getElementById('w-' + f.id);
        if (w) w.hidden = !visible(f);
      });
    });
    $('progressFill').style.width = Math.round(done / schema.length * 100) + '%';
    $('progressText').textContent = done + ' of ' + schema.length + ' sections done';
  }

  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try {
        const r = await api('/intake/draft', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
        $('saveNote').textContent = r.ok ? 'Saved. Come back to this link any time to finish.' : 'Not saved yet. Keep this page open.';
      } catch { $('saveNote').textContent = 'Not saved yet. Keep this page open.'; }
    }, 1200);
  }
  function set(f, v) { answers[f.id] = v; refresh(); queueSave(); }

  function labelFor(f) {
    return el('label', { for: 'f-' + f.id }, f.label, f.required ? '' : '');
  }
  function describe(f, input) {
    const ids = [];
    if (f.hint) ids.push('h-' + f.id);
    ids.push('e-' + f.id);
    input.setAttribute('aria-describedby', ids.join(' '));
    if (f.required) input.setAttribute('aria-required', 'true');
  }

  function renderFile(f, wrap) {
    const list = el('ul', { id: 'l-' + f.id, 'aria-live': 'polite' });
    const input = el('input', { type: 'file', id: 'f-' + f.id, accept: f.accept, multiple: f.max > 1 });
    describe(f, input);
    const draw = () => {
      list.replaceChildren();
      (answers[f.id] || []).forEach((a, i) => {
        const rm = el('button', { type: 'button', 'aria-label': 'Remove ' + a.name }, 'Remove');
        rm.addEventListener('click', async () => {
          answers[f.id].splice(i, 1);
          try { await api('/intake/asset?id=' + encodeURIComponent(a.id), { method: 'DELETE' }); } catch {}
          draw(); refresh(); queueSave();
        });
        list.append(el('li', {}, el('span', {}, a.name), rm));
      });
    };
    input.addEventListener('change', async () => {
      const err = $('e-' + f.id);
      err.textContent = '';
      for (const file of [...input.files]) {
        const have = answers[f.id] || (answers[f.id] = []);
        if (have.length >= f.max) { err.textContent = 'You can add up to ' + f.max + ' files here.'; break; }
        const ext = '.' + (file.name.split('.').pop() || '').toLowerCase();
        if (!f.accept.split(',').includes(ext)) { err.textContent = file.name + ': that file type is not accepted.'; continue; }
        if (file.size > MAX_BYTES) { err.textContent = file.name + ' is over 10 MB.'; continue; }
        const row = el('li', {}, el('span', {}, 'Uploading ' + file.name + '…'));
        list.append(row);
        try {
          const fd = new FormData();
          fd.append('field', f.id);
          fd.append('file', file);
          const r = await api('/intake/asset', { method: 'POST', body: fd });
          if (!r.ok) throw new Error('upload');
          const a = await r.json();
          have.push({ id: a.asset_id, name: a.name || file.name, size: file.size });
        } catch { err.textContent = file.name + ' did not upload. Try again.'; }
        draw();
      }
      input.value = '';
      refresh(); queueSave();
    });
    wrap.append(input, list);
    draw();
  }

  function renderField(f) {
    const wrap = el('div', { class: 'field' + (f.type === 'file' ? ' files' : ''), id: 'w-' + f.id });
    const err = el('p', { class: 'err', id: 'e-' + f.id });
    const hint = f.hint ? el('span', { class: 'hint', id: 'h-' + f.id }, f.hint) : null;
    const reqMark = f.required ? '' : ' (optional)';
    if (f.type === 'checkboxes' || f.type === 'radio') {
      const fs = el('fieldset', { class: 'field', id: 'w-' + f.id, 'aria-describedby': (f.hint ? 'h-' + f.id + ' ' : '') + 'e-' + f.id });
      fs.append(el('legend', {}, f.label + (f.required ? '' : reqMark)));
      if (hint) fs.append(hint);
      const opts = el('div', { class: 'opts' });
      f.options.forEach((o, i) => {
        const id = 'f-' + f.id + '-' + i;
        const inp = el('input', { type: f.type === 'radio' ? 'radio' : 'checkbox', id, name: f.id, value: o });
        if (f.type === 'radio') inp.checked = answers[f.id] === o; else inp.checked = (answers[f.id] || []).includes(o);
        inp.addEventListener('change', () => {
          if (f.type === 'radio') set(f, o);
          else set(f, [...opts.querySelectorAll('input:checked')].map(x => x.value));
        });
        opts.append(el('label', { class: 'check', for: id }, inp, el('span', {}, o)));
      });
      fs.append(opts, err);
      return fs;
    }
    wrap.append(el('label', { for: 'f-' + f.id }, f.label + (f.required ? '' : reqMark)));
    if (hint) wrap.append(hint);
    if (f.type === 'file') { renderFile(f, wrap); wrap.append(err); return wrap; }
    let input;
    if (f.type === 'textarea') input = el('textarea', { id: 'f-' + f.id, rows: f.rows || 3 });
    else if (f.type === 'select') {
      input = el('select', { id: 'f-' + f.id }, el('option', { value: '' }, 'Choose…'), ...f.options.map(o => el('option', { value: o }, o)));
    } else input = el('input', { id: 'f-' + f.id, type: f.type, autocomplete: f.autocomplete || 'off', inputmode: f.type === 'tel' ? 'tel' : null });
    input.value = answers[f.id] || '';
    describe(f, input);
    input.addEventListener('input', () => set(f, input.value.trim() === '' ? '' : input.value));
    input.addEventListener('change', () => set(f, input.value));
    wrap.append(input, err);
    return wrap;
  }

  function build() {
    const host = $('sections');
    host.replaceChildren();
    schema.forEach((sec, i) => {
      const d = el('details', { 'data-sec': sec.id });
      if (i === 0) d.setAttribute('open', '');
      d.append(el('summary', {}, el('span', {}, sec.title), el('span', { class: 'tick' }, '')));
      const box = el('div', { class: 'fields' });
      sec.fields.forEach(f => box.append(renderField(f)));
      if (i < schema.length - 1) {
        const nb = el('button', { type: 'button', class: 'buy ghost next-btn' }, 'Next section');
        nb.addEventListener('click', () => {
          d.open = false;
          const nx = host.querySelectorAll('details')[i + 1];
          nx.open = true;
          nx.querySelector('summary').focus();
        });
        box.append(nb);
      }
      d.append(box);
      host.append(d);
    });
    refresh();
  }

  function validateAll() {
    let first = null;
    schema.forEach(sec => sec.fields.forEach(f => {
      const w = document.getElementById('w-' + f.id);
      const e = $('e-' + f.id);
      const msg = visible(f) ? fieldError(f) : '';
      e.textContent = msg;
      w.classList.toggle('invalid', !!msg);
      const inp = document.getElementById('f-' + f.id) || document.getElementById('f-' + f.id + '-0');
      if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg && !first) first = { sec, inp };
    }));
    return first;
  }

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    const bad = validateAll();
    const msg = $('formMsg');
    if (bad) {
      msg.textContent = 'A few answers need a look. We opened the first one.';
      document.querySelector('details[data-sec="' + bad.sec.id + '"]').open = true;
      if (bad.inp) bad.inp.focus();
      return;
    }
    msg.textContent = '';
    sending = true;
    const btn = $('sendBtn');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    const payload = {};
    schema.forEach(sec => sec.fields.filter(visible).forEach(f => { if (!empty(f, answers[f.id])) payload[f.id] = answers[f.id]; }));
    try {
      const r = await api('/intake/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ submission_id: submissionId(), answers: payload }) });
      if (!r.ok) throw new Error('send');
      const b = await r.json();
      done(b.reference || session.order_ref);
    } catch {
      msg.textContent = 'That did not send. Your answers are still here. Try again, or email handled@thedigitalside.org.';
      btn.disabled = false;
      btn.textContent = 'Send my details';
    } finally { sending = false; }
  }

  function done(ref) {
    $('intake').hidden = true;
    say('Done For You', 'Got it. Thank you.', 'We have what we need to start. Your confirmation reference is below.',
      el('div', { class: 'card' }, el('p', {}, 'Reference: ', el('strong', {}, ref)), el('p', {}, 'Questions? Email ', el('a', { href: 'mailto:handled@thedigitalside.org' }, 'handled@thedigitalside.org'), ' and quote that reference.')));
  }

  async function init() {
    let r;
    try { r = await api('/intake/session'); } catch {
      say('Done For You', 'We could not load your order', 'Check your connection and refresh this page.', helpLink());
      return;
    }
    if (r.status === 401 || r.status === 403) { say('Done For You', 'This link is not valid', 'Open the link from your order confirmation, or the email we sent after you paid.', helpLink()); return; }
    if (r.status === 410) { say('Done For You', 'This link has expired', 'Open your order confirmation page again for a fresh link, or email us with your receipt.', helpLink()); return; }
    if (!r.ok) { say('Done For You', 'We could not load your order', 'Please refresh in a minute.', helpLink()); return; }
    session = await r.json();
    if (!session || !Array.isArray(session.products) || !session.order_ref) { say('Done For You', 'We could not load your order', 'Please refresh in a minute.', helpLink()); return; }
    if (session.status === 'submitted') { done(session.reference || session.order_ref); return; }
    schema = TDSIntake.buildSchema(session.products);
    if (!schema.length) { say('Done For You', 'Nothing to fill in', 'This order has no Done For You items.', helpLink()); return; }
    answers = Object.assign({}, session.answers || {});
    if (!answers.email && session.email) answers.email = session.email;
    if (!answers.style_choice) {
      try { const sel = JSON.parse(sessionStorage.getItem('tdsSel') || 'null'); if (sel && sel.style) answers.style_choice = sel.style; } catch {}
    }
    const names = session.products.map(p => TDSIntake.NAMES[p] || p).join(' + ');
    say('Done For You · ' + names, 'Tell us about your business', 'Short sections, saved as you go. We use this to personalize your ' + names + '.');
    $('intake').hidden = false;
    build();
    $('intake').addEventListener('submit', submit);
  }
  init();
})();
