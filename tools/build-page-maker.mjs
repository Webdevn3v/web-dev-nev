/* Rebuilds make-styles.js from the five free page downloads, so the editor and the downloads never drift apart.
   Run: node tools/build-page-maker.mjs <folder holding the five unzipped about-me-* folders> */
import fs from 'node:fs';
import vm from 'node:vm';
const from = process.argv[2], out = {};
for (const id of ['soft-neutral', 'nocturne', 'classic', 'editorial', 'signature']) {
  const dir = `${from}/about-me-${id}/`, page = fs.readFileSync(dir + 'index.html', 'utf8');
  const box = { window: {} };
  vm.runInNewContext(fs.readFileSync(dir + 'settings.js', 'utf8'), box);
  const tag = '<script src="settings.js"></script>';
  if (page.split(tag).length !== 2) throw new Error('settings tag missing in ' + id);
  const s = JSON.parse(JSON.stringify(box.window.SETTINGS));
  s.photo = 'data:image/svg+xml;base64,' + fs.readFileSync(dir + 'images/portrait.svg').toString('base64');
  out[id] = { page: page.replace(tag, '<!--SETTINGS-->'), sample: s };
}
fs.writeFileSync('make-styles.js', '/* Made by tools/build-page-maker.mjs. Do not edit by hand. */\nwindow.TDS_PAGES = ' + JSON.stringify(out).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--') + ';\n');
