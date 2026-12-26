/* Customer reviews. Only real ones, in the customer's own words, with their OK.
   To add one, copy this line into REVIEWS below. The review email gives you item and pick.
   { name: 'First name L.', business: 'What they do', item: 'bracelet', pick: 'white', stars: 5, words: 'Exactly what they wrote.', free: false, photo: '' },
   The picture comes from item and pick, unless photo names their own picture, like 'reviews/anna.webp'. free: true shows "Got it free", which has to be said when someone didn't pay. */
const REVIEWS = [];

const REVIEW_ITEMS = (() => {
  const styles = [['golden-hour', 'Golden Hour', 'rivermore'], ['high-vis', 'High Vis', 'northline'], ['copper-line', 'Copper Line', 'marsh'], ['linen', 'Linen', 'atelier'], ['clearwater', 'Clearwater', 'lumina'], ['brass-seal', 'Brass Seal', 'frederick'], ['candlelight', 'Candlelight', 'hallow']];
  const shots = page => styles.map(([id, name, file]) => [id, name, 'shop/' + file + '-' + page + '.webp']);
  const colors = (white, black) => [['white', 'Stone White', white], ['black', 'Nocturne Black', black]];
  return {
    bracelet: ['Tap Bracelet', 'Which color?', colors('bracelet-worn.webp', 'tds-black-bracelet-slider.webp')],
    keychain: ['Tap Keychain', 'Which color?', colors('keychain-on-bag.webp', 'tds-black-drop-keychain-v2.webp')],
    charm: ['Bag Charm', 'Which color?', colors('tds-circle-white.webp', 'tds-circle-black.webp')],
    duo: ['Signature Duo', 'Which color?', colors('tds-white-stone-duo-matte.webp', 'tds-black-duo-v2.webp')],
    card: ['Digital Business Card', 'Which style?', shots('card')],
    door: ['Digital Door', 'Which style?', shots('door')],
    website: ['Mobilized Website', 'Which style?', shots('website')],
    kit: ['Connect the Dots Kit', 'Which style?', shots('door')],
    free: ['Free About Me page', 'Which style?', [['soft-neutral', 'Soft Neutral'], ['nocturne', 'Nocturne'], ['classic', 'Classic'], ['editorial', 'Editorial'], ['signature', 'Signature']].map(([id, name]) => [id, name, 'starters/about-me-' + id + '.webp'])],
    form: ['Request Form', 'Which style?', [['soft-studio', 'Soft Studio'], ['bold-block', 'Bold Block'], ['garden', 'Garden'], ['clean-slate', 'Clean Slate'], ['night-market', 'Night Market']].map(([id, name]) => [id, name, 'starters/request-form-' + id + '.webp'])],
    book: ['Founder’s Library', 'Which one?', ['The AI Employee Handbook', 'From Idea to Digital Product', 'Build Your Brand Without Showing Your Face', 'Your First 90-Day Business Mission', 'The Small Business AI Toolbox'].map((name, i) => ['fl-00' + (i + 1), name, 'starters/fl-00' + (i + 1) + '.webp'])]
  };
})();

(() => {
  'use strict';
  const find = (item, pick) => {
    const kind = REVIEW_ITEMS[item];
    if (!kind) return null;
    const one = kind[2].find(p => p[0] === pick) || kind[2][0];
    return { name: kind[0], pick: one[1], image: one[2], pieces: ['charm', 'duo'].includes(item) || ['bracelet', 'keychain'].includes(item) && one[0] === 'black', top: ['card', 'website', 'form', 'book'].includes(item) };
  };
  const add = (parent, tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; parent.append(e); return e; };
  const photo = (parent, got) => {
    const box = add(parent, 'span', '', 'pic' + (got.mine ? ' mine' : got.pieces ? ' whole' : got.top ? ' top' : ''));
    const img = add(box, 'img');
    img.src = got.image; img.alt = got.name + ', ' + got.pick; img.loading = 'lazy';
    return box;
  };

  const row = document.getElementById('reviewRow');
  if (row) {
    /* what the shop says about each piece. A real review of a piece takes its spot. */
    const OPEN = [
      ['bracelet', 'white', 'Made by hand, so it looks like jewelry, not tech. One tap opens your page.'],
      ['door', 'golden-hour', 'Most links drop people on a list. This one greets them, then shows them where to go.'],
      ['website', 'clearwater', 'Change the words, photos and colors yourself. No code. No monthly fee to The Digital Side.'],
      ['keychain', 'white', 'Clip it on your bag. No more digging around for a paper card.'],
      ['free', 'soft-neutral', 'Make it on your phone and keep it. Yes, really free.'],
      ['card', 'high-vis', 'Everything someone needs to reach you, in one place.']
    ];
    window.showReviews = list => {
      row.textContent = '';
      document.getElementById('reviews-title').textContent = list.length ? 'Reviews' : 'Why it’s different';
      list.forEach(r => {
        const got = find(r.item, r.pick);
        const li = add(row, 'li', '', 'review');
        if (got) photo(li, r.photo ? { ...got, image: r.photo, pieces: false, top: false } : got);
        const stars = add(li, 'span', '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars), 'stars');
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', r.stars + ' out of 5 stars');
        add(li, 'p', '“' + r.words + '”');
        const who = add(li, 'div');
        add(who, 'b', r.name);
        if (r.business) add(who, 'span', r.business);
        add(who, 'span', [got && got.name + ', ' + got.pick, r.free && 'Got it free'].filter(Boolean).join(' · '), 'got');
      });
      OPEN.filter(o => !list.some(r => r.item === o[0])).slice(0, Math.max(0, 6 - list.length)).forEach(([item, pick, ask]) => {
        const li = add(row, 'li', '', 'review open');
        const a = add(li, 'a');
        a.href = 'review.html?item=' + item + '&pick=' + pick;
        const got = find(item, pick);
        photo(a, got).firstChild.alt = '';
        add(a, 'p', ask);
        const who = add(a, 'div');
        add(who, 'b', got.name);
        add(who, 'span', 'Got yours? Leave a review →', 'got');
      });
    };
    window.showReviews(REVIEWS);
  }

  const form = document.getElementById('reviewForm');
  if (!form) return;
  const f = form.elements;
  const seen = document.getElementById('rSeen');
  let own = '', ownSent = false;
  const PIECES = ['bracelet', 'keychain', 'charm', 'duo'];
  const pieceNow = () => PIECES.includes(f.thing.value);
  const show = () => {
    const got = find(f.thing.value, f.pick.value);
    const mine = own && pieceNow();
    seen.textContent = '';
    if (got) photo(seen, mine ? { ...got, image: 'data:image/jpeg;base64,' + own, pieces: false, top: false, mine: true } : got);
    document.getElementById('rPhotoBox').hidden = !pieceNow();
    document.getElementById('rPhotoText').textContent = mine ? 'Change photo' : 'Add your own photo';
    document.getElementById('rPhotoDrop').hidden = !mine;
  };
  /* shrink the photo and redraw it, which also removes hidden details like where it was taken */
  const file = document.getElementById('rPhoto');
  file.addEventListener('change', async () => {
    const msg = form.querySelector('.form-msg');
    const chosen = file.files[0];
    file.value = '';
    if (!chosen) return;
    const url = URL.createObjectURL(chosen);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const size = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * size); c.height = Math.round(img.naturalHeight * size);
      const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(img, 0, 0, c.width, c.height);
      own = c.toDataURL('image/jpeg', .84).split(',')[1];
      ownSent = false;
      msg.textContent = '';
      show();
    } catch { msg.textContent = 'That photo didn’t open. Try another one.'; }
    URL.revokeObjectURL(url);
  });
  document.getElementById('rPhotoDrop').addEventListener('click', () => { own = ''; show(); });
  const fill = pick => {
    const kind = REVIEW_ITEMS[f.thing.value];
    document.getElementById('rPickBox').hidden = !kind;
    f.pick.textContent = '';
    if (kind) {
      document.getElementById('rPickLabel').textContent = kind[1];
      kind[2].forEach(([id, name]) => f.pick.add(new Option(name, id)));
      if (kind[2].some(p => p[0] === pick)) f.pick.value = pick;
    }
    show();
  };
  Object.entries(REVIEW_ITEMS).forEach(([id, kind]) => f.thing.add(new Option(kind[0], id)));
  const from = new URLSearchParams(location.search);
  if (Object.hasOwn(REVIEW_ITEMS, from.get('item') || '')) f.thing.value = from.get('item');
  fill(from.get('pick'));
  f.thing.addEventListener('change', () => fill());
  f.pick.addEventListener('change', show);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    const missing = !f.thing.value ? ['Pick what you got.', f.thing] : !f.stars.value ? ['Tap a star.', f.stars[0]] : !f.words.value.trim() ? ['Add a few words.', f.words] : !f.name.value.trim() ? ['Add your name.', f.name] : !f.email.validity.valid ? ['Add a valid email.', f.email] : !f.ok.checked ? ['Tick the box so it can be shared.', f.ok] : null;
    if (missing) { msg.textContent = missing[0]; missing[1].focus(); return; }
    if (f._gotcha.value) return;
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    msg.textContent = 'Sending…';
    const got = find(f.thing.value, f.pick.value);
    const mine = own && pieceNow();
    if (mine && !ownSent) {
      try {
        const p = await fetch('https://tds-hq.app.n8n.cloud/webhook/tds-review-photo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ photo: own, name: f.name.value.trim(), email: f.email.value.trim(), got: got.name + ', ' + got.pick, trap: f._gotcha.value }) });
        if (!p.ok || !(await p.json()).sent) throw 0;
        ownSent = true;
      } catch {
        button.disabled = false;
        msg.textContent = 'Your photo didn’t send. Try again, or remove it and send just your words.';
        return;
      }
    }
    try {
      const r = await fetch('https://formspree.io/f/mjyvrdnj', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({
        form: 'Review', got: got.name + ', ' + got.pick, stars: f.stars.value, words: f.words.value.trim(), name: f.name.value.trim(), business: f.business.value.trim(),
        got_it_free: f.free.checked ? 'yes' : 'no', photo: mine ? 'yes, in a separate email' : 'no', ok_to_publish: 'yes', email: f.email.value.trim(), item: f.thing.value, pick: f.pick.value,
        _replyto: f.email.value.trim(), _subject: 'New review: ' + f.stars.value + ' stars, ' + got.name + ', from ' + f.name.value.trim() }) });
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
