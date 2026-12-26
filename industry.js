/* Fills the "Templates by business" pages from catalog.js: price, checkout link, live sample.
   A product on hold there shows "Available soon" here too. */
(() => {
  'use strict';
  const { prices, products, industries, styles, hold } = window.TDS_CATALOG;
  const style = styles.find(s => s.id === document.body.dataset.style);
  if (!style) return;
  const demo = style.demos.find(d => d.industry === document.body.dataset.industry) || style.demos[0];
  const ok = u => /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(u || '');
  document.querySelectorAll('[data-offer]').forEach(box => {
    const key = box.dataset.offer;
    const product = products.find(p => p.key === key);
    const buy = box.querySelector('.buy');
    box.querySelector('.price').textContent = '$' + prices[key];
    if (ok(style.buy[key])) {
      buy.href = style.buy[key];
      buy.textContent = 'Buy now';
      buy.setAttribute('aria-label', 'Buy ' + product.name + ' in ' + style.name + ', $' + prices[key]);
    } else {
      buy.removeAttribute('href');
      buy.textContent = 'Available soon';
      buy.setAttribute('aria-disabled', 'true');
    }
    const sample = box.querySelector('[data-demo]');
    sample.href = demo[key];
    sample.setAttribute('aria-label', 'Try ' + product.name + ' in ' + style.name + ' live');
    const fixed = key === 'kit' ? style.setWording.length > 0 : style.setWording.includes(key);
    box.querySelector('.wordnote').textContent = fixed ? 'Some wording is written for ' + industries.find(i => i.id === demo.industry).name + '.' : '';
  });
  document.querySelector('[data-demo="kit"]').href = demo.kit;
})();
