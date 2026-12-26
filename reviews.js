/* Customer reviews. Only real ones, in the customer's own words, with their OK.
   To add one, copy the example into the list below:
   { name: 'First name L.', business: 'What they do', item: 'What they got', stars: 5, words: 'Exactly what they wrote.', free: false }
   free: true shows "Got it free", which has to be said when someone didn't pay. */
const REVIEWS = [];

(() => {
  'use strict';
  const row = document.getElementById('reviewRow');
  if (row) {
    const add = (parent, tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; parent.append(e); return e; };
    window.showReviews = list => {
      row.querySelectorAll('.review:not(.ask,.talk)').forEach(e => e.remove());
      const ask = row.querySelector('.ask');
      list.forEach(r => {
        const li = document.createElement('li');
        li.className = 'review';
        const stars = add(li, 'span', '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars), 'stars');
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', r.stars + ' out of 5 stars');
        add(li, 'p', r.words);
        const who = add(li, 'div');
        add(who, 'b', r.name);
        add(who, 'span', [r.business, r.item, r.free && 'Got it free'].filter(Boolean).join(' · '));
        ask.before(li);
      });
      /* once real reviews are in, they take over from the talking products */
      if (list.length) {
        row.querySelectorAll('.talk').forEach(e => e.remove());
        document.getElementById('reviews-title').textContent = 'Reviews';
        document.getElementById('reviewsNote').hidden = true;
      }
      row.scrollLeft = 0;
    };
    window.showReviews(REVIEWS);
  }

  const form = document.getElementById('reviewForm');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    const f = form.elements;
    const missing = !f.stars.value ? ['Tap a star.', f.stars[0]] : !f.words.value.trim() ? ['Add a few words.', f.words] : !f.name.value.trim() ? ['Add your name.', f.name] : !f.email.validity.valid ? ['Add a valid email.', f.email] : !f.ok.checked ? ['Tick the box so it can be shared.', f.ok] : null;
    if (missing) { msg.textContent = missing[0]; missing[1].focus(); return; }
    if (f._gotcha.value) return;
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    msg.textContent = 'Sending…';
    try {
      const r = await fetch('https://formspree.io/f/mjyvrdnj', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({
        form: 'Review', stars: f.stars.value, words: f.words.value.trim(), name: f.name.value.trim(), business: f.business.value.trim(), item: f.item.value,
        got_it_free: f.free.checked ? 'yes' : 'no', ok_to_publish: 'yes', email: f.email.value.trim(), _replyto: f.email.value.trim(), _subject: 'New review: ' + f.stars.value + ' stars from ' + f.name.value.trim() }) });
      if (!r.ok) throw 0;
      const done = document.createElement('div');
      done.className = 'review-done';
      done.tabIndex = -1;
      done.innerHTML = '<h2>Thank you!</h2><p>Your review is in. It’s checked before it goes up.</p><a class="buy" href="index.html">Back to the shop</a>';
      form.replaceWith(done);
      done.focus();
    } catch {
      button.disabled = false;
      msg.textContent = 'That didn’t send. Try again, or email handled@thedigitalside.org.';
    }
  });
})();
