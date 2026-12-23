/* Buy links for the starters and the Founder's Library.
   Leave a link empty until its file is uploaded AND a $0 test order downloads.
   An empty link shows "Available soon". Free About Me pages (ABT-*) are handled by free-download.js. */
window.TDS_STARTER_LINKS = {
  'REQ-SOFT': '',
  'REQ-BOLD': '',
  'REQ-GARDEN': '',
  'REQ-CLEAN': '',
  'REQ-NIGHT': '',
  'FL-001': '',
  'FL-002': '',
  'FL-003': '',
  'FL-004': '',
  'FL-005': ''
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
