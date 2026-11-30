import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const read = (path) => readFile(new URL("../dist/" + path, import.meta.url), "utf8");
const slugs = [
  "empv-discovery",
  "software-su-misura",
  "automazioni-integrazioni",
  "ai-per-le-aziende",
  "ai-locale-privata",
];

const [itHome, enHome, itServices, enServices, itLab, enLab, itProcess, enProcess, sitemap, llms] = await Promise.all([
  read("it/index.html"),
  read("en/index.html"),
  read("it/cosa-facciamo/index.html"),
  read("en/what-we-do/index.html"),
  read("it/lab/index.html"),
  read("en/lab/index.html"),
  read("it/automazione-processi-aziendali/index.html"),
  read("en/business-process-automation/index.html"),
  read("sitemap.xml"),
  read("llms.txt"),
]);

const expectedServicesSeo = {
  "it": {
    "title": "Software su misura, automazioni e AI a Bergamo | EMPV",
    "description": "Software gestionali su misura e integrazioni per aziende a Bergamo. EMPV analizza i processi e valuta automazioni, AI applicata e AI locale quando servono."
  },
  "en": {
    "title": "Custom software, automation and AI in Bergamo | EMPV",
    "description": "Custom software and integrations for businesses in Bergamo. EMPV maps workflows and evaluates automation, applied AI and local AI when useful."
  }
};

for (const [lang, home, page, segment, lab] of [
  ["it", itHome, itServices, "cosa-facciamo", itLab],
  ["en", enHome, enServices, "what-we-do", enLab],
]) {
  assert.match(home, /id="services"/, lang + ": services section missing from homepage");
  assert.match(home, /class="lab-list empv-card-grid"/, lang + ": approved Glass layout missing");
  assert.match(home, new RegExp('href="[^"]+/' + lang + '/lab/"'), lang + ": AI Lab must remain in header");
  assert.doesNotMatch(home, /class="empv-card-title">(?:System Twin|Opportunity Engine|Trustworthy Reasoning)<\/h3>/, lang + ": AI Lab card remains on homepage");
  assert.match(page, /data-prerendered="true"/, lang + ": services page is not prerendered");
  const seo = expectedServicesSeo[lang];
  assert.ok(page.includes("<title>" + seo.title + "</title>"), lang + ": commercial title not prerendered");
  assert.ok(page.includes('name="description" content="' + seo.description + '"'), lang + ": commercial description not prerendered");

  assert.match(page, /"@type":"CollectionPage"/, lang + ": services CollectionPage missing");
  assert.equal((page.match(/"@type":"Service"/g) || []).length, 6, lang + ": expected six structured services");

  for (const slug of slugs) {
    if (!["empv-discovery","software-su-misura","ai-locale-privata","automazioni-integrazioni"].includes(slug)) assert.ok(home.includes("/" + lang + "/" + segment + "/#" + slug), lang + ": missing card link " + slug);
    assert.ok(page.includes('id="' + slug + '"'), lang + ": missing service anchor " + slug);
  }
  for (const [slug,segment] of Object.entries(lang==="it"?{software:"sviluppo-software-su-misura","local-ai":"intelligenza-artificiale-locale-aziende",training:"formazione-ai-aziendale"}:{software:"custom-software-development","local-ai":"on-premise-ai-business",training:"ai-training-businesses"})) {
    const path=lang+"/"+segment+"/",html=await read(path+"index.html");
    assert.ok(page.includes("/"+path),lang+": commercial services link "+slug);
    if(slug!=="training") assert.ok(home.includes("/"+path),lang+": homepage commercial link "+slug);
    assert.ok(sitemap.includes("/"+path));
    assert.match(html,/data-prerendered="true"/);
    assert.match(html,/"@type":"Service"/);
    assert.match(html,/mailto:hello@empv\.it/);
  }
  assert.ok(home.includes(lang==="it"?"/it/automazione-processi-aziendali/":"/en/business-process-automation/"));
  const consultingPath = lang === "it" ? "it/consulenza-intelligenza-artificiale/" : "en/ai-consulting/";
  const consulting = await read(consultingPath + "index.html");
  assert.ok(home.includes("/" + consultingPath), lang + ": consulting card link");
  assert.ok(page.includes("/" + consultingPath), lang + ": consulting contextual link");
  assert.match(consulting, /data-prerendered="true"/);
  assert.match(consulting, /id="ai-consulting-steps"/);
  assert.match(consulting, /id="ai-consulting-faq"/);
  assert.match(consulting, /id="ai-calculator"/);
  assert.match(consulting, /id="hours-result"/);
  assert.match(consulting, /data-contact-placement="ai_consulting_hero"/);
  assert.match(consulting, /"@type":"Service"/);
  assert.ok(sitemap.includes("/" + consultingPath));
  assert.ok(llms.includes("/" + consultingPath));
  assert.ok(consulting.includes('hreflang="it"') && consulting.includes('hreflang="en"'));
  const aiPath = lang === "it" ? "it/consulenza-ai-act/" : "en/ai-act-consulting/";
  const aiPage = await read(aiPath + "index.html");
  assert.ok(consulting.includes("/" + aiPath), lang + ": consulting link to AI Act");
  assert.ok(home.includes("/" + aiPath), lang + ": AI Act card link missing");
  assert.ok(page.includes('id="consulenza-ai-act"'), lang + ": AI Act service anchor missing");
  assert.ok(page.includes("/" + aiPath), lang + ": AI Act contextual link missing");
  assert.match(aiPage, /data-prerendered="true"/);
  assert.match(aiPage, /id="ai-act-steps"/);
  assert.match(aiPage, /id="ai-act-faq"/);
  assert.match(aiPage, /id="act-assessment"/);
  assert.match(aiPage, /class="act-dossier"/);
  assert.match(aiPage, /src="[^"]*\/images\/ai-act-assessment-dossier-empv\.webp"/);
  assert.match(aiPage, /loading="lazy"/);
  assert.ok(aiPage.includes(lang === "it" ? "Esempio di dossier di assessment aziendale AI Act." : "Example of an AI Act business assessment dossier (Italian edition)."));
  assert.ok(consulting.includes(lang === "it" ? "Stima del valore del tempo recuperabile su 220 giorni lavorativi" : "Estimated value of recoverable time over 220 working days"));
  assert.match(aiPage, /id="act-risk-title"/);
  assert.match(aiPage, /data-contact-placement="ai_act_hero"/);
  assert.match(aiPage, /digital-strategy\.ec\.europa\.eu/);
  assert.match(aiPage, /"@type":"Service"/);
  assert.ok(sitemap.includes("/" + aiPath));
  assert.ok(llms.includes("/" + aiPath));
  const portfolioPath = lang === "it" ? "progetti" : "projects";
  for (const slug of ["commesse-posa", "psicologia-operations", "pet-resort-operations", "richieste-preventivi"]) {
    assert.ok(page.includes("/" + lang + "/" + portfolioPath + "/" + slug + "/"), lang + ": missing contextual project link " + slug);
  }
  assert.match(page, /id="services-evidence-title"/, lang + ": evidence section missing");
  assert.match(lab, /System Twin/, lang + ": existing AI Lab page changed unexpectedly");
}

assert.match(itHome, /Consulenza AI e analisi dei processi/, "IT consulting card missing");
assert.match(enHome, /Custom software/, "EN software card missing");
assert.match(itServices, /href="[^"]+\/it\/automazione-processi-aziendali\/"/, "IT related process link missing");
assert.match(enServices, /href="[^"]+\/en\/business-process-automation\/"/, "EN related process link missing");
assert.match(itProcess, /href="[^"]+\/it\/cosa-facciamo\/"/, "IT reciprocal services link missing");
assert.match(enProcess, /href="[^"]+\/en\/what-we-do\/"/, "EN reciprocal services link missing");
assert.match(itProcess, /Vedi anche i servizi software e automazioni EMPV\./, "IT process link copy missing");
assert.match(enProcess, /See also EMPV software and automation services\./, "EN process link copy missing");
assert.match(sitemap, /\/it\/cosa-facciamo\//, "Italian services missing from sitemap");
assert.match(sitemap, /\/en\/what-we-do\//, "English services missing from sitemap");
assert.match(llms, /Consulenza AI e analisi dei processi/, "Consulting service missing from llms.txt");
for (const [lang, home] of [["it", itHome], ["en", enHome]]) {
  assert.ok(home.includes("https://empv.it/empv-logo-192.png") || home.includes("/empv-logo-192.png"),
    lang + ": Organization logo not referenced");
}
const logo = await sharp(await readFile(new URL("../dist/empv-logo-192.png", import.meta.url))).metadata();
assert.equal(logo.width, 192, "Organization logo width");
assert.equal(logo.height, 192, "Organization logo height");
assert.equal(logo.format, "png", "Organization logo encoding");

console.log("Services SEO regression checks: IT/EN homepage, Glass cards, links, AI Lab preservation, static routes, JSON-LD, sitemap and llms.txt — PASS");

for (const [lang, home, lab] of [["it", itHome, itLab], ["en", enHome, enLab]]) {
  const section = home.match(/<section class="faq section-pad" id="faq">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, lang + ": FAQ section missing");
  const questions = [...section.matchAll(/<span class="faq-question">([\s\S]*?)<\/span>/g)].map(m => m[1]);
  assert.equal(questions.length, 10, lang + ": ten commercial FAQ questions");
  assert.equal((section.match(/class="faq-answer"/g) || []).length, 10);
  const links = [...section.matchAll(/<a href="([^"]+)">/g)].map(m => m[1]);
  assert.equal(links.length, 10, lang + ": contextual FAQ links");
  for (const href of links) {
    const [path, fragment] = href.split("#");
    const localized = path.slice(path.indexOf("/" + lang + "/") + 1);
    assert.ok(localized.startsWith(lang + "/"), lang + ": localized FAQ link " + href);
    const target = await read(localized + "index.html");
    if (fragment) assert.ok(target.includes('id="' + fragment + '"'), "Missing FAQ target: " + href);
  }
  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const faq = graph.find(node => node["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, 10, lang + ": structured FAQ parity");
  assert.equal(new Set(faq.mainEntity.map(q => q.name)).size, 10, lang + ": duplicate FAQ");
  for (const q of faq.mainEntity) {
    const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
    const normalized = s => s.replace(/&#(?:39|x27);|&apos;/gi, "'");
    assert.ok(questions.some(text => normalized(text) === normalized(escape(q.name))), lang + ": question markup/JSON-LD parity");
    assert.ok(normalized(section).includes(normalized(escape(q.acceptedAnswer.text))), lang + ": answer markup/JSON-LD parity");
  }
  const labSection = lab.match(/<section class="faq section-pad" id="lab-faq">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(labSection, lang + ": moved lab FAQ section missing");
  assert.equal((labSection.match(/class="faq-item"/g) || []).length, 2, lang + ": preserved lab FAQ");
  assert.doesNotMatch(section, /startup\?|startups\?|partnership o investimenti\?|partnerships or investment\?/i);
}
console.log("FAQ static checks PASS: 10 questions, answer parity, 10 localized links and 2 preserved AI Lab FAQs per language.");

for (const [lang, home] of [["it", itHome], ["en", enHome]]) {
  const hero = home.match(/<section class="hero" id="top">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(hero,lang+": prerendered Hero preserved");
  assert.doesNotMatch(home,/empv-custom-cursor-enabled|empv-signal-probe|global-pointer-glow/,lang+": no custom cursor bootstrap or global glow");
  assert.doesNotMatch(hero,/Enrico Peruffo × Michele Valleri|heroEyebrow/);
  assert.match(hero,/class="eyebrow" aria-hidden="true">&nbsp;<\/div>/);
  const sectionOrder = [...home.matchAll(/<section class="[^"]+" id="(top|people|services|work|technologies|faq)"(?: [^>]*)?>/g)].map(m => m[1]);
  assert.deepEqual(sectionOrder, ["top", "people", "services", "technologies", "faq"], lang + ": homepage section order");
  const contactMarker = '<section class="contact-prompt section-pad">';
  assert.equal(home.split(contactMarker).length - 1, 1, lang + ": a single homepage contact prompt");
  assert.ok(home.indexOf('id="services"') < home.indexOf(contactMarker) && home.indexOf(contactMarker) < home.indexOf('id="technologies"'), lang + ": contact prompt before technologies");
  const contact = home.split(contactMarker)[1].split("</section>")[0];
  assert.ok(contact.includes(lang === "it" ? "Da quale processo partiamo?" : "Which process should we start with?"));
  assert.match(contact, /mailto:hello@empv\.it/);
  assert.match(contact, /https:\/\/wa\.me\/393792438705/);
  const nav = home.match(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, lang + ": prerendered navigation");
  const items = [...nav.matchAll(/<a href="([^"]+)"><span>([^<]+)<\/span><\/a>/g)].map(m => [m[1], m[2]]);
  assert.equal(items.length, 6, lang + ": six navigation entries");
  assert.deepEqual(items.slice(0, 2), [["#people", lang === "it" ? "Chi siamo" : "Who we are"], ["#services", lang === "it" ? "Cosa facciamo" : "What we do"]]);
  assert.match(items[2][0], lang === "it" ? /\/it\/progetti\/$/ : /\/en\/projects\/$/);
  assert.match(items[3][0], /\/lab\/$/);
  assert.equal(items[4][0], "#faq");
  assert.match(items[5][0], /\/research-notes\/$/);
  assert.ok(home.includes(lang === "it" ? "01 / Cosa facciamo" : "01 / What we do"));
  assert.ok(!home.includes('id="work"'), lang + ": no homepage projects grid");
  const section = home.match(/<section class="technology-network section-pad"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, lang + ": static technologies section");
  assert.ok(section.includes(lang === "it" ? "Le tecnologie con cui lavoriamo." : "The technologies we work with."));
  assert.equal((section.match(/class="tech-node"/g)||[]).length,10);
  for (const brand of ["OpenAI","Anthropic","Gemini","Python","Docker","NVIDIA","n8n","WhatsApp","Mistral AI","Hostinger"]) assert.ok(section.includes('class="tech-label">'+brand+"</span>"),lang+": "+brand);
  assert.match(section,/class="tech-hub"/);
  assert.doesNotMatch(section,/Frappe|GitHub/);
  assert.doesNotMatch(section,/tech-eyebrow|tech-legend|tech-details|EMPV \/ (?:TECNOLOGIE|TECHNOLOGIES)/);
  assert.match(section,/class="tech-status" role="status"/);
  assert.match(section,/class="tech-pause"/);
  const projects = await read(lang + (lang === "it" ? "/progetti/" : "/projects/") + "index.html");
  assert.equal((projects.match(/class="empv-glass-card empv-glass-card--project"/g)||[]).length,4,lang+": preserved projects index");

}
console.log("Homepage order and services navigation IT/EN — PASS");
