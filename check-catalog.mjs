/* Checks catalog.js before anything is published.
   Run from the site folder:  node check-catalog.mjs */
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const box = { window: {} };
vm.runInNewContext(readFileSync('catalog.js', 'utf8'), box);
const { prices, products, industries, styles } = box.window.TDS_CATALOG;
const APPROVED = { card: 29, door: 79, website: 149, kit: 199 };
const KEYS = Object.keys(APPROVED);
const errors = [];
const bad = message => errors.push(message);
const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const checkId = (id, seen, what) => {
  if (!slug.test(id || '')) bad(`${what} id "${id}" must be lowercase words joined by dashes`);
  if (seen.has(id)) bad(`${what} id used twice: ${id}`);
  seen.add(id);
};
const shotsExist = (name, owner) => {
  for (const key of ['card', 'door', 'website']) {
    if (!existsSync(`shop/${name}-${key}.webp`)) bad(`${owner}: missing shop/${name}-${key}.webp`);
  }
};

const productIds = new Set();
for (const key of KEYS) {
  if (prices[key] !== APPROVED[key]) bad(`price: ${key} is $${prices[key]}, approved price is $${APPROVED[key]}`);
  const p = products.find(x => x.key === key);
  if (!p) { bad(`product missing: ${key}`); continue; }
  checkId(p.id, productIds, 'product');
  if (!styles.some(s => s.id === p.tile)) bad(`${p.name}: tile style "${p.tile}" does not exist`);
}

const industryIds = new Set();
for (const i of industries) {
  checkId(i.id, industryIds, 'industry');
  if (!i.name) bad(`industry ${i.id}: needs a name`);
}

const styleIds = new Set();
const names = new Set();
const links = new Map();
let demoCount = 0;
for (const s of styles) {
  checkId(s.id, styleIds, 'style');
  const name = (s.name || '').trim().toLowerCase();
  if (!name || !s.line) bad(`${s.id}: needs a name and a line`);
  if (names.has(name)) bad(`style name used twice: ${s.name}`);
  names.add(name);
  if (!Array.isArray(s.looks) || !s.looks.length) bad(`${s.id}: needs at least one look`);
  if (!Array.isArray(s.setWording) || s.setWording.some(k => !['card', 'door', 'website'].includes(k))) bad(`${s.id}: setWording can only list card, door and website`);
  if (s.added && Number.isNaN(Date.parse(s.added))) bad(`${s.id}: added must look like 2026-12-21`);
  shotsExist(s.shots, s.id);
  for (const key of KEYS) {
    const url = s.buy?.[key] ?? s.heldBuy?.[key];
    if (!/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(url || '')) bad(`${s.id}: ${key} has no valid Stripe link`);
    else if (links.has(url)) bad(`${s.id}: ${key} reuses the link from ${links.get(url)}`);
    else links.set(url, `${s.id} ${key}`);
  }
  if (!s.demos?.length) bad(`${s.id}: needs at least one demo`);
  const used = new Set();
  for (const d of s.demos || []) {
    demoCount += 1;
    if (!industryIds.has(d.industry)) bad(`${s.id}: industry "${d.industry}" is not in the industries list`);
    if (used.has(d.industry)) bad(`${s.id}: ${d.industry} demo listed twice`);
    used.add(d.industry);
    if (d.shots) shotsExist(d.shots, `${s.id} ${d.industry}`);
    for (const key of KEYS) {
      const page = (d[key] || '').split(/[?#]/)[0];
      if (!page || !existsSync(page)) bad(`${s.id} ${d.industry}: ${key} demo page not found (${page || 'empty'})`);
    }
  }
}
if (!styles.some(s => s.featured)) bad('nothing is featured, so the Digital Door would be empty');

if (errors.length) {
  console.error('FAIL\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`PASS: ${products.length} products, ${styles.length} styles, ${demoCount} industry demos, ${links.size} checkout links`);
