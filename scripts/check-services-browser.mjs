import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir, stat, writeFile } from "node:fs/promises";
import { join, extname, resolve, sep } from "node:path";

const dist = resolve("dist");
const folder = process.env.RUNNER_TEMP ? join(process.env.RUNNER_TEMP, "empv-services-qa") : "/tmp/empv-services-qa";
await mkdir(folder, { recursive: true });

const contentType = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url || "/", "http://127.0.0.1").pathname);
  let requested = resolve(dist, "." + pathname);
  if (!(requested === dist || requested.startsWith(dist + sep))) {
    res.writeHead(403); res.end(); return;
  }
  try {
    if ((await stat(requested)).isDirectory()) requested = join(requested, "index.html");
    const data = await readFile(requested);
    res.writeHead(200, { "Content-Type": contentType[extname(requested)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("not found");
  }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });

const sizes = [320, 390, 768, 1440, 1920];
let checks = 0;
try {
  // A wide screen used to separate the index heading from its cards by hundreds of pixels.
  for (const lang of ["it", "en"]) {
    const projects = lang === "it" ? "progetti" : "projects";
    const page = await browser.newPage({ reducedMotion: "reduce" });
    try {
      for (const path of ["", projects + "/", "lab/", projects + "/commesse-posa/"]) {
        await page.goto(base + "/" + lang + "/" + path, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        for (const width of [1024, 1920, 2560]) {
          await page.setViewportSize({ width, height: Math.round(width * 9 / 16) });
          const errors = await page.evaluate(() => {
            const rect = el => el.getBoundingClientRect();
            const panel = rect(document.querySelector(".empv-glass-panel"));
            const errors = [];
            const nav = document.querySelector(".topbar-home .desktop-nav");
            if (nav) {
              const { left, right } = rect(nav);
              if (Math.abs(left + right - document.documentElement.clientWidth) > 2) errors.push("navigation centering");
              const cue = rect(document.querySelector(".scroll-cue"));
              const studio = rect(document.querySelector(".visual-studio-toggle"));
              if (studio.left < cue.right && studio.bottom > cue.top && studio.top < cue.bottom) errors.push("Customize covers projects link");
            }
            const tags = [...document.querySelectorAll(".detail-tags span")];
            for (let i = 1; i < tags.length; i++) {
              const prev = rect(tags[i - 1]), next = rect(tags[i]);
              if (next.top < prev.bottom && next.left - prev.right < 4) errors.push("missing tag spacing");
            }
            for (const selector of [".eyebrow", "h2", "p"]) {
              const pair = document.querySelectorAll(".detail-comparison article > " + selector);
              if (pair.length === 2 && Math.abs(rect(pair[0]).top - rect(pair[1]).top) > 1) errors.push("comparison " + selector);
            }
            for (const el of document.querySelectorAll(".notes-index-hero-inner, .detail-hero-inner, .detail-blocks, .process-context-link, .empv-card-grid, .contact-prompt-main, .faq-layout")) {
              const { left, right } = rect(el);
              if (Math.abs(left - panel.left) > 1 || Math.abs(right - panel.right) > 1) errors.push(el.className + " margins");
            }
            const cards = [...document.querySelectorAll(".empv-glass-card")];
            if (cards.length) {
              for (const el of document.querySelectorAll(".labs-head > p, .contact-prompt-main > p, .faq-list")) {
                if (Math.abs(rect(el).left - rect(cards[1]).left) > 1) errors.push(el.className + " second column");
              }
              for (let i = 1; i < cards.length; i += 2) {
                for (const el of cards[i].children) {
                  const peer = cards[i - 1].querySelector("." + el.className);
                  if (Math.abs(rect(el).top - rect(peer).top) > 1) errors.push(el.className + " in pair " + (i + 1) / 2);
                }
              }
            }
            return errors;
          });
          assert.deepEqual(errors, [], lang + "/" + path + " at " + width + "px: " + errors.join(", "));
        }
      }
    } finally { await page.close(); }
    console.log("PASS " + lang + " desktop alignment");
  }

  // Internal browsers must not load GA or send events, even with granted consent.
  {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    try {
      let loads = 0;
      await page.route("https://www.googletagmanager.com/**", route => {
        loads++;
        return route.fulfill({ contentType: "application/javascript", body: "" });
      });
      await page.addInitScript(() => {
        window.__qaAnalytics = [];
        window.gtag = (...args) => window.__qaAnalytics.push(args);
        localStorage.setItem("empv-analytics-consent", JSON.stringify({ version: 1, analytics: "granted" }));
      });
      for (const path of ["/it/?empv_internal=1", "/en/", "/it/"]) {
        await page.goto(base + path, { waitUntil: "networkidle" });
        assert.ok(!page.url().includes("empv_internal"), "Internal flag must not remain in URLs");
        assert.equal(await page.evaluate(() => localStorage.getItem("empv-internal-traffic")), "1");
        assert.equal(await page.evaluate(() => window.__qaAnalytics.filter(args => args[0] === "event").length), 0);
        assert.equal(loads, 0, "Internal traffic must not load Google Analytics");
      }
      await page.goto(base + "/it/?empv_internal=0", { waitUntil: "networkidle" });
      await page.waitForFunction(() => window.__qaAnalytics.some(args => args[0] === "event" && args[1] === "page_view"));
      assert.equal(await page.evaluate(() => localStorage.getItem("empv-internal-traffic")), null);
      assert.equal(loads, 1, "Normal analytics should resume after explicit opt-in to normal traffic with existing consent");
      console.log("PASS internal browser exclusion and restoration");
    } finally { await page.close(); }
  }
  // Verify contact-channel analytics on actual IT/EN consultation landing pages.
  // Stub Google transport: no real analytics data, calls or emails are sent by QA.
  for (const [lang, segment, placement] of [
    ["it", "consulenza-intelligenza-artificiale", "ai_consulting_bottom"],
    ["en", "ai-consulting", "ai_consulting_bottom"],
    ["it", "consulenza-ai-act", "ai_act_bottom"],
    ["en", "ai-act-consulting", "ai_act_bottom"],
  ]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    try {
      await page.route("https://www.googletagmanager.com/**", route => route.fulfill({ contentType: "application/javascript", body: "" }));
      await page.addInitScript(() => {
        window.__qaAnalytics = [];
        window.gtag = (...args) => window.__qaAnalytics.push(args);
        document.addEventListener("click", event => {
          if (event.target instanceof Element && event.target.closest("a")) event.preventDefault();
        }, true);
      });
      const path = "/" + lang + "/" + segment + "/";
      const response = await page.goto(base + path, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);
      const consent = page.locator(".empv-cookie-consent");
      const reject = consent.getByRole("button", { name: lang === "it" ? "Rifiuta" : "Reject", exact: true });
      const accept = consent.getByRole("button", { name: lang === "it" ? "Accetta analytics" : "Accept analytics", exact: true });
      await reject.waitFor();
      const clickChannel = async (selector) => {
        const link = page.locator(".empv-consultation .contact " + selector);
        assert.equal(await link.count(), 1);
        await link.evaluate(el => el.click());
      };
      const recorded = () => page.evaluate(() => window.__qaAnalytics.filter(args => args[0] === "event" && ["contact_click", "email_click", "phone_click", "whatsapp_click"].includes(args[1])));
      await clickChannel('a[href^="mailto:"]');
      assert.deepEqual(await recorded(), [], path + ": no contact tracking before consent");
      await reject.click();
      await clickChannel('a[href^="https://wa.me/"]');
      assert.deepEqual(await recorded(), [], path + ": no contact tracking after rejection");
      await page.evaluate(() => window.dispatchEvent(new Event("empv:open-cookie-settings")));
      await accept.click();
      await page.waitForFunction(() => window.__qaAnalytics.some(args => args[0] === "consent" && args[1] === "update" && args[2].analytics_storage === "granted"));
      for (const [selector, channel] of [['a[href^="mailto:"]', "email"], ['a[href^="tel:"]', "phone"], ['a[href^="https://wa.me/"]', "whatsapp"]]) {
        await page.evaluate(() => { window.__qaAnalytics.length = 0; });
        await clickChannel(selector);
        const events = await recorded();
        assert.deepEqual(events.map(args => args[1]), ["contact_click", channel + "_click"], path + ": exactly one aggregate and one channel event");
        for (const [, , params] of events) {
          assert.deepEqual(Object.keys(params).sort(), ["channel", "page_path", "page_title", "placement"]);
          assert.equal(params.channel, channel);
          assert.equal(params.placement, placement);
          assert.equal(params.page_path, path);
        }
      }
      await page.evaluate(() => window.dispatchEvent(new Event("empv:open-cookie-settings")));
      await reject.click();
      await page.waitForFunction(() => window.__qaAnalytics.some(args => args[0] === "consent" && args[1] === "update" && args[2].analytics_storage === "denied"));
      await page.evaluate(() => { window.__qaAnalytics.length = 0; });
      await clickChannel('a[href^="tel:"]');
      assert.deepEqual(await recorded(), [], path + ": revoking consent stops contact tracking");
      console.log("PASS contact analytics " + path);
    } finally { await page.close(); }
  }
  for (const lang of ["it", "en"]) {
    const segment = lang === "it" ? "cosa-facciamo" : "what-we-do";
    const servicePath = "/" + lang + "/" + segment + "/";
    for (const width of sizes) {
      const page = await browser.newPage({
        viewport: { width, height: 920 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", err => errors.push(err.message));
      const home = await page.goto(base + "/" + lang + "/", { waitUntil: "networkidle" });
      assert.equal(home.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert.equal((await page.locator(".hero .eyebrow").textContent()).trim(),"",lang+": Hero eyebrow removed");
      assert.equal(await page.locator(".global-pointer-glow,.empv-signal-probe").count(),0);
      assert.deepEqual(await page.locator("main > section").evaluateAll(nodes => nodes.map(n => n.classList.contains("contact-prompt") ? "contact" : n.id)), ["top", "people", "services", "contact", "technologies", "faq"], lang + "/" + width + ": homepage section order including contact");
      const contactPrompt = page.locator("main > .contact-prompt");
      assert.equal(await contactPrompt.count(), 1);
      assert.equal(await contactPrompt.locator("h2").innerText(), lang === "it" ? "Da quale processo partiamo?" : "Which process should we start with?");
      assert.equal(await contactPrompt.locator('a[href^="mailto:hello@empv.it"][data-contact-placement="home_projects"]').count(), 1);
      assert.equal(await contactPrompt.locator('a[href="https://wa.me/393792438705"][data-contact-placement="home_projects"]').count(), 1);
      const contactRects = await contactPrompt.locator(".contact-action").evaluateAll(nodes => nodes.map(n => { const r=n.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}; }));
      assert.ok(contactRects.length === 2 && contactRects.every(r => r.left >= -3 && r.right <= width + 3 && r.width > 0), lang + "/" + width + ": contact actions fit viewport");
      const desktopNav = page.locator(".desktop-nav");
      const serviceNav = desktopNav.locator('a[href="#services"]');
      const serviceLabel = lang === "it" ? "Cosa facciamo" : "What we do";
      assert.equal(await serviceNav.innerText(), serviceLabel);
      assert.equal(await desktopNav.locator("a").count(), 6);
      if (await desktopNav.isVisible()) {
        const navBounds = await page.evaluate(() => {
          const rect = s => { const r = document.querySelector(s).getBoundingClientRect(); return {left:r.left,right:r.right}; };
          return { logo:rect(".wordmark"), nav:rect(".desktop-nav"), actions:rect(".topbar-actions"), header:rect(".topbar") };
        });
        assert.ok(navBounds.nav.left >= navBounds.logo.right - 1 && navBounds.nav.right <= navBounds.actions.left + 1, lang + "/" + width + ": navigation overlap " + JSON.stringify(navBounds));
        await serviceNav.click();
        await page.waitForFunction(() => location.hash === "#services" && document.querySelector('.desktop-nav a[href="#services"]').classList.contains("is-active"));
        const serviceTop = await page.locator("#services").evaluate(el => el.getBoundingClientRect().top);
        assert.ok(serviceTop >= 0 && serviceTop < 220, lang + "/" + width + ": services anchor position " + serviceTop);
      }
      assert.equal(await page.locator("#services a.empv-glass-card").count(), 6, lang + "/" + width + ": services count");
      assert.equal(await page.locator("#work").count(),0,lang+": projects removed from home");
      const projectPath = "/" + lang + (lang === "it" ? "/progetti/" : "/projects/");
      assert.equal(await page.locator(".scroll-cue").getAttribute("href"),projectPath);
      assert.equal(await page.locator(".desktop-nav a[href$='"+projectPath+"']").count(),1);
      const network = page.locator("#technologies");
      assert.equal(await network.locator("h2").innerText(),lang==="it"?"Le tecnologie con cui lavoriamo.":"The technologies we work with.");
      assert.equal(await network.locator(".tech-node").count(),10);
      assert.equal(await network.locator(".tech-eyebrow,.tech-legend,.tech-details").count(),0);
      assert.equal(await network.locator(".tech-status").evaluate(el=>el.getBoundingClientRect().width),1);
      assert.equal(await network.locator(".tech-pause").evaluate(el=>el.getBoundingClientRect().width),1);
      const divider = await network.evaluate(el=>{
        const c=getComputedStyle(el),f=getComputedStyle(document.querySelector("#faq"));
        return {width:c.borderTopWidth,style:c.borderTopStyle,color:c.borderTopColor,faqWidth:f.borderTopWidth,faqStyle:f.borderTopStyle,faqColor:f.borderTopColor};
      });
      assert.equal(divider.width,"1px",lang+"/"+width+": CTA to technologies divider");
      assert.deepEqual([divider.width,divider.style,divider.color],[divider.faqWidth,divider.faqStyle,divider.faqColor],lang+"/"+width+": divider matches FAQ");
      const alignment=await page.evaluate(()=>{
        const sectionSelectors=["#people","#services",".contact-prompt","#technologies","#faq"];
        const sections=sectionSelectors.map(s=>{
          const el=document.querySelector(".site-shell > main > "+s),r=el.getBoundingClientRect(),c=getComputedStyle(el);
          return {id:s,left:r.left+parseFloat(c.paddingLeft),right:r.right-parseFloat(c.paddingRight),top:r.top,bottom:r.bottom,pt:parseFloat(c.paddingTop),pb:parseFloat(c.paddingBottom)};
        });
        const footer=document.querySelector(".site-shell > .empv-glass-footer"),panel=footer.querySelector(".empv-glass-panel").getBoundingClientRect();
        return {sections,footer:{left:panel.left,right:panel.right,pt:parseFloat(getComputedStyle(footer).paddingTop)},peopleBottom:getComputedStyle(document.querySelector("#people")).borderBottomWidth};
      });
      const first=alignment.sections[0];
      for(const row of alignment.sections){
        assert.ok(Math.abs(row.left-first.left)<=1&&Math.abs(row.right-first.right)<=1,lang+"/"+width+": uneven home gutters "+JSON.stringify(alignment));
        assert.ok(Math.abs(row.pt-first.pt)<=1&&Math.abs(row.pb-first.pb)<=1,lang+"/"+width+": uneven vertical section spacing "+JSON.stringify(alignment));
      }
      assert.ok(Math.abs(alignment.footer.left-first.left)<=1&&Math.abs(alignment.footer.right-first.right)<=1,lang+"/"+width+": footer alignment "+JSON.stringify(alignment));
      assert.ok(Math.abs(alignment.footer.pt-first.pt)<=1,lang+"/"+width+": footer spacing");
      assert.equal(alignment.peopleBottom,"0px");
      for(let i=1;i<alignment.sections.length;i++)assert.ok(Math.abs(alignment.sections[i].top-alignment.sections[i-1].bottom)<=1,lang+"/"+width+": unexpected gap or overlap");
      console.log("Homepage rhythm "+lang+"/"+width+" gutter="+first.left+" padding="+first.pt);
      assert.equal(await network.locator(".tech-hub svg path").count(),1);
      const techRects = await network.evaluate(el=>{
        const nodes=[...el.querySelectorAll(".tech-node,.tech-hub")].map(n=>{const r=n.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom};});
        return {nodes,beamAnimation:getComputedStyle(el.querySelector(".tech-beam")).animationName};
      });
      assert.equal(techRects.beamAnimation,"none",lang+": reduced motion honored");
      assert.ok(techRects.nodes.every(r=>r.left>=-2&&r.right<=width+2),lang+"/"+width+": logo clipping "+JSON.stringify(techRects));
      for(let i=0;i<techRects.nodes.length;i++)for(let j=i+1;j<techRects.nodes.length;j++){
        const a=techRects.nodes[i],b=techRects.nodes[j];
        assert.ok(a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1||b.bottom<=a.top+1,lang+"/"+width+": network node overlap "+i+"/"+j);
      }

      assert.equal(await page.locator("#services .empv-card-title").first().innerText(), lang === "it" ? "Consulenza AI e analisi dei processi" : "AI consulting & process assessment");
      assert.ok(await page.locator(".desktop-nav a[href$='/lab/']").count(), lang + "/" + width + ": AI Lab header");
      assert.equal(await page.locator("#services .empv-glass-card--lab").count(), 6, lang + "/" + width + ": retained Glass layout");
      assert.equal(await page.locator("#services .empv-card-meta").count(), 6, lang + "/" + width + ": service details");
      assert.equal(await page.locator("#services a[href*='" + servicePath + "#']").count(), 1, lang + "/" + width + ": real service links");
      const consultingPath = lang === "it" ? "/it/consulenza-intelligenza-artificiale/" : "/en/ai-consulting/";
      assert.equal(await page.locator("#services a[href$='" + consultingPath + "']").count(), 1);
      const aiPath = lang === "it" ? "/it/consulenza-ai-act/" : "/en/ai-act-consulting/";
      assert.equal(await page.locator("#services a[href$='" + aiPath + "']").count(), 1, lang + ": AI Act card link");
      const layout = await page.evaluate(() => ({
        viewport: window.innerWidth,
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        serviceCards: [...document.querySelectorAll("#services a.empv-glass-card")].map(node => {
          const r = node.getBoundingClientRect();
          return { left: r.left, right: r.right, width: r.width, height: r.height };
        }),
      }));
      assert.ok(layout.html <= width + 3 && layout.body <= width + 3, lang + "/" + width + ": horizontal overflow " + JSON.stringify(layout));
      for (const rect of layout.serviceCards) {
        assert.ok(rect.left >= -3 && rect.right <= width + 3 && rect.width > 200, lang + "/" + width + ": service card clipped " + JSON.stringify(rect));
      }
      const rejectAnalytics = page.locator(".empv-cookie-consent").getByRole("button", { name: lang === "it" ? "Rifiuta" : "Reject", exact: true });
      if (await rejectAnalytics.isVisible()) await rejectAnalytics.click();
      const mistral = network.locator('.tech-node').filter({hasText:"Mistral AI"});
      await mistral.click();
      assert.equal(await mistral.getAttribute("aria-pressed"),"true");
      assert.ok((await network.locator(".tech-status").textContent()).includes("Mistral AI"));
      await mistral.click();
      assert.equal(await mistral.getAttribute("aria-pressed"),"false");
      await network.scrollIntoViewIfNeeded();
      await page.screenshot({path:join(folder,lang+"-"+width+"-technologies.png")});
      const faq = page.locator("#faq");
      assert.equal(await faq.locator("details.faq-item").count(), 10, lang + "/" + width + ": FAQ count");
      for (const item of await faq.locator("details.faq-item").all()) {
        const summary = item.locator("summary");
        await summary.click();
        assert.ok(await item.locator(".faq-answer").isVisible(), lang + "/" + width + ": answer opens");
        assert.ok(await item.locator(".faq-answer a").isVisible(), lang + "/" + width + ": link visible");
        assert.ok(await item.locator(".faq-answer a").evaluate(node => getComputedStyle(node).textDecorationLine.includes("underline")), "FAQ link must be visually recognizable");
        const bounds = await item.evaluate(node => {
          const r = node.getBoundingClientRect();
          const texts = [...node.querySelectorAll(".faq-question, .faq-answer p, .faq-answer a")].flatMap(el => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return [...range.getClientRects()].filter(rect => rect.width > 0).map(rect => ({ left: rect.left, right: rect.right }));
          });
          const toggle = node.querySelector(".faq-toggle").getBoundingClientRect();
          return { left: r.left, right: r.right, scroll: node.scrollWidth, client: node.clientWidth, texts, toggle: {left: toggle.left, right: toggle.right} };
        });
        assert.ok(bounds.left >= -3 && bounds.right <= width + 3, lang + "/" + width + ": FAQ row outside viewport " + JSON.stringify(bounds));
        assert.ok(bounds.texts.length > 0 && bounds.texts.every(r => r.left >= bounds.left - 2 && r.right <= bounds.right + 2), lang + "/" + width + ": FAQ text clipping " + JSON.stringify(bounds));
        assert.ok(bounds.toggle.left >= -3 && bounds.toggle.right <= width + 3, lang + "/" + width + ": FAQ toggle clipping " + JSON.stringify(bounds));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), lang + "/" + width + ": open FAQ page overflow");
        await summary.click();
      }
      await faq.scrollIntoViewIfNeeded();
      await page.screenshot({path: join(folder, lang + "-" + width + "-faq-home.png")});
      await page.locator("#services").scrollIntoViewIfNeeded();
      await page.screenshot({ path: join(folder, lang + "-" + width + "-services-home.png") });

      const detail = await page.goto(base + servicePath, { waitUntil: "networkidle" });
      assert.equal(detail.status(), 200);
      assert.equal(await page.locator("main article.detail-block[id]").count(), 6, lang + "/" + width + ": detail sections");
      assert.equal(await page.locator("main h1").count(), 1, lang + "/" + width + ": detail H1");
      const detailLayout = await page.evaluate(() => ({ viewport: window.innerWidth, html: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
      assert.ok(detailLayout.html <= width + 3 && detailLayout.body <= width + 3, lang + "/" + width + ": detail overflow " + JSON.stringify(detailLayout));
      await page.screenshot({ path: join(folder, lang + "-" + width + "-services-detail.png") });
      assert.equal(await page.locator("main a[href$='" + aiPath + "']").count(), 1);
      assert.equal(await page.locator("main a[href$='" + consultingPath + "']").count(), 1);
      const consulting = await page.goto(base + consultingPath, {waitUntil:"networkidle"});
      assert.equal(consulting.status(),200);
      // Wait for the interactive page before checking the calculator and step count.
      await page.locator("#root > .detail-shell:not([data-prerendered]) #hours-result").waitFor({state:"attached"});
      assert.equal(await page.locator("main h1").count(),1);
      assert.equal(await page.locator("section[aria-labelledby='ai-consulting-steps'] .item").count(),4);
      assert.equal(await page.locator(".empv-consultation .dept").count(),6);
      assert.equal(await page.locator(".empv-consultation .intro a[href^='mailto:']").count(),1);
      assert.ok(await page.locator("section[aria-labelledby='ai-consulting-faq'] details").count() >= 5, lang + ": AI consulting dynamic FAQs");
      assert.equal(await page.locator("#calc-to-form").count(), 1, lang + ": ROI calculator CTA");
      assert.equal(await page.locator("form.quick-contact-form").count(), 1, lang + ": AI consulting quick contact form");
      assert.match(await page.locator("#ai-calculator .controls").evaluate(el=>getComputedStyle(el).backgroundImage),/linear-gradient/);
      assert.equal(await page.locator("#hours-result").innerText(),lang==="it"?"1.100":"1,100");
      await page.locator("#people").fill("20");
      assert.equal(await page.locator("#hours-result").innerText(),lang==="it"?"2.200":"2,200");
      await page.locator("#calc-reset").click();
      assert.equal(await page.locator("#hours-result").innerText(),lang==="it"?"1.100":"1,100");
      assert.equal(await page.locator("main a[href$='"+aiPath+"']").count(),1);
      assert.equal(await page.locator('a[hreflang="'+(lang==="it"?"en":"it")+'"]').count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3 && document.body.scrollWidth<=innerWidth+3),lang+"/"+width+": consulting overflow");
      const raw=await readFile(join(dist,consultingPath,"index.html"),"utf8");
      assert.ok(raw.includes('rel="canonical" href="https://empv.it'+consultingPath+'"'));
      assert.ok(raw.includes('hreflang="it"') && raw.includes('hreflang="en"'));
      assert.ok((await readFile(join(dist,"sitemap.xml"),"utf8")).includes("https://empv.it"+consultingPath));
      await page.screenshot({path:join(folder,lang+"-"+width+"-ai-consulting.png"),fullPage:true});
      for (const segment of lang==="it"?["sviluppo-software-su-misura","intelligenza-artificiale-locale-aziende","formazione-ai-aziendale"]:["custom-software-development","on-premise-ai-business","ai-training-businesses"]) {
        const response=await page.goto(base+"/"+lang+"/"+segment+"/",{waitUntil:"networkidle"});
        assert.equal(response.status(),200);
        assert.equal(await page.locator("main h1").count(),1);
        assert.equal(await page.locator("form.quick-contact-form").count(),1,lang+"/"+width+": "+segment+" quick contact form");
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3 && document.body.scrollWidth<=innerWidth+3),lang+"/"+width+": "+segment+" overflow");
        await page.screenshot({path:join(folder,lang+"-"+width+"-"+segment+".png"),fullPage:true});
      }
      const ai = await page.goto(base + aiPath, { waitUntil: "networkidle" });
      assert.equal(ai.status(), 200);
      await page.locator("#root > .detail-shell:not([data-prerendered]) #checklist").waitFor({state:"attached"});
      assert.equal(await page.locator("main h1").count(), 1);
      assert.equal(await page.locator("section[aria-labelledby='ai-act-steps'] .item").count(),6);
      assert.equal(await page.locator(".empv-consultation .intro a[href^='mailto:']").count(),1);
      assert.equal(await page.locator("#checklist input").count(),6);
      await page.locator("#checklist input").first().check();
      assert.ok((await page.locator("#check-text").innerText()).includes(lang==="it"?"mappatura degli utilizzi":"inventory of AI uses"));
      await page.locator("#check-reset").click();
      assert.equal(await page.locator("#checklist input:checked").count(),0);
      assert.ok(await page.locator("section[aria-labelledby='ai-act-faq'] details").count() >= 6, lang + ": AI Act dynamic FAQs");
      assert.equal(await page.locator("form.quick-contact-form").count(), 1, lang + ": AI Act quick contact form");
      const dossierImage=page.locator(".act-dossier-image");
      assert.equal(await dossierImage.count(),1);
      await dossierImage.scrollIntoViewIfNeeded();
      await dossierImage.evaluate(img=>img.decode());
      assert.ok(await dossierImage.evaluate(img=>img.complete && img.naturalWidth===1536 && img.naturalHeight===1024));
      assert.ok(await dossierImage.evaluate(img=>img.getBoundingClientRect().width<=img.closest("figure").getBoundingClientRect().width+1));
      assert.ok((await page.locator(".act-dossier figcaption").innerText()).includes(lang==="it"?"Esempio di dossier di assessment aziendale AI Act.":"Example of an AI Act business assessment dossier (Italian edition)."));
      assert.equal(await page.locator(".act-risk-level").count(),4);
      assert.ok(await page.locator(".act-dossier").isVisible());
      const actFaq=page.locator("section[aria-labelledby='ai-act-faq']");
      assert.ok(await actFaq.locator(".wrap").evaluate(el=>el.getBoundingClientRect().width<=1161));
      const firstFaq=actFaq.locator("details").first();
      await firstFaq.locator("summary").click();
      assert.equal(await firstFaq.evaluate(el=>el.open),true);
      await firstFaq.locator("summary").click();
      assert.equal(await firstFaq.evaluate(el=>el.open),false);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), lang + "/" + width + ": AI Act overflow");
      await page.screenshot({path: join(folder, lang + "-" + width + "-ai-act.png")});
      assert.deepEqual(errors, [], lang + "/" + width + ": runtime errors");
      await page.close();
      checks += 1;
      console.log("PASS " + lang + " " + width + "px homepage + services page");
    }
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    await page.goto(base + "/" + lang + "/", { waitUntil: "networkidle" });
    const menu = page.locator(".mobile-menu-toggle");
    const mobileState = await page.evaluate(() => {
      const el = document.querySelector(".mobile-menu-toggle");
      return {
        width: window.innerWidth,
        screenWidth: screen.width,
        viewportMeta: document.querySelector('meta[name="viewport"]')?.getAttribute("content"),
        hasToggle: Boolean(el),
        computedDisplay: el ? getComputedStyle(el).display : null,
        rootChildren: document.getElementById("root")?.children.length,
        scriptSrc: [...document.querySelectorAll('script[type="module"]')].map(el => el.getAttribute("src")),
      };
    });
    console.log("MOBILE DIAGNOSTICS " + lang + " " + JSON.stringify(mobileState));
    assert.ok(await menu.isVisible(), lang + ": touch mobile toggle must be visible");
    const cookie = await page.locator(".empv-cookie-consent").boundingBox();
    const heading = await page.locator(".hero h1").boundingBox();
    assert.ok(cookie.y + cookie.height < heading.y, lang + ": notice fits above the phone headline");
    await menu.click();
    await page.keyboard.press("Escape");
    await page.locator(".mobile-nav-panel").waitFor({ state: "hidden" });
    assert.ok(await menu.evaluate(button => button === document.activeElement), lang + ": Escape restores menu focus");
    await menu.click();
    assert.ok(await page.locator(".mobile-nav-panel a[href$='/lab/']").isVisible(), lang + ": AI Lab must remain accessible on mobile");
    const mobileNav = page.locator(".mobile-nav-panel");
    assert.equal(await mobileNav.locator("a").count(), 6);
    assert.equal(await mobileNav.locator('a[href="#services"] strong').innerText(), lang === "it" ? "Cosa facciamo" : "What we do");
    await mobileNav.locator('a[href="#services"]').click();
    await page.waitForFunction(() => location.hash === "#services");
    await mobileNav.waitFor({state:"hidden"});
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    await page.locator(".studio-shortcut").click();
    await page.locator("#visual-studio-panel").waitFor();
    assert.ok(await page.locator(".visual-studio-toggle").isHidden(), lang + ": no overlay on mobile services");
    await page.keyboard.press("Escape");
    await page.locator("#visual-studio-panel").waitFor({state:"hidden"});
    assert.ok(await page.locator("#services").evaluate(el => { const r=el.getBoundingClientRect(); return r.top >= 0 && r.top < 240; }), lang + ": mobile services anchor position");
    await page.goto(base + "/" + lang + (lang === "it" ? "/progetti/" : "/projects/"), { waitUntil: "networkidle" });
    assert.equal(await page.locator("main a.empv-glass-card").count(),4,lang+": projects index preserved");
    await page.goto(base + "/" + lang + "/lab/", { waitUntil: "networkidle" });
    assert.ok((await page.locator("body").innerText()).includes("System Twin"), lang + ": original AI Lab page available");
    assert.equal(await page.locator("#lab-faq details.faq-item").count(), 2, lang + ": moved Lab FAQs");
    await page.goto(base + "/" + lang + "/lab/local-ai/", { waitUntil: "networkidle" });
    assert.ok((await page.locator("body").innerText()).includes("Local AI"), lang + ": Lab detail available");
    await page.close();
    checks += 1;
  }
  const rootCases = [
    ["/", "/it/"],
    ["/?lang=en&bg=galaxy&palette=indigo", "/en/?bg=galaxy&palette=indigo"],
    ["/?project=commesse-posa&lang=en", "/en/projects/commesse-posa/"],
    ["/?notes=1", "/it/research-notes/"],
    ["/?palette=amber#services", "/it/?palette=amber#services"],
  ];
  for (const [from, expected] of rootCases) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base + from, { waitUntil: "networkidle" });
    const actual = new URL(page.url());
    const target = new URL(base + expected);
    assert.equal(actual.pathname + actual.search + actual.hash, target.pathname + target.search + target.hash,
      "Root redirect should preserve canonical route and allowed query/hash for " + from);
    assert.deepEqual(errors, [], "Root redirect has JavaScript errors for " + from);
    await page.close();
    console.log("PASS root redirect " + from + " -> " + expected);
  }

  // Exercise an actual fine pointer with motion enabled, not only reduced-motion fixtures.
  for (const lang of ["it","en"]) {
    const page=await browser.newPage({viewport:{width:1440,height:920},reducedMotion:"no-preference"});
    try {
      await page.goto(base+"/"+lang+"/",{waitUntil:"networkidle"});
      await page.mouse.move(640,350);
      const pointer=await page.evaluate(()=>({
        native:!document.documentElement.classList.contains("empv-custom-cursor-enabled"),
        cursor:getComputedStyle(document.body).cursor,
        glow:document.querySelectorAll(".global-pointer-glow,.empv-signal-probe").length,
        pointerVar:document.documentElement.style.getPropertyValue("--pointer-x"),
        glowVar:document.documentElement.style.getPropertyValue("--glow-opacity"),
        palette:document.documentElement.dataset.galaxyPalette,
        title:document.querySelector(".hero h1").textContent,
      }));
      assert.ok(pointer.native && pointer.cursor!=="none" && pointer.glow===0 && !pointer.pointerVar && !pointer.glowVar,lang+": native mouse "+JSON.stringify(pointer));
      assert.ok(pointer.palette,lang+": Customize palette remains");
      assert.ok(pointer.title.includes(lang==="it"?"La tua azienda.":"Your company."));
      await page.locator("#technologies").scrollIntoViewIfNeeded();
      const bounds=await page.locator(".tech-stage").boundingBox();
      await page.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);
      assert.equal(await page.locator("#technologies").evaluate(el=>el.style.getPropertyValue("--glow")),"");
      assert.equal(await page.locator("#technologies").evaluate(el=>getComputedStyle(el,"::before").content),"none");
      console.log("PASS native cursor and no page-following glow "+lang);
    } finally {await page.close();}
  }

  // Note 027 browser QA: reuse the existing CI browser fixture, without changing production UI.
  const noteSlugs = { it: "ai-locale-isolamento-agenti-server-inferenza", en: "local-ai-agent-isolation-inference-server" };
  for (const lang of ["it", "en"]) {
    const notePath = "/" + lang + "/research-notes/" + noteSlugs[lang] + "/";
    const raw = await readFile(join(dist, notePath, "index.html"), "utf8");
    const canonical = "https://empv.it" + notePath;
    assert.ok(raw.includes('rel="canonical" href="' + canonical + '"'), "Note 027 canonical " + lang);
    for (const locale of ["it", "en"]) {
      assert.ok(raw.includes('hreflang="' + locale + '" href="https://empv.it/' + locale + '/research-notes/' + noteSlugs[locale] + '/"'), "Note 027 hreflang " + locale);
    }
    const cardPath = "/social/research-notes/shared-inference-agent-isolation-" + lang + "-20261128a.png";
    assert.ok(raw.includes('property="og:image" content="https://empv.it' + cardPath + '"'), "Note 027 OG image " + lang);
    assert.ok(raw.includes('name="twitter:card" content="summary_large_image"'), "Note 027 X card");
    const png = await readFile(join(dist, cardPath));
    assert.equal(png.readUInt32BE(16), 1200, "Note 027 card width");
    assert.equal(png.readUInt32BE(20), 630, "Note 027 card height");
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 920 }, reducedMotion: "reduce" });
      try {
        const errors = [];
        page.on("pageerror", e => errors.push(e.message));
        const response = await page.goto(base + notePath, { waitUntil: "networkidle" });
        assert.equal(response.status(), 200);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator("main h1").count(), 1);
        assert.ok((await page.locator("main h1").innerText()).includes(lang === "it" ? "AI locale:" : "Local AI:"));
        assert.equal(await page.locator("main .research-note-block").count(), 4);
        assert.ok(await page.locator('main a[href*="lesswrong.com/posts/"]').count(), "Note 027 primary source link");
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), "Note 027 horizontal overflow " + lang + "/" + width);
        assert.deepEqual(errors, [], "Note 027 runtime errors");
        await page.screenshot({path: join(folder, lang + "-" + width + "-note-027.png"), fullPage: true});
        console.log("PASS Note 027 " + lang + " " + width + "px article, source, layout and metadata");
      } finally { await page.close(); }
    }
  }

  {
    // Note 028 browser QA: reuse the existing CI browser fixture, without changing production UI.
    const noteSlugs = { it: "anthropic-claude-migrazione-rust-verifica-software", en: "anthropic-claude-rust-migration-software-verification" };
    for (const lang of ["it", "en"]) {
      const notePath = "/" + lang + "/research-notes/" + noteSlugs[lang] + "/";
      const raw = await readFile(join(dist, notePath, "index.html"), "utf8");
      const canonical = "https://empv.it" + notePath;
      assert.ok(raw.includes('rel="canonical" href="' + canonical + '"'), "Note 028 canonical " + lang);
      for (const locale of ["it", "en"]) {
        assert.ok(raw.includes('hreflang="' + locale + '" href="https://empv.it/' + locale + '/research-notes/' + noteSlugs[locale] + '/"'), "Note 028 hreflang " + locale);
      }
      const cardPath = "/social/research-notes/anthropic-rust-api-verification-" + lang + "-20261130a.png";
      assert.ok(raw.includes('property="og:image" content="https://empv.it' + cardPath + '"'), "Note 028 OG image " + lang);
      assert.ok(raw.includes('name="twitter:card" content="summary_large_image"'), "Note 028 X card");
      const png = await readFile(join(dist, cardPath));
      assert.equal(png.readUInt32BE(16), 1200, "Note 028 card width");
      assert.equal(png.readUInt32BE(20), 630, "Note 028 card height");
      for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 920 }, reducedMotion: "reduce" });
        try {
          const errors = [];
          page.on("pageerror", e => errors.push(e.message));
          const response = await page.goto(base + notePath, { waitUntil: "networkidle" });
          assert.equal(response.status(), 200);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.ok((await page.locator("main h1").innerText()).includes("Anthropic:"));
          assert.equal(await page.locator("main .research-note-block").count(), 4);
          assert.ok(await page.locator('main a[href*="anthropic.com/research/migrating-api-to-rust"]').count(), "Note 028 primary source link");
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), "Note 028 horizontal overflow " + lang + "/" + width);
          assert.deepEqual(errors, [], "Note 028 runtime errors");
          await page.screenshot({path: join(folder, lang + "-" + width + "-note-028.png"), fullPage: true});
          console.log("PASS Note 028 " + lang + " " + width + "px article, source, layout and metadata");
        } finally { await page.close(); }
      }
    }

  }

  {
    // Note 029 browser QA: reuse the existing CI browser fixture, without changing production UI.
    const noteSlugs = { it: "dr-tulu-2-addestramento-agenti-ai-simulazione", en: "dr-tulu-2-ai-agent-training-simulation" };
    for (const lang of ["it", "en"]) {
      const notePath = "/" + lang + "/research-notes/" + noteSlugs[lang] + "/";
      const raw = await readFile(join(dist, notePath, "index.html"), "utf8");
      const canonical = "https://empv.it" + notePath;
      assert.ok(raw.includes('rel="canonical" href="' + canonical + '"'), "Note 029 canonical " + lang);
      for (const locale of ["it", "en"]) {
        assert.ok(raw.includes('hreflang="' + locale + '" href="https://empv.it/' + locale + '/research-notes/' + noteSlugs[locale] + '/"'), "Note 029 hreflang " + locale);
      }
      const cardPath = "/social/research-notes/dr-tulu-2-" + lang + "-20261202a.png";
      assert.ok(raw.includes('property="og:image" content="https://empv.it' + cardPath + '"'), "Note 029 OG image " + lang);
      assert.ok(raw.includes('name="twitter:card" content="summary_large_image"'), "Note 029 X card");
      const png = await readFile(join(dist, cardPath));
      assert.equal(png.readUInt32BE(16), 1200, "Note 029 card width");
      assert.equal(png.readUInt32BE(20), 630, "Note 029 card height");
      await writeFile(join(folder, lang + "-note-029-card.png"), png);
    for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 920 }, reducedMotion: "reduce" });
        try {
          const errors = [];
          page.on("pageerror", e => errors.push(e.message));
          const response = await page.goto(base + notePath, { waitUntil: "networkidle" });
          assert.equal(response.status(), 200);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.ok((await page.locator("main h1").innerText()).includes("DR Tulu 2:"));
          assert.equal(await page.locator("main .research-note-block").count(), 5);
          assert.ok(await page.locator('main a[href*="allenai.org/blog/dr-tulu2"]').count(), "Note 029 primary source link");
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), "Note 029 horizontal overflow " + lang + "/" + width);
          assert.deepEqual(errors, [], "Note 029 runtime errors");
          await page.screenshot({path: join(folder, lang + "-" + width + "-note-029.png"), fullPage: true});
          console.log("PASS Note 029 " + lang + " " + width + "px article, source, layout and metadata");
        } finally { await page.close(); }
      }
    }

  }

  {
    // Note 031 browser QA: reuse the existing CI browser fixture, without changing production UI.
    const noteSlugs = { it: "gemini-4-live-centralino-ai-tempi-costi", en: "gemini-4-live-voice-agents-latency-cost" };
    for (const lang of ["it", "en"]) {
      const notePath = "/" + lang + "/research-notes/" + noteSlugs[lang] + "/";
      const raw = await readFile(join(dist, notePath, "index.html"), "utf8");
      const canonical = "https://empv.it" + notePath;
      assert.ok(raw.includes('rel="canonical" href="' + canonical + '"'), "Note 031 canonical " + lang);
      for (const locale of ["it", "en"]) {
        assert.ok(raw.includes('hreflang="' + locale + '" href="https://empv.it/' + locale + '/research-notes/' + noteSlugs[locale] + '/"'), "Note 031 hreflang " + locale);
      }
      const cardPath = "/social/research-notes/gemini-4-live-" + lang + "-20261203a.png";
      assert.ok(raw.includes('property="og:image" content="https://empv.it' + cardPath + '"'), "Note 031 OG image " + lang);
      assert.ok(raw.includes('name="twitter:card" content="summary_large_image"'), "Note 031 X card");
      const png = await readFile(join(dist, cardPath));
      assert.equal(png.readUInt32BE(16), 1200, "Note 031 card width");
      assert.equal(png.readUInt32BE(20), 630, "Note 031 card height");
      await writeFile(join(folder, lang + "-note-031-card.png"), png);
      for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 920 }, reducedMotion: "reduce" });
        try {
          const errors = [];
          page.on("pageerror", e => errors.push(e.message));
          const response = await page.goto(base + notePath, { waitUntil: "networkidle" });
          assert.equal(response.status(), 200);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.ok((await page.locator("main h1").innerText()).includes("Gemini 4 Live:"));
          assert.equal(await page.locator("main .research-note-block").count(), 4);
          assert.ok(await page.locator('main a[href*="blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate"]').count(), "Note 031 primary source link");
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), "Note 031 horizontal overflow " + lang + "/" + width);
          assert.deepEqual(errors, [], "Note 031 runtime errors");
          await page.screenshot({path: join(folder, lang + "-" + width + "-note-031.png"), fullPage: true});
          console.log("PASS Note 031 " + lang + " " + width + "px article, source, layout and metadata");
        } finally { await page.close(); }
      }
    }

  }
  {
    // Note 032 browser QA: reuse the existing CI browser fixture, without changing production UI.
    const noteSlugs = { it: "tokedex-router-modelli-ai-costi", en: "tokedex-ai-model-routing-costs" };
    for (const lang of ["it", "en"]) {
      const notePath = "/" + lang + "/research-notes/" + noteSlugs[lang] + "/";
      const raw = await readFile(join(dist, notePath, "index.html"), "utf8");
      const canonical = "https://empv.it" + notePath;
      assert.ok(raw.includes('rel="canonical" href="' + canonical + '"'), "Note 032 canonical " + lang);
      for (const locale of ["it", "en"]) {
        assert.ok(raw.includes('hreflang="' + locale + '" href="https://empv.it/' + locale + '/research-notes/' + noteSlugs[locale] + '/"'), "Note 032 hreflang " + locale);
      }
      const cardPath = "/social/research-notes/tokedex-ai-model-routing-" + lang + "-20261203a.png";
      assert.ok(raw.includes('property="og:image" content="https://empv.it' + cardPath + '"'), "Note 032 OG image " + lang);
      assert.ok(raw.includes('name="twitter:card" content="summary_large_image"'), "Note 032 X card");
      const png = await readFile(join(dist, cardPath));
      assert.equal(png.readUInt32BE(16), 1200, "Note 032 card width");
      assert.equal(png.readUInt32BE(20), 630, "Note 032 card height");
      await writeFile(join(folder, lang + "-note-032-card.png"), png);
      for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 920 }, reducedMotion: "reduce" });
        try {
          const errors = [];
          page.on("pageerror", e => errors.push(e.message));
          const response = await page.goto(base + notePath, { waitUntil: "networkidle" });
          assert.equal(response.status(), 200);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.ok((await page.locator("main h1").innerText()).includes("Tokedex:"));
          assert.equal(await page.locator("main .research-note-block").count(), 4);
          assert.ok(await page.locator('main a[href*="tokedex.artificialanalysis.ai"]').count(), "Note 032 primary source link");
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3 && document.body.scrollWidth <= innerWidth + 3), "Note 032 horizontal overflow " + lang + "/" + width);
          assert.deepEqual(errors, [], "Note 032 runtime errors");
          await page.screenshot({path: join(folder, lang + "-" + width + "-note-032.png"), fullPage: true});
          console.log("PASS Note 032 " + lang + " " + width + "px article, source, layout and metadata");
        } finally { await page.close(); }
      }
    }

  }


  // Owner-approved Agent Mode A, with real generated documents and mobile access.
  for (const lang of ["it","en"]) {
    for (const width of [320,390,768,1440,1920]) {
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
      try {
        const errors=[];page.on("pageerror",e=>errors.push(e.message));
        await page.goto(base+"/"+lang+"/",{waitUntil:"domcontentloaded"});
        const selector=page.locator(".topbar-home .empv-mode-switch a").last();
        await selector.waitFor({state:"visible"});
        assert.equal(await selector.getAttribute("href"),"/agent/"+lang+"/");
        assert.ok(await selector.evaluate(el=>{const b=el.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth;}));
        await page.goto(base+"/agent/"+lang+"/",{waitUntil:"domcontentloaded"});
        await page.locator("#copy:enabled").waitFor();
        assert.match(await page.locator("#code").innerText(),/Canonical:/);
        await page.locator('[data-filter="notes"]').click();
        await page.locator("#copy:enabled").waitFor();
        assert.ok(await page.locator("#items .item").count()>0);
        await page.locator('[data-format="json"]').click();
        await page.locator("#copy:enabled").waitFor();
        const indexDoc=JSON.parse(await page.locator("#code").innerText());
        assert.equal(indexDoc.language,lang);
        assert.equal(indexDoc.type,"notesIndex","Research Notes filter includes its public index");
        const catalog=JSON.parse(await readFile(join(dist,"agent","index.json"),"utf8"));
        const article=catalog.pages.find(p=>p.language===lang&&p.type==="note");
        assert.ok(article,"A real published article must exist");
        await page.locator("#search").fill(article.title);
        await page.locator("#items .item").filter({has:page.getByText(article.title,{exact:true})}).click();
        await page.locator("#copy:enabled").waitFor();
        const doc=JSON.parse(await page.locator("#code").innerText());
        assert.equal(doc.language,lang);
        assert.equal(doc.type,"note");
        assert.equal(doc.url,article.url);
        assert.equal(await page.locator("#source").getAttribute("href"),new URL(article.url).pathname);
        await page.locator('[data-format="md"]').click();
        await page.locator("#copy:enabled").waitFor();
        assert.ok((await page.locator("#code").innerText()).includes("Canonical: "+article.url));
        await page.screenshot({path:join(folder,lang+"-"+width+"-agent-document.png"),fullPage:true});
        await page.locator("#search").fill("zzzz-no-match-98765");
        assert.equal(await page.locator("#items .item").count(),0);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3));
        assert.deepEqual(errors,[]);
        await page.screenshot({path:join(folder,lang+"-"+width+"-agent-mode.png"),fullPage:true});
      }finally{await page.close();}
    }
  }
  console.log("PASS Agent Mode IT/EN responsive and real catalog checks");

  console.log("PASS services browser QA: " + checks + " viewport/language and mobile checks, screenshots in " + folder);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
