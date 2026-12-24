/* Buy links for the starters and the Founder's Library.
   Leave a link empty until its file is uploaded AND a $0 test order downloads.
   An empty link shows "Available soon". Free About Me pages (ABT-*) are handled by free-download.js. */
window.TDS_STARTER_LINKS = {
  'REQ-SOFT': 'https://buy.stripe.com/4gM9AT3ic3hW7VO5yX6oo0H',
  'REQ-BOLD': 'https://buy.stripe.com/4gM6oHaKE05Kgsk3qP6oo0I',
  'REQ-GARDEN': 'https://buy.stripe.com/fZu00jaKE9Gkb808L96oo0J',
  'REQ-CLEAN': 'https://buy.stripe.com/bJe8wP4mgbOsa3W4uT6oo0K',
  'REQ-NIGHT': 'https://buy.stripe.com/bJe00j1a4dWA1xqf9x6oo0L',
  'FL-001': 'https://buy.stripe.com/3cI5kD3ic2dScc4e5t6oo0C',
  'FL-002': 'https://buy.stripe.com/dRm3cv1a419O6RKe5t6oo0D',
  'FL-003': 'https://buy.stripe.com/00waEX6uog4IgskaTh6oo0E',
  'FL-004': 'https://buy.stripe.com/9B6bJ1bOI6u8gsk7H56oo0F',
  'FL-005': 'https://buy.stripe.com/28E6oHcSM5q4cc41iH6oo0G'
};
document.querySelectorAll('[data-sku]').forEach(function (a) {
  var url = window.TDS_STARTER_LINKS[a.getAttribute('data-sku')] || '';
  if (!/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(url)) return;
  var box = a.closest('article'), name = box.querySelector('h2').textContent;
  a.href = url;
  a.removeAttribute('aria-disabled');
  a.textContent = 'Buy';
  a.setAttribute('aria-label', 'Buy ' + name);
});
