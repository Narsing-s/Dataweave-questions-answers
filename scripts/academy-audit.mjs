import fs from 'node:fs';
const fail = message => { console.error('FAIL:', message); process.exitCode = 1; };
const html = fs.readFileSync('academy.html', 'utf8');
const js = fs.readFileSync('academy.js', 'utf8');
const sw = fs.readFileSync('service-worker.js', 'utf8');
const explorer = fs.readFileSync('explorer.html', 'utf8');
for (const file of ['academy.html','academy.css','academy.js','docs/ACADEMY-ROADMAP.md']) {
  if (!fs.existsSync(file)) fail('Missing Academy file: ' + file);
}
for (const asset of ['academy.css','academy.js']) {
  if (!html.includes(asset)) fail('Academy page does not reference ' + asset);
  if (!sw.includes('./' + asset)) fail('Service worker does not cache ' + asset);
}
if (!sw.includes('./academy.html')) fail('Service worker does not cache academy.html');
if (!explorer.includes('href="academy.html"')) fail('Authenticated Explorer has no Academy entry point');
for (const feature of ['Transformation Studio','Visual field mapper','DataWeave learning path','Quick concept check']) {
  if (!html.includes(feature)) fail('Missing Academy feature: ' + feature);
}
for (const key of ['dataweave-lab-academy-modules-v1','dataweave-lab-academy-snippets-v1']) {
  if (!js.includes(key)) fail('Missing versioned Academy storage key: ' + key);
}
if (!js.includes('DataWeaveLearning.stats')) fail('Academy is not reading existing learning statistics');
if (!html.includes('does not execute DataWeave')) fail('Runtime limitation is not disclosed');
if (/\\beval\\s*\\(|new Function\\s*\\(/.test(js)) fail('Unsafe dynamic code execution detected');
if (process.exitCode) process.exit(process.exitCode);
console.log('PASS: Academy assets, navigation, offline cache entries, namespaced storage, existing progress integration and runtime disclosure.');
