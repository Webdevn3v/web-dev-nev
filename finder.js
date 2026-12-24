/* Find your style: three questions, one match. Answers stay on the device. */
(() => {
  'use strict';
  const { prices, products, styles } = window.TDS_CATALOG;
  const box = document.getElementById('quiz');
  const QUESTIONS = [
    { key: 'need', ask: 'What do you need first?', choices: [['card', 'A card people can save'], ['door', 'A link that guides people'], ['website', 'A phone-first website'], ['kit', 'All three, linked']] },
    { key: 'work', ask: 'What kind of work do you do?', choices: [['golden-hour', 'Real estate'], ['high-vis', 'Roofing or trades'], ['copper-line', 'Heating and cooling'], ['linen', 'Design or creative'], ['clearwater', 'Health or wellness'], ['brass-seal', 'Law or advice'], ['candlelight', 'Memorial or ceremony'], ['', 'Something else']] },
    { key: 'feel', ask: 'How should it feel?', choices: [['Warm', 'Warm and personal'], ['Bold', 'Bold and direct'], ['Calm', 'Calm and quiet'], ['Classic', 'Classic and established'], ['Light', 'Bright and airy'], ['Dark', 'Dark and polished']] }
  ];
  const answers = {};
  const ok = u => /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(u || '');
  const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const track = (name, item) => { if (typeof window.gtag === 'function') window.gtag('event', name, { item_name: item }); };

  function step(i, focus) {
    const q = QUESTIONS[i];
    const line = make('div', { className: 'dotline' }, ...QUESTIONS.map((_, n) => make('i', { className: n <= i ? 'on' : '' })));
    line.setAttribute('aria-hidden', 'true');
    const legend = make('legend', { tabIndex: -1 }, make('span', { className: 'sr-only' }, 'Question ' + (i + 1) + ' of 3. '), q.ask);
    const choices = make('div', { className: 'choices' }, ...q.choices.map(([value, label]) => {
      const b = make('button', { type: 'button' }, label);
      b.addEventListener('click', () => { answers[q.key] = value; i < 2 ? step(i + 1, true) : result(); });
      return b;
    }));
    const kids = [line, make('fieldset', {}, legend, choices)];
    if (i) { const back = make('button', { type: 'button', className: 'step-back' }, 'Back'); back.addEventListener('click', () => step(i - 1, true)); kids.push(back); }
    box.replaceChildren(...kids);
    if (focus) legend.focus({ preventScroll: true });
  }

  function result() {
    const product = products.find(p => p.key === answers.need);
    /* trade counts most, then feel; a product that is on sale breaks a tie */
    const score = s => (s.id === answers.work ? 5 : 0) + (s.looks.includes(answers.feel) ? 3 : 0) + (ok(s.buy[product.key]) ? 1 : 0);
    const ranked = [...styles].sort((a, b) => score(b) - score(a));
    const top = ranked[0];
    const address = s => 'library.html#' + product.id + '/' + s.id;
    const shot = key => make('img', { src: 'shop/' + top.shots + '-' + key + '.webp', alt: '', width: 420, height: 840 });
    const trio = make('div', { className: 'trio3' }, make('div', {}, shot('card'), shot('door'), shot('website')));
    const title = make('h2', { tabIndex: -1 }, top.name);
    const buy = make('a', { className: 'buy' }, 'Buy $' + prices[product.key]);
    if (ok(top.buy[product.key])) buy.href = top.buy[product.key];
    else { buy.textContent = 'Available soon'; buy.setAttribute('aria-disabled', 'true'); }
    const again = make('button', { type: 'button', className: 'again' }, 'Start over');
    again.addEventListener('click', () => step(0, true));
    box.replaceChildren(make('div', { className: 'match' },
      make('p', { className: 'kicker' }, 'Your match'), title, make('p', {}, top.line), trio,
      make('p', { className: 'sample' }, product.name + ', $' + prices[product.key]),
      make('div', { className: 'cta' }, make('a', { className: 'buy ghost', href: address(top) }, 'See it live'), buy),
      make('div', { className: 'also byjob' }, make('h3', {}, 'Also close'), make('div', { style: 'margin-top:12px' }, ...ranked.slice(1, 3).map(s => make('a', { href: address(s) }, s.name)))),
      again));
    title.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: 'instant' });
    track('style_match', top.name + ' / ' + product.name);
  }
  step(0, false);
})();
