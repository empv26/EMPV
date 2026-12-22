import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { extractPublicPage } from "./agent-export.mjs";

const origin = process.env.SEO_CHECK_ORIGIN || "https://empv.it";
const read = path => readFile(new URL("../dist/" + path, import.meta.url), "utf8");
const fixture = extractPublicPage('<header>IGNORE_HEADER</header><main><h1>AI &amp; lavoro</h1><p>Fonte: <a href="/it/fonte/">documento</a>.</p><details><summary>Domanda?</summary><p>Risposta.</p></details><div aria-hidden="true">IGNORE_HIDDEN</div><svg><text>IGNORE_SVG</text></svg><a href="javascript:alert(1)">Unsafe</a></main><footer>IGNORE_FOOTER</footer>', origin + "/it/");
assert.match(fixture.markdown, /# AI & lavoro/);
assert.ok(fixture.markdown.includes("[documento](<" + origin + "/it/fonte/>)"));
assert.match(fixture.markdown, /Risposta\./);
assert.doesNotMatch(fixture.markdown, /IGNORE_|javascript:/);
assert.equal(fixture.links.length, 1);
const card = extractPublicPage(
  '<main><h1>EMPV</h1><a href="/it/lab/"><div><h2>AI Lab</h2><p>Una sola descrizione.</p></div></a>' +
  '<button>IGNORE_CONTROL</button><button class="tech-node" aria-label="Python — Sviluppo">Python</button>' +
  '<button class="tech-node" aria-hidden="true" aria-label="IGNORE_HIDDEN"></button></main>', origin + "/it/"
);
assert.equal(card.markdown.split("Una sola descrizione.").length, 2);
assert.ok(card.markdown.includes("## [AI Lab](<" + origin + "/it/lab/>)"));
assert.deepEqual(card.links, [{ url: origin + "/it/lab/", label: "AI Lab" }]);
assert.match(card.markdown, /- Python — Sviluppo/);
assert.doesNotMatch(card.markdown, /IGNORE_/);

const index = JSON.parse(await read("agent/index.json"));
assert.equal(index.schemaVersion, 1);
assert.equal(index.siteUrl, origin);
const sitemap = await read("sitemap.xml");
const lastmod = new Map([...sitemap.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)].map(m => [m[1], m[2]]));
const canonicalUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).filter(url => url !== origin + "/presentazione/");
assert.deepEqual(index.pages.map(p => p.url).sort(), canonicalUrls.sort());
assert.equal(new Set(index.pages.map(p => p.url)).size, index.pages.length);
assert.ok((await read("llms.txt")).includes(origin + "/agent/index.json"));
assert.ok((await read("llms.txt")).includes("https://mcp.empv.it/mcp"));
for (const lang of ["it", "en"]) {
  const modeHtml = await read("agent/" + lang + "/index.html");
  assert.ok(modeHtml.includes("https://mcp.empv.it/mcp"), lang + ": Agent Mode missing MCP endpoint");
  for (const tool of ["get_company", "get_services", "search_projects", "search_research", "search_public_content", "get_document"]) {
    assert.ok(modeHtml.includes(tool), lang + ": Agent Mode missing MCP tool " + tool);
  }
}
for (const page of index.pages) {
  assert.ok(["it","en"].includes(page.language));
  assert.ok(page.title && page.description);
  assert.ok(!page.url.includes("/privacy/") && !page.url.includes("/cookie-storage/") && !page.url.includes("/legal-notice/"));
  const md = await read(page.markdownUrl.slice(origin.length + 1));
  const json = JSON.parse(await read(page.jsonUrl.slice(origin.length + 1)));
  assert.equal(json.url, page.url);
  assert.equal(json.language, page.language);
  assert.equal(json.type, page.type);
  assert.equal(json.updated, page.updated);
  if (page.updated) {
    assert.equal(page.updated, lastmod.get(page.url), page.url + " sitemap date");
    assert.ok(md.includes("\nLast updated: " + page.updated + "\n"));
  }
  if (page.type === "home") {
    assert.doesNotMatch(json.markdown, /[.!?],\p{Lu}/u);
    assert.equal((json.markdown.match(/^- .+ — .+$/gm) ?? []).length, 10, page.language + " tech labels");
    assert.equal((json.markdown.match(/^### \[.+\]\(<https?:/gm) ?? []).length, 6, page.language + " linked services");
  }
  assert.ok(md.startsWith("Canonical: " + page.url + "\n"));
  assert.ok(md.includes(json.markdown));
  const html = await read(new URL(page.url).pathname.slice(1) + "index.html");
  assert.ok(html.includes('rel="canonical" href="' + page.url + '"'));
  assert.equal(json.markdown, extractPublicPage(html, page.url).markdown);
  assert.ok(json.links.every(link => /^(https?:|mailto:|tel:)/.test(link.url)));
}
for (const lang of ["it","en"]) {
  const entries = index.pages.filter(p => p.language === lang);
  for (const type of ["home","project","lab","servicesPage","note","aiConsultingPage","aiActPage","commercial"]) {
    assert.ok(entries.some(p => p.type === type), lang + ": missing " + type);
  }
  const notes = entries.filter(p => p.type === "note");
  assert.ok(notes.every(p => p.updated), lang + ": missing note date");
  assert.ok((await Promise.all(notes.map(async p => JSON.parse(await read(p.jsonUrl.slice(origin.length + 1)))))).some(p => p.links.some(l => /^https?:/.test(l.url) && !l.url.startsWith(origin))), lang + ": external source links missing");
}
console.log("Agent-ready export checks PASS: public route coverage, content parity, links and bilingual metadata.");
