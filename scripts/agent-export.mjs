// Build-only export of repository-owned public prerender markup.
import { parseFragment } from "parse5";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const children = node => node.childNodes ?? [];
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const hidden = node => attr(node, "aria-hidden") === "true" || attr(node, "hidden") !== undefined ||
  ["script", "style", "svg", "canvas", "template", "noscript", "button", "input", "select", "textarea"].includes(node.tagName) ||
  (attr(node, "class") ?? "").split(/\s+/).some(c => ["research-note-share-actions", "sr-only", "visually-hidden"].includes(c));
const findMain = node => node.tagName === "main" ? node : children(node).map(findMain).find(Boolean);
const text = node => hidden(node) ? "" : node.nodeName === "#text" ? node.value : children(node).map(text).join(" ");
const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();
const escape = value => value.replace(/\\/g, "\\\\").replace(/[\[\]*_\x60]/g, "\\$&")
  .replace(/</g, "&lt;").replace(/>/g, "&gt;");
const blocks = new Set(["address","article","aside","blockquote","div","section","nav","details","p","ul","ol","li","h1","h2","h3","h4","h5","h6","table","tr"]);
const hasBlock = node => children(node).some(c => blocks.has(c.tagName) || hasBlock(c));
function resolveLink(href, canonical) {
  if (!href) return null;
  try {
    const url = new URL(href, canonical);
    return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}
const destination = url => "<" + url.replace(/</g, "%3C").replace(/>/g, "%3E") + ">";
const linkMarkdown = (label, url) => "[" + escape(label) + "](" + destination(url) + ")";

export function extractPublicPage(markup, canonical) {
  const main = findMain(parseFragment(markup));
  if (!main) throw new Error("Missing public main: " + canonical);
  const links = new Map();
  function render(node) {
    if (hidden(node)) return "";
    if (node.nodeName === "#text") return escape(node.value.replace(/\s+/g, " "));
    if (node.nodeName === "#comment") return "";
    const tag = node.tagName;
    if (tag === "img") {
      const alt = clean(attr(node, "alt"));
      return alt ? " " + escape(alt) + " " : "";
    }
    if (tag === "br" || tag === "hr") return "\n";
    const body = children(node).map(render).join("");
    if (tag === "a") {
      const url = resolveLink(attr(node, "href"), canonical);
      const label = clean(text(node)).replace(/[↗←↓→]\s*$/u, "").trim();
      if (!url || !label) return body;
      if (!links.has(url)) links.set(url, label);
      return hasBlock(node) ? body + "\n\n" + linkMarkdown(label, url) + "\n\n" : linkMarkdown(label, url);
    }
    if (/^h[1-6]$/.test(tag ?? "")) return "\n\n" + "#".repeat(Number(tag[1])) + " " + clean(body) + "\n\n";
    if (tag === "summary") return "\n\n### " + clean(body) + "\n\n";
    if (tag === "li") return "\n- " + clean(body) + "\n";
    if (blocks.has(tag) || tag === "main" || tag === "dl" || tag === "dt" || tag === "dd") return "\n\n" + body + "\n\n";
    if (["span","small","strong","label","output","td","th"].includes(tag)) return body + " ";
    return body;
  }
  const markdown = render(main).split("\n").map(line => line.trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!markdown || !/^# /m.test(markdown)) throw new Error("Missing public H1/content: " + canonical);
  return { markdown, links: [...links].map(([url, label]) => ({ url, label })) };
}

export async function writeAgentExport({ pages, siteUrl, output }) {
  const root = fileURLToPath(output);
  const records = [];
  const paths = new Set();
  for (const page of pages) {
    if (!/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/$/.test(page.path) || paths.has(page.path)) {
      throw new Error("Invalid or duplicate agent route: " + page.path);
    }
    paths.add(page.path);
    const dir = join(root, "agent", page.path.slice(1));
    const stem = siteUrl + "/agent" + page.path;
    const { markdown, links } = extractPublicPage(page.markup, page.url);
    const header = [
      "Canonical: " + page.url,
      "Language: " + page.lang,
      "Type: " + page.type,
      ...(page.updated ? ["Last updated: " + page.updated] : []),
      ""
    ].join("\n");
    const document = header + "\n" + markdown + "\n";
    const record = {
      url: page.url, language: page.lang, type: page.type,
      title: page.title, description: page.description, updated: page.updated ?? null,
      markdownUrl: stem + "index.md", jsonUrl: stem + "index.json"
    };
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.md"), document, "utf8");
    await writeFile(join(dir, "index.json"), JSON.stringify({ ...record, markdown, links }, null, 2) + "\n", "utf8");
    records.push(record);
  }
  if (!records.length) throw new Error("Agent export is empty");
  await writeFile(join(root, "agent", "index.json"), JSON.stringify({
    schemaVersion: 1, siteUrl, scope: "public prerendered pages; read-only; excludes noindex and separately maintained presentation",
    pages: records
  }, null, 2) + "\n", "utf8");
  console.log("Agent-ready export: " + records.length + " public Markdown/JSON page pairs");
}
