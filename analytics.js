/* Google Analytics for the store pages. One file, so every page follows the same rules.
   - No advertising storage, anywhere.
   - No analytics cookies in the EEA, UK or Switzerland.
   - Nothing loads at all when the browser sends a Global Privacy Control signal.
   privacy.html describes exactly this. Change both together. */
window.dataLayer = window.dataLayer || [];
if (!navigator.globalPrivacyControl) {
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
