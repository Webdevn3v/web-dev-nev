/* One submit path for every site form.
   1. POST to the Worker (/forms/<type>): validated, de-duplicated, stored privately, routed to the business.
   2. If the Worker can't be reached or doesn't have the route yet, fall back to the same Formspree
      endpoints the pages used before, so a submission is never lost.
   The submission id is a hash of the form type + contents: pressing Send twice, or retrying after a
   dropped connection, is the same submission; editing the text and sending again is a new one. */
(function (root) {
  'use strict';
  const API = 'https://tds-downloads.handled-4f7.workers.dev';
  const FALLBACK = {
    inquiry: 'https://formspree.io/f/mjyvrdnj',
    creator: 'https://formspree.io/f/mjyvrdnj',
    waitlist: 'https://formspree.io/f/mjyvrdnj',
    intake_full: 'https://formspree.io/f/xaeyjzrk'
  };
  const LABEL = { inquiry: 'Project inquiry', creator: 'Affiliate Partner application', waitlist: 'Email list', intake_full: 'Full custom intake' };

  const stable = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
  async function idFor(type, fields) {
    const text = type + '|' + stable(fields);
    if (root.crypto && crypto.subtle) {
      const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
    }
    let n = 5381; for (let i = 0; i < text.length; i++) n = ((n << 5) + n + text.charCodeAt(i)) >>> 0;
    return ('f' + n.toString(16)).padEnd(16, '0');
  }
  const withTimeout = (ms) => { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); return { signal: c.signal, done: () => clearTimeout(t) }; };

  /* returns { ok, reference, duplicate, via } or { ok:false, kind:'validation'|'rate_limited'|'closed'|'network', message, fields } */
  async function submit(type, fields, opts) {
    opts = opts || {};
    const clean = {};
    Object.keys(fields).forEach(k => { if (fields[k] !== undefined && fields[k] !== null && k.charAt(0) !== '_' || k === '_gotcha') clean[k] = fields[k]; });
    const id = await idFor(type, clean);
    try {
      const t = withTimeout(opts.timeoutMs || 12000);
      const r = await fetch(API + '/forms/' + type, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ submission_id: id }, clean)), signal: t.signal });
      t.done();
      if (r.ok) { const j = await r.json(); return { ok: true, reference: j.reference || null, duplicate: !!j.duplicate, via: 'worker' }; }
      let j = {}; try { j = await r.json(); } catch (e) {}
      if (r.status === 422 && j.error === 'invalid') return { ok: false, kind: 'validation', fields: j.fields || [], message: 'Please check: ' + (j.fields || []).join(', ') + '.' };
      if (r.status === 429) return { ok: false, kind: 'rate_limited', message: j.message || 'Too many submissions. Please wait a minute and try again.' };
      if (r.status === 400 && j.error === 'pathway_closed') return { ok: false, kind: 'closed', message: j.message || 'That option is not open yet.' };
      /* anything else (route not deployed, Worker error, offline): fall through to the backup */
    } catch (e) { /* network/timeout: fall through */ }
    try {
      const t = withTimeout(12000);
      const payload = Object.assign({}, clean, { form: LABEL[type], submission_id: id });
      if (opts.subject) payload._subject = opts.subject;
      if (clean.email) payload._replyto = clean.email;
      const r = await fetch(FALLBACK[type], { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload), signal: t.signal });
      t.done();
      if (r.ok) return { ok: true, reference: null, duplicate: false, via: 'formspree' };
    } catch (e) {}
    return { ok: false, kind: 'network', message: "That didn't send. Your answers are still on this page." };
  }
  const api = { submit, idFor, API };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TDSForms = api;
})(typeof window !== 'undefined' ? window : globalThis);
