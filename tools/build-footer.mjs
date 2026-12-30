/* One footer for every Digital Side store page.
   Change it here, then run: node tools/build-footer.mjs
   Example-business demos keep their own footers and are never touched. */
import { readFileSync, writeFileSync } from 'node:fs';
const YEAR = '2026';
const VERSION = 1;
const pages = ['index', 'library', 'find-your-style', 'about-me', 'request-forms', 'founders-library', 'help', 'privacy', 'refunds-and-shipping',
  'tap-jewelry', 'tap-bracelet', 'tap-keychain', 'tap-bag-charm', 'tap-bracelet-keychain-set',
  'realtor-website-template', 'roofing-website-template', 'hvac-website-template', 'interior-designer-website-template',
  'dentist-website-template', 'law-firm-website-template', 'funeral-home-website-template', '404', 'review', 'card-setup'];
const col = (title, links) => `    <nav aria-label="${title}"><h2>${title}</h2>${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</nav>`;
const footer = `<footer class="tds-foot">
  <div class="tds-foot-in">
    <div class="tds-foot-brand"><a href="index.html"><img src="tds-logo.svg?v=1" alt="The Digital Side home" width="139" height="78" loading="lazy"></a><p>Own what’s yours.</p></div>
${col('Shop', [['Template Library', 'library.html'], ['Find your style', 'find-your-style.html'], ['Tap pieces', 'tap-jewelry.html'], ['Free pages', 'about-me.html'], ['Founder’s Library', 'founders-library.html']])}
${col('Support', [['Help and guides', 'help.html'], ['Contact', 'project-inquiry.html'], ['Refunds and shipping', 'refunds-and-shipping.html'], ['Template license', 'refunds-and-shipping.html#license'], ['Privacy', 'privacy.html']])}
  </div>
  <div class="tds-foot-legal"><div><a href="mailto:handled@thedigitalside.org">handled@thedigitalside.org</a><a href="tds-contact.vcf">Save contact</a><a href="https://www.tiktok.com/@thedigitalsid3" target="_blank" rel="noopener">TikTok</a><a href="https://www.pinterest.com/thedigitalsid3/" target="_blank" rel="noopener">Pinterest</a></div><p>© ${YEAR} The Digital Side™. All rights reserved.</p></div>
</footer>`;
for (const p of pages) {
  /* the 404 page can appear at any address, so its links start from the top of the site */
  const root = p === '404' ? '/' : '';
  const mine = root ? footer.replace(/(href|src)="(?!mailto:)/g, '$1="/') : footer;
  const file = p + '.html';
  let s = readFileSync(file, 'utf8');
  const found = s.match(/<footer[\s\S]*?<\/footer>/g) || [];
  if (found.length > 1) throw new Error(file + ': more than one footer');
  if (found.length) s = s.replace(found[0], () => mine);
  else {
    s = s.replace(/\s*<a class="back" href="(help|refunds-and-shipping|privacy)\.html">[^<]*<\/a>/g, '');
    const at = s.lastIndexOf('</main>') + 7;
    if (at < 7) throw new Error(file + ': no </main>');
    s = s.slice(0, at) + '\n' + mine + s.slice(at);
  }
  s = s.replace(/\s*<link rel="stylesheet" href="\/?footer\.css[^>]*>/, '').replace('</head>', () => `<link rel="stylesheet" href="${root}footer.css?v=${VERSION}">\n</head>`);
  writeFileSync(file, s);
}
console.log('Footer written to ' + pages.length + ' pages');
