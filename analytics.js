/* Google Analytics for the store pages. One file, so every page follows the same rules.
   - No advertising storage, anywhere.
   - No analytics cookies in the EEA, UK or Switzerland.
   - Nothing loads at all when the browser sends a Global Privacy Control signal.
   - Nothing loads at all in a browser where the "don't count me" switch is on.
   privacy.html describes the visitor rules. Change both together.

   The switch, for our own visits and testing (once per browser):
     thedigitalside.org/?count=off   stop counting this browser
     thedigitalside.org/?count=on    start counting it again */
window.dataLayer = window.dataLayer || [];
var tdsDontCount = (function () {
  var KEY = 'tds-dont-count', off = false, saved = true;
  try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}
  var url = new URL(location.href), ask = url.searchParams.get('count');
  if (ask !== 'off' && ask !== 'on') return off;
  off = ask === 'off';
  try { if (off) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) { saved = false; }
  /* Take the switch out of the address, so a copied link never carries it to a customer. */
  url.searchParams.delete('count');
  history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  function show() {
    var note = document.createElement('div');
    note.setAttribute('role', 'status');
    note.textContent = !saved ? 'This browser would not save the setting. Try a regular window, not a private one.'
      : off ? 'Done. Your visits in this browser are not counted.'
      : 'Done. Your visits in this browser are counted again.';
    note.style.cssText = 'position:fixed;left:16px;right:16px;bottom:24px;z-index:2147483647;max-width:420px;margin:0 auto;padding:16px 20px;border-radius:12px;background:#F5EBDD;color:#080808;font:600 16px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.45)';
    document.body.append(note);
    setTimeout(function () { note.remove(); }, 8000);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  return off;
})();
if (!navigator.globalPrivacyControl && !tdsDontCount) {
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
    region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] });
  gtag('js', new Date());
  gtag('config', 'G-GGMNTLZZ06', { allow_google_signals: false, allow_ad_personalization_signals: false });
  (function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-GGMNTLZZ06';
    document.head.append(s);
  })();
}
