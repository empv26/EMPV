import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { resolve, join, extname, sep } from 'node:path';
const root = resolve('dist');
const types = {'.html':'text/html','.css':'text/css','.js':'application/javascript','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const server = createServer(async (req,res) => {
 let path = resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
 if (!path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
 try { if ((await stat(path)).isDirectory()) path = join(path,'index.html'); res.setHeader('Content-Type',types[extname(path)] || 'application/octet-stream'); res.end(await readFile(path)); }
 catch { res.writeHead(404).end(); }
});
await new Promise(done => server.listen(0,'127.0.0.1',done));
const url = `http://127.0.0.1:${server.address().port}/presentazione/`;
const folder = join(process.env.RUNNER_TEMP || '/tmp','empv-presentation-qa');
await mkdir(folder,{recursive:true});
const browser = await chromium.launch({args:['--no-sandbox']});
try {
 for (const width of [320,390,768,1440,1920]) {
  const page = await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  assert.equal((await page.goto(url)).status(),200);
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('.slide-frame').count(),20);
  for (const lang of ['it','en','fr']) {
   await page.locator(`[data-empv-language="${lang}"]`).click();
   assert.equal(await page.locator('html').getAttribute('lang'),lang);
   await page.selectOption('#edition','Technology');
   assert.equal(await page.locator('.slide-frame').count(),22);
   await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
   const counters=await page.locator('main footer .page-number').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).fontSize));
   assert.equal(counters.length,22);
   assert.equal(new Set(counters).size,1);
   assert.doesNotMatch(await page.locator('main').textContent(),/simulazione|simulation|d[e�]mo\b/i);
   let firstCounter;
   for (let slide=0;slide<counters.length;slide++) {
    await page.locator('#pageSelect').selectOption(String(slide));
    const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,images:[...document.querySelectorAll('.slide-frame.active img')].map(i=>i.complete&&i.naturalWidth>0)}));
    assert.ok(layout.scroll<=width+3, `${lang}/${width}/${slide+1}: horizontal overflow ${layout.scroll}`);
    assert.ok(layout.images.every(Boolean),`${lang}/${width}/${slide+1}: image failed`);
    const counter=await page.locator('.slide-frame.active').evaluate(frame=>{
      const box=frame.getBoundingClientRect(), label=frame.querySelector('.page-number').getBoundingClientRect();
      return [box.right-label.right,box.bottom-label.bottom];
    });
    firstCounter ??= counter;
    assert.ok(counter.every((value,i)=>Math.abs(value-firstCounter[i])<1), lang+'/'+width+'/'+slide+' inconsistent footer');
    const visibility = await page.locator('.slide-frame.active').evaluate(frame => {
     const style = getComputedStyle(frame);
     const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
     const clipped = [];
     let text;
     while ((text = walker.nextNode())) {
      if (!text.textContent.trim() || text.parentElement.closest('svg,script,style')) continue;
      const range = document.createRange(); range.selectNodeContents(text);
      for (const rect of range.getClientRects()) {
       if (rect.width < 1 || rect.height < 1) continue;
       for (let parent = text.parentElement; parent && frame.contains(parent); parent = parent.parentElement) {
        const css = getComputedStyle(parent), box = parent.getBoundingClientRect();
        if (['hidden','clip'].includes(css.overflowY) && (rect.bottom > box.bottom + 3 || rect.top < box.top - 3)) {
         clipped.push(text.textContent.trim().slice(0,70)); break;
        }
       }
      }
     }
     return { dark:frame.classList.contains('bg-navy'), background:style.backgroundColor, clipped:[...new Set(clipped)] };
    });
    if (visibility.dark) assert.equal(visibility.background, 'rgb(16, 30, 53)', `${lang}/${width}/${slide+1}: dark slide lost its background`);
    assert.deepEqual(visibility.clipped, [], `${lang}/${width}/${slide+1}: text clipped vertically`);
    const id=await page.locator('.slide-frame.active').getAttribute('data-slide');
    if (['crm','flow','scadenze','assistant','software','field','dashboard'].includes(id)) {
      assert.ok(await page.locator('.active .product img').isVisible());
      await page.click('.active .more');
      assert.ok(await page.locator('.active .body').isVisible());
      await page.click('.active .back-link');
      assert.ok(await page.locator('.active .showcase').isVisible());
    }
    if (id==='ai') assert.equal(await page.locator('.active .rows>div').count(),5);
    if (id==='areas') assert.equal(await page.locator('.areas button[data-go]').count(),3);
    if (id==='crm') {
      const crm=page.locator('.crm .messages p');
      assert.equal(await crm.count(),4);
      assert.ok((await crm.last().textContent()).includes('CRM'));
    }
    if (id==='scadenze') {
     assert.equal(await page.locator('.active .renewals strong').count(),3);
     assert.equal(new URL(page.url()).hash,'#technology/scadenze');
     await page.screenshot({path:join(folder,`${lang}-${width}-scadenze.png`),fullPage:true});
    }
    if (id==='verifica') {
     assert.equal(new URL(page.url()).hash,'#technology/verifica');
     assert.equal(await page.locator('.active .job-review .rows>div').count(),3);
     await page.click('.active [data-action=draft]');
     assert.ok(await page.locator('dialog.draft article').isVisible());
     assert.match(await page.locator('dialog.draft h3').textContent(),/10.+20/);
     await page.keyboard.press('Escape');
    }
    if (id==='software') {
     assert.match(await page.locator('.active .screen .bar').textContent(),/CM-2604/);
     assert.match(await page.locator('.active figcaption').textContent(),/CM-2604/);
    }
    if (id==='act') {
      assert.equal(await page.locator('.act .rows>div').count(),3);
      assert.match(await page.locator('.act .body>small').textContent(),/certifica/i);
    }
   }
   await page.selectOption('#edition','Executive');
   assert.equal(await page.locator('.slide-frame').count(),10);
   await page.goto(url+'#executive/case');
   await page.waitForSelector('.verifica.active');
   assert.equal(new URL(page.url()).hash,'#executive/verifica');
   await page.selectOption('#edition','Corporate');
   assert.equal(await page.locator('.slide-frame').count(),20);
   await page.click('#grid');
   await page.click('#overlay button[data-go=scadenze]');
   await page.click('.scadenze .product>button');
   assert.ok(await page.locator('dialog .display').isVisible());
   await page.keyboard.press('Escape');
   await page.click('.scadenze .more');
   await page.click('.scadenze .screen [data-action=zoom]');
   assert.equal(await page.locator('dialog .renewals li').count(),3);
   await page.keyboard.press('Escape');
   await page.click('#grid');
   await page.click('#overlay button[data-go=crm]');
   await page.click('.crm .more');
   await page.click('.crm .screen [data-action=zoom]');
   assert.ok(await page.locator('dialog .messages').isVisible());
   await page.keyboard.press('Escape');
   await page.locator('#pageSelect').selectOption('0');
   await page.screenshot({path:join(folder,`${lang}-${width}-cover.png`),fullPage:true});
   if (width >= 1100) {
    const cover = await page.locator('.slide-frame.active').evaluate(frame => {
     const logo=frame.querySelector('.brand'), r=logo.getBoundingClientRect(), f=frame.getBoundingClientRect();
     return {top:r.top-f.top,left:r.left-f.left,height:f.height,width:f.width};
    });
    assert.ok(cover.top < cover.height * .18 && cover.left < cover.width * .08, 'Cover logo belongs at top left');
   }
  }
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('lang'),'fr');
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Presentation browser checks PASS: 22 slides × 3 languages × 5 widths, loaded images, no horizontal overflow, persisted language.');
} finally { await browser.close(); await new Promise(done=>server.close(done)); }
