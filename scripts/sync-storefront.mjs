#!/usr/bin/env node
/* index.html is the single source for the storefront markup.
   door.html is the same page with four deliberate differences (title, brand link,
   last nav link, footer link). This script regenerates door.html from index.html
   and, with --check, fails if door.html has drifted.
     node scripts/sync-storefront.mjs          write door.html
     node scripts/sync-storefront.mjs --check  verify only */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SWAPS = [
  ['<title>the digital side — Pick a style. Own it.</title>', '<title>The Digital Door — the digital side</title>'],
  ['<a class="brand" href="#">the digital side</a>', '<a class="brand" href="index.html">the digital side</a>'],
  ['<a href="#">Top ↑</a>', '<a href="index.html">Home ↗</a>'],
  ['<footer><a href="#">↑ the digital side</a>', '<footer><a href="index.html">← the digital side</a>']
];
let door = readFileSync(join(root, 'index.html'), 'utf8');
for (const [from, to] of SWAPS) {
  if (door.split(from).length !== 2) { console.error('index.html is missing expected markup:', from); process.exit(2); }
  door = door.replace(from, to);
}
const target = join(root, 'door.html');
if (process.argv.includes('--check')) {
  const have = readFileSync(target, 'utf8');
  if (have !== door) { console.error('door.html is out of sync with index.html. Run: node scripts/sync-storefront.mjs'); process.exit(1); }
  console.log('door.html is in sync with index.html');
} else {
  writeFileSync(target, door);
  console.log('door.html regenerated from index.html');
}
