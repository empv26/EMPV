import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = process.env.SEO_CHECK_ORIGIN || "https://empv.it";
const read = (path) => readFile(new URL("../dist/" + path, import.meta.url), "utf8");

const root = await read("index.html");
const fallback = await read("404.html");
const italianHome = await read("it/index.html");
const englishHome = await read("en/index.html");
assert.match(root, /http-equiv="refresh" content="0; url=\/it\/"/, "Root must redirect immediately to Italian canonical");
assert.match(root, /rel="canonical" href="https:\/\/empv\.it\/it\/"/, "Root must consolidate to Italian canonical");
assert.match(root, /location\.replace\(/, "Root should preserve existing legacy query URLs");
assert.match(root, /google-site-verification/, "Root must retain Google verification");
assert.doesNotMatch(root, /class="hero"/, "Root must not render a second copy of the homepage");
assert.notEqual(root.match(/<title>(.*?)<\/title>/)?.[1], italianHome.match(/<title>(.*?)<\/title>/)?.[1],
  "Root must not share title with the real homepage");
assert.match(fallback, /data-prerendered="true"/, "404 fallback must preserve the React/static app");
assert.match(italianHome, /Consulenza AI e analisi dei processi/, "Italian consulting card must remain intact");
assert.match(englishHome, /Custom software/, "English homepage must remain intact");
const officialIdentitySources = [
  "https://www.linkedin.com/company/emp26/",
  "https://x.com/EMPV26",
  "https://github.com/empv26",
];
for (const source of officialIdentitySources) {
  assert.ok(italianHome.includes(JSON.stringify(source)), "Organization sameAs missing official profile: " + source);
  assert.ok(englishHome.includes(JSON.stringify(source)), "English Organization sameAs missing official profile: " + source);
}


const robots = await read("robots.txt");
const sitemap = await read("sitemap.xml");
const pairs = [
  ["/it/sviluppo-software-su-misura/","/en/custom-software-development/"],
  ["/it/intelligenza-artificiale-locale-aziende/","/en/on-premise-ai-business/"],
  ["/it/formazione-ai-aziendale/","/en/ai-training-businesses/"],
  ["/it/", "/en/"],
  ["/it/cosa-facciamo/", "/en/what-we-do/"],
  ["/it/consulenza-ai-act/", "/en/ai-act-consulting/"],
  ["/it/consulenza-intelligenza-artificiale/", "/en/ai-consulting/"],
  ["/it/automazione-processi-aziendali/", "/en/business-process-automation/"],
  ["/it/progetti/", "/en/projects/"],
  ["/it/lab/", "/en/lab/"],
  ["/it/research-notes/", "/en/research-notes/"],
];

function groupFor(agent) {
  const groups = robots.split(/\n\s*\n/).map(group => group.split(/\r?\n/).map(line => line.trim()));
  const exact = groups.find(lines => lines.some(line => line.toLowerCase() === "user-agent: " + agent.toLowerCase()));
  return exact || groups.find(lines => lines.some(line => line.toLowerCase() === "user-agent: *"));
}

for (const agent of ["OAI-SearchBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Googlebot", "Bingbot"]) {
  const group = groupFor(agent);
  assert.ok(group, "No applicable robots.txt group for " + agent);
  assert.ok(group.some(line => /^allow:\s*\/$/i.test(line)), "Root is not allowed for " + agent);
  assert.ok(!group.some(line => /^disallow:\s*\/$/i.test(line)), "Root disallowed for " + agent);
}
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"), "Sitemap points to wrong site origin");

for (const [it, en] of pairs) {
  for (const [path, lang] of [[it, "it"], [en, "en"]]) {
    const html = await read(path.replace(/^\//, "") + "index.html");
    const url = origin + path;
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), path + ": wrong canonical");
    assert.ok(html.includes('hreflang="it" href="' + origin + it + '"'), path + ": missing Italian alternate");
    assert.ok(html.includes('hreflang="en" href="' + origin + en + '"'), path + ": missing English alternate");
    assert.ok(html.includes('name="robots" content="index,follow'), path + ": indexability meta missing");
    assert.ok(html.includes('data-prerendered="true"'), path + ": text prerender missing");
    assert.ok(html.includes('"@type":"WebPage"'), path + ": WebPage JSON-LD missing");
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"), path + ": sitemap missing page");
    assert.ok(sitemap.includes('hreflang="' + lang + '" href="' + url + '"'), path + ": sitemap locale link missing");
  }
}

// Every archive page has unique metadata, including after future publications.
for (const lang of ["it", "en"]) {
  const descriptions = new Set();
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!match[1].startsWith(origin + "/")) continue;
    const path = match[1].slice(origin.length + 1);
    if (!new RegExp("^" + lang + "/research-notes/(?:page/\\d+/)?$").test(path)) continue;
    const html = await read(path + "index.html");
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description, path + ": missing archive description");
    assert.ok(!descriptions.has(description), path + ": duplicate archive description");
    descriptions.add(description);
  }
  assert.ok(descriptions.size > 1, lang + ": paginated archive not checked");
}
const llms = await read("llms.txt");
for (const path of ["/it/formazione-ai-aziendale/", "/en/ai-training-businesses/"]) {
  assert.ok(llms.includes(origin + path), path + ": absent from llms.txt");
}
for (const path of ["it/progetti/", "en/projects/", "it/lab/", "en/lab/"]) {
  const html = await read(path + "index.html");
  assert.match(html, /<h2 class="empv-card-title">/, path + ": card heading must be H2");
  assert.doesNotMatch(html, /<h3 class="empv-card-title">/, path + ": skipped card heading");
}
for (const [it,en] of pairs.slice(0,3)) {
  for (const path of [it,en]) {
    const html = await read(path.slice(1) + "index.html");
    assert.ok(html.includes('"@type":"Service"'), path + ": missing Service structured data");
  }
}

// Contextual article links must exist in the actual static HTML (not only React).
for (const [source, target] of [
  ["it/research-notes/inkling-2-mini-modello-ai-locale-looped-transformer/", "/it/intelligenza-artificiale-locale-aziende/"],
  ["en/research-notes/inkling-2-mini-local-ai-looped-transformer/", "/en/on-premise-ai-business/"],
  ["it/research-notes/qwen4-35b-a3b-ai-locale-requisiti-memoria/", "/it/intelligenza-artificiale-locale-aziende/"],
  ["en/research-notes/qwen4-35b-a3b-local-ai-memory-requirements/", "/en/on-premise-ai-business/"],
  ["it/research-notes/rapportini-cantiere-digitali/", "/it/sviluppo-software-su-misura/"],
  ["en/research-notes/digital-field-service-reports/", "/en/custom-software-development/"],
  ["it/research-notes/collegare-chatgpt-gestionale-api-mcp/", "/it/sviluppo-software-su-misura/"],
  ["en/research-notes/connect-chatgpt-erp-api-mcp/", "/en/custom-software-development/"],
  ["it/research-notes/integrare-gestionale-senza-sostituirlo/", "/it/sviluppo-software-su-misura/"],
  ["en/research-notes/integrating-an-erp-without-replacing-it/", "/en/custom-software-development/"],
  ["it/research-notes/commesse-basso-margine-controllo-costi-variazioni/", "/it/automazione-processi-aziendali/"],
  ["en/research-notes/low-margin-jobs-track-costs-changes/", "/en/business-process-automation/"],
]) {
  const html = await read(source + "index.html");
  assert.ok(html.includes('href="' + origin + target + '"'), source + ": missing contextual service link");
  assert.ok(sitemap.includes("<loc>" + origin + target + "</loc>"), source + ": target missing from sitemap");
}

const itServices = await read("it/cosa-facciamo/index.html");
const enServices = await read("en/what-we-do/index.html");
for (const [lang, html] of [["it", itServices], ["en", enServices]]) {
  for (const term of ["empv-discovery", "software-su-misura", "automazioni-integrazioni", "ai-per-le-aziende", "ai-locale-privata", "consulenza-ai-act"]) {
    assert.ok(html.includes('id="' + term + '"'), lang + ": service content absent in prerender");
  }
  assert.ok(html.includes('id="services-evidence-title"'), lang + ": project evidence absent");
}

// Milestone 1 SEO/GEO assertions: og:image, team portrait alt, 100% sitemap lastmod,
// Organization entity fields, llms-full.txt, and bilingual RSS feeds.
for (const [it, en] of pairs) {
  for (const path of [it, en]) {
    const html = await read(path.slice(1) + "index.html");
    assert.match(html, /property="og:image" content="https:\/\/empv\.it\/social\//, path + ": missing og:image");
    assert.match(html, /name="twitter:image" content="https:\/\/empv\.it\/social\//, path + ": missing twitter:image");
    assert.match(html, /type="application\/rss\+xml"/, path + ": missing RSS discovery link");
  }
}

for (const [lang, html] of [["it", italianHome], ["en", englishHome]]) {
  assert.match(html, /enrico-peruffo\.webp" alt="Enrico Peruffo — /, lang + ": Enrico portrait missing descriptive alt");
  assert.match(html, /michele-valleri\.avif" alt="Michele Valleri — /, lang + ": Michele portrait missing descriptive alt");
  assert.ok(html.includes('"vatID":"IT04942220163"'), lang + ": Organization missing vatID");
  assert.ok(html.includes('"areaServed"'), lang + ": Organization missing areaServed");
  assert.ok(html.includes('"hasOfferCatalog"'), lang + ": Organization missing hasOfferCatalog");
}

const sitemapUrls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)];
assert.ok(sitemapUrls.length > 0, "Sitemap has no <url> entries");
for (const match of sitemapUrls) {
  assert.match(match[1], /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, "Sitemap entry missing ISO <lastmod>: " + match[1].slice(0, 120));
}

const llmsFull = await read("llms-full.txt");
assert.ok(llms.includes(origin + "/llms-full.txt"), "llms.txt must link to llms-full.txt");
assert.ok(llmsFull.length > llms.length, "llms-full.txt should be more comprehensive than concise llms.txt");
assert.ok(llmsFull.includes("## Research Notes (Full Archive)"), "llms-full.txt missing full archive section");

for (const lang of ["it", "en"]) {
  const feed = await read(lang + "/feed.xml");
  assert.match(feed, /^<\?xml version="1\.0" encoding="UTF-8"\?>/, lang + "/feed.xml: invalid XML header");
  assert.ok(feed.includes("<rss version=\"2.0\""), lang + "/feed.xml: missing RSS 2.0 root");
  assert.ok(feed.includes(origin + "/" + lang + "/feed.xml"), lang + "/feed.xml: missing self link");
  assert.match(feed, /<item>[\s\S]*?<guid isPermaLink="true">/, lang + "/feed.xml: missing RSS items");
}

// Verify dynamic FAQPage JSON-LD and visible DOM parity across all commercial service pages.
for (const [path, minFaqs] of [
  ["it/consulenza-ai-act/", 6],
  ["en/ai-act-consulting/", 6],
  ["it/consulenza-intelligenza-artificiale/", 5],
  ["en/ai-consulting/", 5],
  ["it/automazione-processi-aziendali/", 5],
  ["en/business-process-automation/", 5],
  ["it/sviluppo-software-su-misura/", 7],
  ["en/custom-software-development/", 7],
  ["it/intelligenza-artificiale-locale-aziende/", 5],
  ["en/on-premise-ai-business/", 5],
  ["it/formazione-ai-aziendale/", 5],
  ["en/ai-training-businesses/", 5],
]) {
  const html = await read(path + "index.html");
  const summaryCount = (html.match(/<summary\b/g) || []).length;
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const faqNode = graph.find(node => node["@type"] === "FAQPage");
  assert.ok(faqNode, path + ": missing FAQPage JSON-LD");
  assert.ok(faqNode.mainEntity.length >= minFaqs, path + ": expected >= " + minFaqs + " FAQPage entries, got " + faqNode.mainEntity.length);
  assert.equal(summaryCount, faqNode.mainEntity.length, path + ": visible <summary> count must match FAQPage JSON-LD");
}

// Verify alias redirects for observed 404 traffic paths and legacy external slugs.
for (const [from, targetSuffix] of [
  ["it/michele/index.html", "/michele/"],
  ["en/michele/index.html", "/michele/"],
  ["it/enrico/index.html", "/enrico/"],
  ["en/enrico/index.html", "/enrico/"],
  ["acaademy/index.html", "/it/formazione-ai-aziendale/"],
  ["en/local-ai-for-businesses/index.html", "/en/on-premise-ai-business/"],
  ["en/corporate-ai-training/index.html", "/en/ai-training-businesses/"],
]) {
  const redirectHtml = await read(from);
  assert.match(redirectHtml, /name="robots" content="noindex,follow"/, from + ": missing noindex");
  assert.ok(redirectHtml.includes(targetSuffix), from + ": missing redirect target " + targetSuffix);
}

console.log("SEO/GEO crawl-readiness checks PASS: discoverable localized pages, crawler robots groups, canonical/hreflang, HTML text, sitemap lastmod, og:image, RSS, llms-full, FAQ parity, redirects and Organization context.");

// Verify the new static agent export in existing production-like gates.
await import("./check-agent-export.mjs");
