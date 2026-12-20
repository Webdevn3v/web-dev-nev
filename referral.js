/* Creator Collective referral tracking.
   A visit to any page with ?ref=CODE remembers CODE for 30 days on this
   device. Every Stripe Payment Link clicked afterwards gets
   client_reference_id=ref_CODE added, so each Stripe payment shows which
   creator sent the buyer (Payments → the payment → Client reference ID).
   Nothing about prices or the checkout itself changes. */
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
  if (!code) return;
  const tag = a => {
    if (!a || !a.href) return;
    try {
      const u = new URL(a.href);
      if (u.origin !== 'https://buy.stripe.com') return;
      u.searchParams.set('client_reference_id', 'ref_' + code);
      a.href = u.toString();
    } catch {}
  };
  const onPress = e => tag(e.target.closest && e.target.closest('a[href]'));
  ['pointerdown', 'click', 'auxclick', 'keydown'].forEach(t => document.addEventListener(t, onPress, true));
})();
