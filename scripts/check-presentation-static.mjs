import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = 'dist/presentazione/';
const html = readFileSync(root + 'index.html', 'utf8');
const data = readFileSync(root+'contenuti.js','utf8');
const app = readFileSync(root+'presentazione.js','utf8');
assert.ok(html.includes('https://empv.it/presentazione/'));
for (const [mode, count] of Object.entries({ Executive:10, Corporate:20, Technology:22 })) {
  const row = data.split('\n').find(line=>line.trimStart().startsWith(mode+':'));
  const keys = [...row.matchAll(/'([a-z]+)'/g)].map(m=>m[1]);
  assert.equal(keys.length,count);
  assert.equal(new Set(keys).size,count);
  assert.equal(keys.at(-1),'contact');
  assert.equal(keys[keys.indexOf('team')+1], 'ai');
  assert.equal(keys[mode==='Executive'?6:9], 'scadenze');
  assert.equal(keys[keys.indexOf('scadenze')+1], 'verifica');
  assert.ok(!keys.includes('case'));
  for(const key of keys) {
    assert.ok(data.includes(key+': `'));
    assert.ok(app.includes("case '"+key+"':"));
  }
}
assert.ok(!data.includes('Invitalia'));
assert.ok(!app.includes('commesse-posa/'));
assert.ok(existsSync(root + 'assets/industria/cantiere.webp'));
assert.ok(data.includes('Non rilasciamo certificazioni'));
assert.ok(!html.includes('data:image/'));
assert.ok(!html.includes('cdn.tailwindcss.com') && !html.includes('unpkg.com'));
for (const [, asset] of html.matchAll(/(?:src|href)="(assets\/[^"#]+)"/g)) assert.ok(existsSync(root + asset), asset);
for (const lang of ['it', 'en', 'fr']) assert.ok(html.includes(`data-empv-language="${lang}"`));
assert.ok(app.includes('empv.brochure.language.v1'));
assert.ok(existsSync(root + 'assets/social-cover.jpg'));
assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes('/presentazione/</loc>'));
assert.ok(!/\(V\d+\)/.test(html), 'No internal version labels');
console.log('Presentation static checks PASS: 3 editions, local assets, language controls, canonical and social metadata.');
