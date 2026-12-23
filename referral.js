/* Creator Collective referral tracking.
   A visit to any page with ?ref=CODE remembers CODE for 30 days on this
   device. Every Stripe Payment Link clicked afterwards gets
   client_reference_id=ref_CODE added, so each Stripe payment shows which
   creator sent the buyer (Payments → the payment → Client reference ID).
   Nothing about prices or the checkout itself changes. */
/* Campaign source. A visit with utm_source (our own posts and pins) is remembered until the tab closes.
   A purchase with no creator code gets client_reference_id=src_<source>_<campaign>_<content>.
   A creator's code always wins. See project-honey-trap/UTM-SCHEME.md in Headquarters. */
(() => {
  const clean = v => (v || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
  let src = '';
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('utm_source')) sessionStorage.setItem('tdsSrc', ['utm_source', 'utm_campaign', 'utm_content'].map(k => clean(q.get(k))).filter(Boolean).join('_'));
    src = sessionStorage.getItem('tdsSrc') || '';
  } catch {}
  window.TDS_SOURCE = src;
})();
(() => {
  const KEY = 'tdsRef';
  const DAYS = 30;
  const clean = v => (v || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
  let code = '';
  try {
    const fromUrl = clean(new URLSearchParams(location.search).get('ref'));
    if (fromUrl) {
      localStorage.setItem(KEY, JSON.stringify({ code: fromUrl, at: Date.now() }));
      code = fromUrl;
    } else {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && Date.now() - saved.at < DAYS * 864e5) code = clean(saved.code);
      else localStorage.removeItem(KEY);
    }
  } catch {
    code = clean(new URLSearchParams(location.search).get('ref'));
  }
  if (!code && !window.TDS_SOURCE) return;
  const tag = a => {
    if (!a || !a.href) return;
    try {
      const u = new URL(a.href);
      if (u.origin !== 'https://buy.stripe.com') return;
      u.searchParams.set('client_reference_id', code ? 'ref_' + code : 'src_' + window.TDS_SOURCE);
      a.href = u.toString();
    } catch {}
  };
  const onPress = e => tag(e.target.closest && e.target.closest('a[href]'));
  ['pointerdown', 'click', 'auxclick', 'keydown'].forEach(t => document.addEventListener(t, onPress, true));
})();
