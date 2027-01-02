import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import sharp from "sharp";
import { renderResearchNote038Card } from "./research-note-038-card.mjs";
import { writeAgentExport } from "./agent-export.mjs";
import { writeAgentMode } from "./agent-mode-build.mjs";

const manifest = JSON.parse(await readFile(new URL("../src/seo-manifest.json", import.meta.url), "utf8"));
const template = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const siteOrigin = process.env.VITE_SITE_ORIGIN ?? manifest.siteOrigin;
const basePath = process.env.VITE_SITE_BASE_PATH ?? manifest.basePath;
const siteUrl = siteOrigin + basePath;
const faviconPngBase64 = "iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAEQklEQVR42u3cUUxTVxgH8AOFtiEZFB/I6M06FtkynBEFkukWsEMCKFZcOsgYCHvYssTnLWzZjK6JTN1MXCLbEk1MKAJZbC+3EKG1kwizgIjERcRgItimzCE8CJSWEnf3cOjttVTTyyw22/9LH04/Tu/p/d3v3HPapMSlpqYSxNMjHgQAAhCAAAQgAAEIQAgAAQhAAAIQgAAEIASAAAQgAAEIQAACEAJAAAIQgAAEIAABCEAIAAEIQAACEIAABCAEgCKPBEm974z9IZM9y3Rf+QdjY3fCdj714+nGxl9C+h89+m1lhV546nS6dhXtfvZwPt/S7Ozs6OhtztJps9lp8syZn7Q7C2i74bsT5841rX5vNdVVhw9/TdsOR3/dx5/GVgV9VFWZkPDE9UhJSd6n2yv1OEqlgmHUxcVFjadPnT37s1KpIISwLCd02F+uC/vC8vLgWGZR/2gBlZTqXn9jc8hDKJ/VkZaWVlJcJM5UVOjp6UU+3Fubc+rqPnnw4C+a3FmQ/2X9F4QQu71nbm6eJjdtysrM3Bjyco3mla1bs2l7cXFRKL3YugcdqK0ODhwfX1P9odQj+P1+R//AsWPfCxm9/n2lUuH3+y9e7ApbLIFMsKy6uqxery+GgHy+pYWFBUJIbs62rKw3abKwUMswDCHk4cMZqQccvjEinnEajSZk1uj2lsXFxT1xc9SVrWF+rRPQ8vKyydRO27UHVoqoNlBNrW2/Sj1gyMnzPE8IGRm5OTE5STMMo87LyxU6ZGdvych4lbbdbvfQ0HDMLfPG5hZ6GjrdHpVKlZm5ccf2twkhXq/vwgWz1KPl5mwTl6fL5aLtdtYSdpaJ2yxroe8k6kDW7o6747fEj7Y249M637/vvNLbRwhRKBSVlXqhjjjO8ujRXOSDyuXyd3Zsr6//XMiYTKzPt7QCxHUIJ7+7tEQulxNCZDJZ2Z7g1oFtt0RxH/SvisjYQrcqNdVVKlVKoLJaI78eq5O9vb8fP/GD8HRq6s+BwWu0NpOTX9JqC2w2e37+uxs2rPwu9/rwDafTtU5AJaW6e/cmIu/f13d1YnLytYyM9PSXaWZg4Nr4+N2kpCSpC9nMzOyt0dsWS6fVeinkr6yZo0B05bLZ7OL1izVzUk9z/SqI5/lmY+uhQ18Jmaam88/9enRbLx058g1Ff09boFanF+0qFO5WXd3WmP4sZjK3ezyewGoydbmn57kP4fV6uwNllZiYePLkcWEvarf/Nj+/ENNAHo9H2IOcb2l7/PjvaIwi/tiRl5uztu3PC5hiNAyGBoOhIapDDA4Oud1TDKMWJ6enpx2O/nUFCrusGAwNxuaWF/sFBc/zHNdx8OBn4iTHda6tYP+b3wetnk1Stz/BXTv+d8f/sYIABCAAAQhAAEIACEAAAhCAAAQgAAEIASAAAQhAAAIQgACEABCAAAQgAAEIQABCAAhAAIp6/ANIhnv9mJEtPAAAAABJRU5ErkJggg==";

async function loadTypeScriptModule(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), "utf8");
  const result = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022
    }
  });
  const encoded = Buffer.from(result.outputText, "utf8").toString("base64");
  return import("data:text/javascript;base64," + encoded);
}

const homeContent = await loadTypeScriptModule("../src/homeContent.ts");
const detailContent = await loadTypeScriptModule("../src/detailContent.ts");
const researchContent = await loadTypeScriptModule("../src/researchNotesContent.ts");
const { notesPageCount, notesPageItems } = await loadTypeScriptModule("../src/researchNotesPagination.ts");
const processContent = await loadTypeScriptModule("../src/processPageContent.ts");
const servicesContent = await loadTypeScriptModule("../src/servicesContent.ts");
const businessCardContent = await loadTypeScriptModule("../src/businessCardData.ts");
const { networkMarkup } = await loadTypeScriptModule("../src/technologyNetworkContent.ts");
const copy = homeContent.copy;
const selected = homeContent.selected;
const faqs = homeContent.faqs;
const labFaqs = homeContent.labFaqs;
const labs = homeContent.labs;
const services = servicesContent.services;
const servicesPageCopy = servicesContent.servicesPageCopy;
const { aiActContent } = await loadTypeScriptModule("../src/aiActContent.ts");
const { aiConsultingContent } = await loadTypeScriptModule("../src/aiConsultingContent.ts");
const { consultationMarkup } = await loadTypeScriptModule("../src/consultationMarkup.ts");
const { commercialCopy } = await loadTypeScriptModule("../src/commercialContent.ts");
const getDetail = detailContent.getDetail;
const researchNotes = researchContent.researchNotes;
const processPageContent = processContent.processPageContent;
const getResearchNoteById = researchContent.getResearchNoteById;
const businessCards = businessCardContent.businessCards;

const socialCardDir = new URL("../dist/social/research-notes/", import.meta.url);

const xml = value => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

function wrapCardTitle(title, maxChars = 27, maxLines = 4) {
  const words = String(title).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? line + " " + word : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines - 1) break;
    } else {
      line = candidate;
    }
  }
  const consumed = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(consumed);
  if (remaining.length) {
    const last = remaining.join(" ");
    lines.push(last.length > maxChars + 10 ? last.slice(0, maxChars + 7).trimEnd() + "…" : last);
  } else if (line && lines.length < maxLines) {
    lines.push(line);
  }
  return lines.slice(0, maxLines);
}

function cardVisual(noteId, lang = "it") {
  const orange = "#ff5a24";
  const faint = "#d8d6cf";

  if (noteId === "zizkadb-agent-native-compliance-database-ai-act-dora-gdpr") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="365" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.4">ARXIV:2612.49247 · RILEVAMENTO</text><line x1="-140" y1="-128" x2="140" y2="-128" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="-98" font-size="12" font-weight="700" fill="#171715">Offline + export auditor</text><text x="140" y="-98" font-size="13" font-weight="700" fill="#ff5a24" text-anchor="end">15 / 17</text><rect x="-140" y="-88" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="-88" width="247" height="16" rx="4" fill="#ff5a24"/><text x="-140" y="-44" font-size="12" font-weight="700" fill="#171715">Solo verifica offline</text><text x="140" y="-44" font-size="13" font-weight="700" fill="#b96732" text-anchor="end">9 / 17</text><rect x="-140" y="-34" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="-34" width="148" height="16" rx="4" fill="#b96732"/><text x="-140" y="10" font-size="12" font-weight="700" fill="#171715">Controllo lato server</text><text x="140" y="10" font-size="13" font-weight="700" fill="#696862" text-anchor="end">7 / 17</text><rect x="-140" y="20" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="20" width="115" height="16" rx="4" fill="#696862"/><line x1="-140" y1="62" x2="140" y2="62" stroke="#d8d6cf" stroke-width="1"/><rect x="-140" y="80" width="132" height="86" rx="8" fill="#171715"/><text x="-126" y="104" font-size="10" font-weight="700" fill="#f3dfce" letter-spacing="0.8">STOP AGENTE</text><text x="-126" y="138" font-size="28" font-weight="700" fill="#f7f5ee">5 ms</text><text x="-126" y="156" font-size="10" fill="#d8d6cf">mediana (50 test)</text><rect x="8" y="80" width="132" height="86" rx="8" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="22" y="104" font-size="10" font-weight="700" fill="#696862" letter-spacing="0.8">10M EVENTI</text><text x="22" y="138" font-size="28" font-weight="700" fill="#171715">189 s</text><text x="22" y="156" font-size="10" fill="#696862">58 MB RAM offline</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="365" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.4">ARXIV:2612.49247 · TAMPER CHECKS</text><line x1="-140" y1="-128" x2="140" y2="-128" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="-98" font-size="12" font-weight="700" fill="#171715">Offline + auditor export</text><text x="140" y="-98" font-size="13" font-weight="700" fill="#ff5a24" text-anchor="end">15 / 17</text><rect x="-140" y="-88" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="-88" width="247" height="16" rx="4" fill="#ff5a24"/><text x="-140" y="-44" font-size="12" font-weight="700" fill="#171715">Offline verifier only</text><text x="140" y="-44" font-size="13" font-weight="700" fill="#b96732" text-anchor="end">9 / 17</text><rect x="-140" y="-34" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="-34" width="148" height="16" rx="4" fill="#b96732"/><text x="-140" y="10" font-size="12" font-weight="700" fill="#171715">Server self-check</text><text x="140" y="10" font-size="13" font-weight="700" fill="#696862" text-anchor="end">7 / 17</text><rect x="-140" y="20" width="280" height="16" rx="4" fill="#f3dfce"/><rect x="-140" y="20" width="115" height="16" rx="4" fill="#696862"/><line x1="-140" y1="62" x2="140" y2="62" stroke="#d8d6cf" stroke-width="1"/><rect x="-140" y="80" width="132" height="86" rx="8" fill="#171715"/><text x="-126" y="104" font-size="10" font-weight="700" fill="#f3dfce" letter-spacing="0.8">AGENT STOP</text><text x="-126" y="138" font-size="28" font-weight="700" fill="#f7f5ee">5 ms</text><text x="-126" y="156" font-size="10" fill="#d8d6cf">median (50 trials)</text><rect x="8" y="80" width="132" height="86" rx="8" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="22" y="104" font-size="10" font-weight="700" fill="#696862" letter-spacing="0.8">10M EVENTS</text><text x="22" y="138" font-size="28" font-weight="700" fill="#171715">189 s</text><text x="22" y="156" font-size="10" fill="#696862">58 MB RAM offline</text></g>`;
  }

  if (noteId === "eu-ai-act-legge-132-2025-technical-checklist-sme-deployers") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-185" width="340" height="395" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-146" y="-152" font-size="11" font-weight="700" letter-spacing="1.2" fill="#696862">STACK TECNICO DEPLOYER</text><text x="146" y="-152" font-size="11" font-weight="700" text-anchor="end" fill="#b96732">UE + IT</text><line x1="-146" y1="-138" x2="146" y2="-138" stroke="#d8d6cf" stroke-width="1"/><rect x="-146" y="-120" width="292" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-130" y="-96" font-size="11" font-weight="700" fill="#b96732">01 / CENSIMENTO</text><text x="-130" y="-76" font-size="13" font-weight="700" fill="#171715">Registro AI e Shadow AI</text><rect x="66" y="-104" width="66" height="20" rx="10" fill="#171715"/><text x="99" y="-90" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">PRASSI</text><line x1="0" y1="-62" x2="0" y2="-46" stroke="#b96732" stroke-width="1.5"/><rect x="-146" y="-46" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-130" y="-22" font-size="11" font-weight="700" fill="#696862">02 / FLUSSI DATI</text><text x="-130" y="-2" font-size="13" font-weight="700" fill="#171715">Prompt, PII e Retention</text><rect x="66" y="-30" width="66" height="20" rx="10" fill="#171715"/><text x="99" y="-16" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">PRASSI</text><line x1="0" y1="12" x2="0" y2="28" stroke="#696862" stroke-width="1.5"/><rect x="-146" y="28" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-130" y="52" font-size="11" font-weight="700" fill="#696862">03 / TRASPARENZA</text><text x="-130" y="72" font-size="13" font-weight="700" fill="#171715">Art. 50 e lavoro</text><rect x="52" y="44" width="80" height="20" rx="10" fill="#ff5a24"/><text x="92" y="58" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">SE DOVUTO</text><line x1="0" y1="86" x2="0" y2="102" stroke="#696862" stroke-width="1.5"/><rect x="-146" y="102" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-130" y="126" font-size="11" font-weight="700" fill="#696862">04 / SUPERVISIONE</text><text x="-130" y="146" font-size="13" font-weight="700" fill="#171715">Log e Controllo Umano</text><rect x="52" y="118" width="80" height="20" rx="10" fill="#b96732"/><text x="92" y="132" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">PER USO</text><text x="-146" y="190" font-size="10.5" fill="#696862">AI Act · L. 132/2025 · D.Lgs. 179/2026</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-185" width="340" height="395" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-146" y="-152" font-size="11" font-weight="700" letter-spacing="1.2" fill="#696862">DEPLOYER TECHNICAL STACK</text><text x="146" y="-152" font-size="11" font-weight="700" text-anchor="end" fill="#b96732">EU + IT</text><line x1="-146" y1="-138" x2="146" y2="-138" stroke="#d8d6cf" stroke-width="1"/><rect x="-146" y="-120" width="292" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-130" y="-96" font-size="11" font-weight="700" fill="#b96732">01 / INVENTORY</text><text x="-130" y="-76" font-size="13" font-weight="700" fill="#171715">AI Registry &amp; Shadow AI</text><rect x="66" y="-104" width="66" height="20" rx="10" fill="#171715"/><text x="99" y="-90" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">PRACTICE</text><line x1="0" y1="-62" x2="0" y2="-46" stroke="#b96732" stroke-width="1.5"/><rect x="-146" y="-46" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-130" y="-22" font-size="11" font-weight="700" fill="#696862">02 / DATA FLOWS</text><text x="-130" y="-2" font-size="13" font-weight="700" fill="#171715">Prompts, PII &amp; Retention</text><rect x="66" y="-30" width="66" height="20" rx="10" fill="#171715"/><text x="99" y="-16" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">PRACTICE</text><line x1="0" y1="12" x2="0" y2="28" stroke="#696862" stroke-width="1.5"/><rect x="-146" y="28" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-130" y="52" font-size="11" font-weight="700" fill="#696862">03 / DISCLOSURE</text><text x="-130" y="72" font-size="13" font-weight="700" fill="#171715">Art. 50 &amp; Work Notices</text><rect x="52" y="44" width="80" height="20" rx="10" fill="#ff5a24"/><text x="92" y="58" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">IF REQUIRED</text><line x1="0" y1="86" x2="0" y2="102" stroke="#696862" stroke-width="1.5"/><rect x="-146" y="102" width="292" height="58" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-130" y="126" font-size="11" font-weight="700" fill="#696862">04 / OVERSIGHT</text><text x="-130" y="146" font-size="13" font-weight="700" fill="#171715">Audit Logs &amp; Human Gate</text><rect x="52" y="118" width="80" height="20" rx="10" fill="#b96732"/><text x="92" y="132" font-size="9.5" font-weight="700" text-anchor="middle" fill="#f7f5ee">BY USE</text><text x="-146" y="190" font-size="10.5" fill="#696862">AI Act · Law 132/2025 · Decree 179/2026</text></g>`;
  }

  if (noteId === "github-qubot-season-2-between-request-learning") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="84" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-138" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.2">VALUTAZIONE OFFLINE (GITHUB)</text><text x="-145" y="-104" font-size="34" font-weight="700" fill="#ff5a24">+20 pp</text><text x="-18" y="-114" font-size="13" font-weight="600" fill="#171715">accuratezza su</text><text x="-18" y="-98" font-size="13" fill="#696862">domande complesse</text><rect x="-165" y="-72" width="330" height="52" rx="8" fill="#171715"/><text x="0" y="-49" text-anchor="middle" font-size="11" font-weight="700" fill="#f3dfce" letter-spacing="1.2">PERCORSO LIVE (BASSA LATENZA)</text><text x="0" y="-31" text-anchor="middle" font-size="12" fill="#f7f5ee">Qubot interroga Trino (SQL) e Kusto (KQL) + Libreria</text><line x1="-82" y1="22" x2="-82" y2="-16" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="82" y1="22" x2="82" y2="-16" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="-82,-20 -86,-12 -78,-12" fill="#b96732"/><polygon points="82,-20 78,-12 86,-12" fill="#b96732"/><rect x="-165" y="22" width="156" height="112" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="-149" y="45" font-size="10" font-weight="700" fill="#b96732" letter-spacing="1">CICLO NOTTURNO</text><text x="-149" y="67" font-size="14" font-weight="700" fill="#171715">Query Library</text><text x="-149" y="88" font-size="11" fill="#696862">Filtra SQL/KQL ad hoc</text><text x="-149" y="104" font-size="11" fill="#696862">Fingerprint e ranking</text><text x="-149" y="120" font-size="11" fill="#696862">Indice per intento</text><rect x="9" y="22" width="156" height="112" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="25" y="45" font-size="10" font-weight="700" fill="#b96732" letter-spacing="1">CICLO SETTIMANALE</text><text x="25" y="67" font-size="14" font-weight="700" fill="#171715">Session Review</text><text x="25" y="88" font-size="11" fill="#696862">Analizza errori e retry</text><text x="25" y="104" font-size="11" fill="#696862">Trova cataloghi obsoleti</text><text x="25" y="120" font-size="11" fill="#171715" font-weight="600">Apre PR per revisione</text><rect x="-165" y="152" width="330" height="54" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="0" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#696862" letter-spacing="1">FILTRI ANTI-RUMORE</text><rect x="-152" y="178" width="94" height="20" rx="4" fill="#f3dfce"/><text x="-105" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Actionable</text><rect x="-49" y="178" width="98" height="20" rx="4" fill="#f3dfce"/><text x="0" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Generalizable</text><rect x="58" y="178" width="94" height="20" rx="4" fill="#f3dfce"/><text x="105" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Non-obvious</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="84" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-138" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.2">OFFLINE EVAL GAIN (GITHUB)</text><text x="-145" y="-104" font-size="34" font-weight="700" fill="#ff5a24">+20 pp</text><text x="-18" y="-114" font-size="13" font-weight="600" fill="#171715">accuracy on hard</text><text x="-18" y="-98" font-size="13" fill="#696862">analytics questions</text><rect x="-165" y="-72" width="330" height="52" rx="8" fill="#171715"/><text x="0" y="-49" text-anchor="middle" font-size="11" font-weight="700" fill="#f3dfce" letter-spacing="1.2">LIVE REQUEST PATH (LOW LATENCY)</text><text x="0" y="-31" text-anchor="middle" font-size="12" fill="#f7f5ee">Qubot queries Trino (SQL) &amp; Kusto (KQL) + Intent Library</text><line x1="-82" y1="22" x2="-82" y2="-16" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="82" y1="22" x2="82" y2="-16" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="-82,-20 -86,-12 -78,-12" fill="#b96732"/><polygon points="82,-20 78,-12 86,-12" fill="#b96732"/><rect x="-165" y="22" width="156" height="112" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="-149" y="45" font-size="10" font-weight="700" fill="#b96732" letter-spacing="1">NIGHTLY LOOP</text><text x="-149" y="67" font-size="14" font-weight="700" fill="#171715">Query Library</text><text x="-149" y="88" font-size="11" fill="#696862">Filter ad hoc SQL/KQL</text><text x="-149" y="104" font-size="11" fill="#696862">Fingerprint &amp; rank</text><text x="-149" y="120" font-size="11" fill="#696862">Index by business intent</text><rect x="9" y="22" width="156" height="112" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="25" y="45" font-size="10" font-weight="700" fill="#b96732" letter-spacing="1">WEEKLY LOOP</text><text x="25" y="67" font-size="14" font-weight="700" fill="#171715">Session Review</text><text x="25" y="88" font-size="11" fill="#696862">Scan retries &amp; errors</text><text x="25" y="104" font-size="11" fill="#696862">Find stale catalog paths</text><text x="25" y="120" font-size="11" fill="#171715" font-weight="600">Open PR for human review</text><rect x="-165" y="152" width="330" height="54" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="0" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#696862" letter-spacing="1">ARTIFACT FILTER GATE</text><rect x="-152" y="178" width="94" height="20" rx="4" fill="#f3dfce"/><text x="-105" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Actionable</text><rect x="-49" y="178" width="98" height="20" rx="4" fill="#f3dfce"/><text x="0" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Generalizable</text><rect x="58" y="178" width="94" height="20" rx="4" fill="#f3dfce"/><text x="105" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">Non-obvious</text></g>`;
  }

  if (noteId === "google-search-console-ai-overviews-ai-mode-clicks-ctr") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="350" rx="12" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.2">SEARCH CONSOLE · DIC 2026</text><rect x="-140" y="-122" width="280" height="84" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-124" y="-98" font-size="12" font-weight="700" fill="#171715">scope: overall (Totale Web)</text><rect x="-124" y="-84" width="168" height="34" rx="5" fill="#ff5a24"/><text x="-112" y="-63" font-size="11" font-weight="700" fill="#f7f5ee">quota generativeAi</text><text x="54" y="-63" font-size="10" fill="#696862">Clic · CTR</text><line x1="-140" y1="-18" x2="140" y2="-18" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="6" font-size="11" font-weight="700" fill="#171715">AI IMPRESSION SHARE (5 FASCE)</text><rect x="-140" y="20" width="50" height="22" rx="3" fill="#d8d6cf"/><rect x="-82" y="20" width="50" height="22" rx="3" fill="#f3dfce"/><rect x="-24" y="20" width="50" height="22" rx="3" fill="#b96732"/><rect x="34" y="20" width="50" height="22" rx="3" fill="#ff5a24"/><rect x="92" y="20" width="48" height="22" rx="3" fill="#171715"/><text x="-115" y="56" font-size="9" text-anchor="middle" fill="#696862">0-20%</text><text x="-57" y="56" font-size="9" text-anchor="middle" fill="#696862">20-40%</text><text x="1" y="56" font-size="9" text-anchor="middle" fill="#696862">40-60%</text><text x="59" y="56" font-size="9" text-anchor="middle" fill="#696862">60-80%</text><text x="116" y="56" font-size="9" text-anchor="middle" fill="#696862">80-100%</text><line x1="-140" y1="78" x2="140" y2="78" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="102" font-size="11" font-weight="700" fill="#171715">STORICO API</text><text x="-140" y="122" font-size="18" font-weight="700" fill="#ff5a24">18 mag 2026</text><text x="14" y="102" font-size="11" font-weight="700" fill="#171715">SOGLIA GRUPPI</text><text x="14" y="122" font-size="18" font-weight="700" fill="#171715">&gt;100 impr.</text><text x="-140" y="154" font-size="10" fill="#696862">AI Overviews + AI Mode uniti · No pos. media</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="350" rx="12" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.2">SEARCH CONSOLE · DEC 2026</text><rect x="-140" y="-122" width="280" height="84" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-124" y="-98" font-size="12" font-weight="700" fill="#171715">scope: overall (Web Total)</text><rect x="-124" y="-84" width="168" height="34" rx="5" fill="#ff5a24"/><text x="-112" y="-63" font-size="11" font-weight="700" fill="#f7f5ee">generativeAi subset</text><text x="54" y="-63" font-size="10" fill="#696862">Clicks · CTR</text><line x1="-140" y1="-18" x2="140" y2="-18" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="6" font-size="11" font-weight="700" fill="#171715">AI IMPRESSION SHARE (5 BANDS)</text><rect x="-140" y="20" width="50" height="22" rx="3" fill="#d8d6cf"/><rect x="-82" y="20" width="50" height="22" rx="3" fill="#f3dfce"/><rect x="-24" y="20" width="50" height="22" rx="3" fill="#b96732"/><rect x="34" y="20" width="50" height="22" rx="3" fill="#ff5a24"/><rect x="92" y="20" width="48" height="22" rx="3" fill="#171715"/><text x="-115" y="56" font-size="9" text-anchor="middle" fill="#696862">0-20%</text><text x="-57" y="56" font-size="9" text-anchor="middle" fill="#696862">20-40%</text><text x="1" y="56" font-size="9" text-anchor="middle" fill="#696862">40-60%</text><text x="59" y="56" font-size="9" text-anchor="middle" fill="#696862">60-80%</text><text x="116" y="56" font-size="9" text-anchor="middle" fill="#696862">80-100%</text><line x1="-140" y1="78" x2="140" y2="78" stroke="#d8d6cf" stroke-width="1"/><text x="-140" y="102" font-size="11" font-weight="700" fill="#171715">API BACKFILL</text><text x="-140" y="122" font-size="18" font-weight="700" fill="#ff5a24">May 18, 2026</text><text x="14" y="102" font-size="11" font-weight="700" fill="#171715">GROUP THRESHOLD</text><text x="14" y="122" font-size="18" font-weight="700" fill="#171715">&gt;100 impr.</text><text x="-140" y="154" font-size="10" fill="#696862">AI Overviews + AI Mode bundled · No avg. pos.</text></g>`;
  }

  if (noteId === "google-adk-remote-mcp-supply-chain-deterministic-governance") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-160" y="-175" width="148" height="44" rx="6" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="-86" y="-148" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">TEAM OPERATIVI</text><rect x="12" y="-175" width="148" height="44" rx="6" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="86" y="-148" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">AGENTI IDE</text><line x1="-86" y1="-131" x2="-86" y2="-104" stroke="#696862" stroke-width="1.5"/><line x1="86" y1="-131" x2="86" y2="-104" stroke="#696862" stroke-width="1.5"/><polygon points="-91,-107 -81,-107 -86,-99" fill="#696862"/><polygon points="81,-107 91,-107 86,-99" fill="#696862"/><rect x="-160" y="-98" width="320" height="42" rx="6" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="0" y="-73" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">GUARDRAIL IAM A DUE LIVELLI</text><line x1="0" y1="-56" x2="0" y2="-28" stroke="#171715" stroke-width="1.5"/><polygon points="-5,-31 5,-31 0,-23" fill="#171715"/><rect x="-160" y="-22" width="320" height="86" rx="8" fill="#171715"/><circle cx="-136" cy="4" r="5" fill="#ff5a24"/><text x="-122" y="9" text-anchor="start" font-size="14" font-weight="700" fill="#f7f5ee">LAYER ADK + REMOTE MCP</text><line x1="-140" y1="24" x2="140" y2="24" stroke="#696862" stroke-width="1"/><text x="0" y="45" text-anchor="middle" font-size="11" fill="#f3dfce">Routing semantico · Contratti deterministici</text><line x1="0" y1="64" x2="0" y2="92" stroke="#171715" stroke-width="1.5"/><polygon points="-5,89 5,89 0,97" fill="#171715"/><rect x="-160" y="98" width="320" height="96" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="148" text-anchor="start" font-size="40" font-weight="700" fill="#ff5a24">100+</text><text x="-28" y="132" text-anchor="start" font-size="13" font-weight="700" fill="#171715">FONTI DATI</text><text x="-28" y="150" text-anchor="start" font-size="11" fill="#696862">Spanner · BigQuery · ERP</text><text x="-28" y="166" text-anchor="start" font-size="11" fill="#696862">BOM · Portali fornitori</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-160" y="-175" width="148" height="44" rx="6" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="-86" y="-148" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">OPERATIONS CHAT</text><rect x="12" y="-175" width="148" height="44" rx="6" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="86" y="-148" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">IDE CODING AGENTS</text><line x1="-86" y1="-131" x2="-86" y2="-104" stroke="#696862" stroke-width="1.5"/><line x1="86" y1="-131" x2="86" y2="-104" stroke="#696862" stroke-width="1.5"/><polygon points="-91,-107 -81,-107 -86,-99" fill="#696862"/><polygon points="81,-107 91,-107 86,-99" fill="#696862"/><rect x="-160" y="-98" width="320" height="42" rx="6" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="0" y="-73" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">ENTRY-BOUNDARY 2-TIER IAM GUARDRAIL</text><line x1="0" y1="-56" x2="0" y2="-28" stroke="#171715" stroke-width="1.5"/><polygon points="-5,-31 5,-31 0,-23" fill="#171715"/><rect x="-160" y="-22" width="320" height="86" rx="8" fill="#171715"/><circle cx="-136" cy="4" r="5" fill="#ff5a24"/><text x="-122" y="9" text-anchor="start" font-size="14" font-weight="700" fill="#f7f5ee">ADK + REMOTE MCP LAYER</text><line x1="-140" y1="24" x2="140" y2="24" stroke="#696862" stroke-width="1"/><text x="0" y="45" text-anchor="middle" font-size="11" fill="#f3dfce">Concept-first routing · Deterministic contracts</text><line x1="0" y1="64" x2="0" y2="92" stroke="#171715" stroke-width="1.5"/><polygon points="-5,89 5,89 0,97" fill="#171715"/><rect x="-160" y="98" width="320" height="96" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="148" text-anchor="start" font-size="40" font-weight="700" fill="#ff5a24">100+</text><text x="-28" y="132" text-anchor="start" font-size="13" font-weight="700" fill="#171715">DATA SOURCES</text><text x="-28" y="150" text-anchor="start" font-size="11" fill="#696862">Spanner · BigQuery · ERP</text><text x="-28" y="166" text-anchor="start" font-size="11" fill="#696862">BOMs · Supplier portals</text></g>`;
  }

  if (noteId === "cloudflare-tepd-disaggregation-multimodal-llms") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-155" y="-165" width="310" height="370" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-132" y="-136" font-size="11" font-weight="700" letter-spacing="1.6" fill="#696862">PIPELINE TEPD</text><line x1="-112" y1="-70" x2="-112" y2="76" stroke="#d8d6cf" stroke-width="2"/><rect x="-132" y="-114" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="-106" width="26" height="26" rx="6" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-111" y="-88" text-anchor="middle" font-size="13" font-weight="700" fill="#171715">T</text><text x="-86" y="-88" font-size="13" font-weight="700" fill="#171715">Tokenize</text><text x="118" y="-89" text-anchor="end" font-size="11" font-weight="700" fill="#696862">POOL CPU</text><rect x="-132" y="-58" width="264" height="42" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><rect x="-124" y="-50" width="26" height="26" rx="6" fill="#ff5a24"/><text x="-111" y="-32" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">E</text><text x="-86" y="-32" font-size="13" font-weight="700" fill="#171715">Vision Encode</text><text x="118" y="-33" text-anchor="end" font-size="11" font-weight="700" fill="#b96732">4x 1 GPU</text><rect x="-132" y="-2" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="6" width="26" height="26" rx="6" fill="#171715"/><text x="-111" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">P</text><text x="-86" y="24" font-size="13" font-weight="700" fill="#171715">Prefill</text><text x="118" y="23" text-anchor="end" font-size="11" font-weight="700" fill="#696862">CALCOLO</text><rect x="-132" y="54" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="62" width="26" height="26" rx="6" fill="#171715"/><text x="-111" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">D</text><text x="-86" y="80" font-size="13" font-weight="700" fill="#171715">Decode</text><text x="118" y="79" text-anchor="end" font-size="11" font-weight="700" fill="#696862">MEMORIA</text><line x1="-132" y1="116" x2="132" y2="116" stroke="#d8d6cf" stroke-width="1.2"/><text x="-132" y="158" font-size="30" font-weight="700" fill="#ff5a24">-51,9%</text><text x="-132" y="178" font-size="11" font-weight="700" letter-spacing="0.8" fill="#696862">p95 TTFT (4,96s)</text><text x="132" y="158" text-anchor="end" font-size="30" font-weight="700" fill="#171715">+24,2%</text><text x="132" y="178" text-anchor="end" font-size="11" font-weight="700" letter-spacing="0.8" fill="#696862">PROMPT TOK/S</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-155" y="-165" width="310" height="370" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-132" y="-136" font-size="11" font-weight="700" letter-spacing="1.6" fill="#696862">TEPD PIPELINE</text><line x1="-112" y1="-70" x2="-112" y2="76" stroke="#d8d6cf" stroke-width="2"/><rect x="-132" y="-114" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="-106" width="26" height="26" rx="6" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="-111" y="-88" text-anchor="middle" font-size="13" font-weight="700" fill="#171715">T</text><text x="-86" y="-88" font-size="13" font-weight="700" fill="#171715">Tokenize</text><text x="118" y="-89" text-anchor="end" font-size="11" font-weight="700" fill="#696862">CPU POOL</text><rect x="-132" y="-58" width="264" height="42" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><rect x="-124" y="-50" width="26" height="26" rx="6" fill="#ff5a24"/><text x="-111" y="-32" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">E</text><text x="-86" y="-32" font-size="13" font-weight="700" fill="#171715">Vision Encode</text><text x="118" y="-33" text-anchor="end" font-size="11" font-weight="700" fill="#b96732">4x 1 GPU</text><rect x="-132" y="-2" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="6" width="26" height="26" rx="6" fill="#171715"/><text x="-111" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">P</text><text x="-86" y="24" font-size="13" font-weight="700" fill="#171715">Prefill</text><text x="118" y="23" text-anchor="end" font-size="11" font-weight="700" fill="#696862">COMPUTE</text><rect x="-132" y="54" width="264" height="42" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><rect x="-124" y="62" width="26" height="26" rx="6" fill="#171715"/><text x="-111" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#f7f5ee">D</text><text x="-86" y="80" font-size="13" font-weight="700" fill="#171715">Decode</text><text x="118" y="79" text-anchor="end" font-size="11" font-weight="700" fill="#696862">MEMORY</text><line x1="-132" y1="116" x2="132" y2="116" stroke="#d8d6cf" stroke-width="1.2"/><text x="-132" y="158" font-size="30" font-weight="700" fill="#ff5a24">-51.9%</text><text x="-132" y="178" font-size="11" font-weight="700" letter-spacing="0.8" fill="#696862">p95 TTFT (4.96s)</text><text x="132" y="158" text-anchor="end" font-size="30" font-weight="700" fill="#171715">+24.2%</text><text x="132" y="178" text-anchor="end" font-size="11" font-weight="700" letter-spacing="0.8" fill="#696862">PROMPT TOK/S</text></g>`;
  }

  if (noteId === "google-deepmind-real-time-security-oversight-agents") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="370" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-143" y="-145" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">PIPELINE DI OVERSIGHT RUNTIME</text><rect x="-143" y="-128" width="286" height="44" rx="8" fill="#ffffff" stroke="#171715" stroke-width="1.5"/><text x="-127" y="-108" font-size="12" font-weight="700" fill="#171715">1. Azione proposta dall'agente</text><text x="-127" y="-93" font-size="10.5" fill="#696862">Comandi shell, link web, accesso a file</text><line x1="0" y1="-84" x2="0" y2="-66" stroke="#171715" stroke-width="1.5"/><polygon points="-4,-70 4,-70 0,-64" fill="#171715"/><rect x="-143" y="-64" width="286" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="-127" y="-44" font-size="12" font-weight="700" fill="#171715">2. Regole deterministiche + tool</text><text x="-127" y="-28" font-size="10.5" fill="#696862">Check (&lt;1 ms), Safe Browsing, deps.dev</text><text x="-127" y="-14" font-size="10" font-weight="700" fill="#b96732">Stato di sessione esterno al contesto</text><line x1="0" y1="-6" x2="0" y2="12" stroke="#171715" stroke-width="1.5"/><polygon points="-4,8 4,8 0,14" fill="#171715"/><rect x="-143" y="14" width="286" height="46" rx="8" fill="#171715"/><text x="-127" y="34" font-size="12" font-weight="700" fill="#f7f5ee">3. Ragionamento AI selettivo</text><text x="-127" y="50" font-size="10.5" fill="#d8d6cf">Attivato solo su casi semantici ambigui</text><line x1="-90" y1="60" x2="-90" y2="82" stroke="#696862" stroke-width="1.5"/><line x1="0" y1="60" x2="0" y2="82" stroke="#b96732" stroke-width="1.5"/><line x1="90" y1="60" x2="90" y2="82" stroke="#ff5a24" stroke-width="1.5"/><rect x="-143" y="82" width="88" height="44" rx="7" fill="#ffffff" stroke="#d8d6cf" stroke-width="1.5"/><text x="-99" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171715">ALLOW</text><text x="-99" y="116" text-anchor="middle" font-size="10" fill="#696862">~99% routine</text><rect x="-44" y="82" width="88" height="44" rx="7" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="0" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171715">ASK</text><text x="0" y="116" text-anchor="middle" font-size="10" fill="#696862">Pausa utente</text><rect x="55" y="82" width="88" height="44" rx="7" fill="#ff5a24"/><text x="99" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7f5ee">DENY</text><text x="99" y="116" text-anchor="middle" font-size="10" fill="#f7f5ee">Blocco auto</text><line x1="-143" y1="144" x2="143" y2="144" stroke="#d8d6cf" stroke-width="1"/><text x="-143" y="176" font-size="26" font-weight="700" fill="#ff5a24">4x</text><text x="-102" y="165" font-size="11" font-weight="700" fill="#171715">meno attacchi riusciti</text><text x="-102" y="180" font-size="10" fill="#696862">rispetto a un monitor solo AI (DeepMind)</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="370" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-143" y="-145" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">RUNTIME OVERSIGHT PIPELINE</text><rect x="-143" y="-128" width="286" height="44" rx="8" fill="#ffffff" stroke="#171715" stroke-width="1.5"/><text x="-127" y="-108" font-size="12" font-weight="700" fill="#171715">1. Agent Action Proposal</text><text x="-127" y="-93" font-size="10.5" fill="#696862">Shell commands, web links, file access</text><line x1="0" y1="-84" x2="0" y2="-66" stroke="#171715" stroke-width="1.5"/><polygon points="-4,-70 4,-70 0,-64" fill="#171715"/><rect x="-143" y="-64" width="286" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="-127" y="-44" font-size="12" font-weight="700" fill="#171715">2. Deterministic Rules + Tools</text><text x="-127" y="-28" font-size="10.5" fill="#696862">Code checks (&lt;1 ms), Safe Browsing, deps.dev</text><text x="-127" y="-14" font-size="10" font-weight="700" fill="#b96732">External stateful session tracking</text><line x1="0" y1="-6" x2="0" y2="12" stroke="#171715" stroke-width="1.5"/><polygon points="-4,8 4,8 0,14" fill="#171715"/><rect x="-143" y="14" width="286" height="46" rx="8" fill="#171715"/><text x="-127" y="34" font-size="12" font-weight="700" fill="#f7f5ee">3. Selective AI Reasoning</text><text x="-127" y="50" font-size="10.5" fill="#d8d6cf">Invoked only on ambiguous semantic cases</text><line x1="-90" y1="60" x2="-90" y2="82" stroke="#696862" stroke-width="1.5"/><line x1="0" y1="60" x2="0" y2="82" stroke="#b96732" stroke-width="1.5"/><line x1="90" y1="60" x2="90" y2="82" stroke="#ff5a24" stroke-width="1.5"/><rect x="-143" y="82" width="88" height="44" rx="7" fill="#ffffff" stroke="#d8d6cf" stroke-width="1.5"/><text x="-99" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171715">ALLOW</text><text x="-99" y="116" text-anchor="middle" font-size="10" fill="#696862">~99% routine</text><rect x="-44" y="82" width="88" height="44" rx="7" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="0" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171715">ASK</text><text x="0" y="116" text-anchor="middle" font-size="10" fill="#696862">User pause</text><rect x="55" y="82" width="88" height="44" rx="7" fill="#ff5a24"/><text x="99" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7f5ee">DENY</text><text x="99" y="116" text-anchor="middle" font-size="10" fill="#f7f5ee">Auto-block</text><line x1="-143" y1="144" x2="143" y2="144" stroke="#d8d6cf" stroke-width="1"/><text x="-143" y="176" font-size="26" font-weight="700" fill="#ff5a24">4x</text><text x="-102" y="165" font-size="11" font-weight="700" fill="#171715">fewer successful attacks</text><text x="-102" y="180" font-size="10" fill="#696862">vs purely AI-based monitor (DeepMind)</text></g>`;
  }

  if (noteId === "google-ai-search-traffic-drop-admission") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-175" width="340" height="365" rx="6" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-150" y="-147" font-size="10" font-weight="700" letter-spacing="1.4" fill="#696862">MODELLO DI DISTRIBUZIONE</text><line x1="-150" y1="-135" x2="150" y2="-135" stroke="#d8d6cf" stroke-width="1"/><text x="-150" y="-113" font-size="11" font-weight="700" fill="#171715">25 ANNI · SEO CLASSICA</text><rect x="-150" y="-98" width="76" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="-112" y="-79" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">HTML</text><text x="-112" y="-65" text-anchor="middle" font-size="9" fill="#696862">SITO</text><line x1="-74" y1="-76" x2="-46" y2="-76" stroke="#171715" stroke-width="1.4"/><polygon points="-46,-80 -38,-76 -46,-72" fill="#171715"/><rect x="-38" y="-98" width="76" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="0" y="-79" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">INDICE</text><text x="0" y="-65" text-anchor="middle" font-size="9" fill="#696862">10 LINK</text><line x1="38" y1="-76" x2="66" y2="-94" stroke="#171715" stroke-width="1.4"/><line x1="38" y1="-76" x2="66" y2="-76" stroke="#171715" stroke-width="1.4"/><line x1="38" y1="-76" x2="66" y2="-58" stroke="#171715" stroke-width="1.4"/><rect x="70" y="-100" width="78" height="10" rx="2" fill="#171715"/><rect x="70" y="-81" width="66" height="10" rx="2" fill="#171715"/><rect x="70" y="-62" width="54" height="10" rx="2" fill="#696862"/><text x="70" y="-36" font-size="9" font-weight="700" letter-spacing="0.6" fill="#696862">CLIC VERSO IL SITO</text><line x1="-150" y1="-18" x2="150" y2="-18" stroke="#d8d6cf" stroke-width="1"/><rect x="-154" y="-4" width="308" height="148" rx="5" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><rect x="-154" y="-4" width="4" height="148" rx="2" fill="#ff5a24"/><text x="-138" y="18" font-size="11" font-weight="700" fill="#171715">2026 · AI ANSWER ENGINE</text><rect x="-138" y="32" width="72" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="-102" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">HTML</text><text x="-102" y="65" text-anchor="middle" font-size="9" fill="#696862">SITO</text><line x1="-66" y1="54" x2="-42" y2="54" stroke="#171715" stroke-width="1.4"/><polygon points="-42,50 -34,54 -42,58" fill="#171715"/><rect x="-34" y="32" width="84" height="44" rx="4" fill="#171715"/><text x="8" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">SINTESI AI</text><text x="8" y="65" text-anchor="middle" font-size="9" fill="#f3dfce">1 RISPOSTA</text><line x1="50" y1="54" x2="82" y2="54" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="82,50 90,54 82,58" fill="#b96732"/><rect x="94" y="48" width="22" height="12" rx="2" fill="#ff5a24"/><rect x="118" y="48" width="24" height="12" rx="2" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="-138" y="101" font-size="11" font-weight="700" fill="#b96732">"Molte meno persone cliccano"</text><text x="-138" y="121" font-size="10" fill="#696862">L'utente resta sulla risposta sintetizzata</text><line x1="-150" y1="158" x2="150" y2="158" stroke="#d8d6cf" stroke-width="1"/><text x="-150" y="176" font-size="9.5" fill="#696862">Google Cloud Blog · 15 dic 2026 (rimosso · HTTP 404)</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-175" width="340" height="365" rx="6" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-150" y="-147" font-size="10" font-weight="700" letter-spacing="1.4" fill="#696862">WEB DISTRIBUTION MODEL</text><line x1="-150" y1="-135" x2="150" y2="-135" stroke="#d8d6cf" stroke-width="1"/><text x="-150" y="-113" font-size="11" font-weight="700" fill="#171715">25 YEARS · CLASSIC SEO</text><rect x="-150" y="-98" width="76" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="-112" y="-79" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">HTML</text><text x="-112" y="-65" text-anchor="middle" font-size="9" fill="#696862">SITE</text><line x1="-74" y1="-76" x2="-46" y2="-76" stroke="#171715" stroke-width="1.4"/><polygon points="-46,-80 -38,-76 -46,-72" fill="#171715"/><rect x="-38" y="-98" width="76" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="0" y="-79" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">INDEX</text><text x="0" y="-65" text-anchor="middle" font-size="9" fill="#696862">10 LINKS</text><line x1="38" y1="-76" x2="66" y2="-94" stroke="#171715" stroke-width="1.4"/><line x1="38" y1="-76" x2="66" y2="-76" stroke="#171715" stroke-width="1.4"/><line x1="38" y1="-76" x2="66" y2="-58" stroke="#171715" stroke-width="1.4"/><rect x="70" y="-100" width="78" height="10" rx="2" fill="#171715"/><rect x="70" y="-81" width="66" height="10" rx="2" fill="#171715"/><rect x="70" y="-62" width="54" height="10" rx="2" fill="#696862"/><text x="70" y="-36" font-size="9" font-weight="700" letter-spacing="0.6" fill="#696862">CLICKS TO SOURCE</text><line x1="-150" y1="-18" x2="150" y2="-18" stroke="#d8d6cf" stroke-width="1"/><rect x="-154" y="-4" width="308" height="148" rx="5" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><rect x="-154" y="-4" width="4" height="148" rx="2" fill="#ff5a24"/><text x="-138" y="18" font-size="11" font-weight="700" fill="#171715">2026 · AI ANSWER ENGINE</text><rect x="-138" y="32" width="72" height="44" rx="4" fill="#f7f5ee" stroke="#171715" stroke-width="1.4"/><text x="-102" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#171715">HTML</text><text x="-102" y="65" text-anchor="middle" font-size="9" fill="#696862">SITE</text><line x1="-66" y1="54" x2="-42" y2="54" stroke="#171715" stroke-width="1.4"/><polygon points="-42,50 -34,54 -42,58" fill="#171715"/><rect x="-34" y="32" width="84" height="44" rx="4" fill="#171715"/><text x="8" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">AI SUMMARY</text><text x="8" y="65" text-anchor="middle" font-size="9" fill="#f3dfce">1 ANSWER</text><line x1="50" y1="54" x2="82" y2="54" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="82,50 90,54 82,58" fill="#b96732"/><rect x="94" y="48" width="22" height="12" rx="2" fill="#ff5a24"/><rect x="118" y="48" width="24" height="12" rx="2" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="-138" y="101" font-size="11" font-weight="700" fill="#b96732">"Far fewer people click through"</text><text x="-138" y="121" font-size="10" fill="#696862">User stays on the synthesized answer</text><line x1="-150" y1="158" x2="150" y2="158" stroke="#d8d6cf" stroke-width="1"/><text x="-150" y="176" font-size="9.5" fill="#696862">Google Cloud Blog · Dec 15, 2026 (removed · HTTP 404)</text></g>`;
  }

  if (noteId === "cloudflare-ai-attacks-autonomous-waf") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-168" y="-175" width="336" height="390" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><rect x="-148" y="-155" width="296" height="92" rx="10" fill="#f3dfce"/><text x="0" y="-102" text-anchor="middle" font-size="38" font-weight="700" fill="#171715">+3.000%</text><text x="0" y="-76" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1" fill="#b96732">INCIDENT RESPONSE · DAL 1 DIC</text><rect x="-148" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="-102" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/backup.zip</text><rect x="-46" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="0" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/.env</text><rect x="56" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="102" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/api/admin</text><line x1="-102" y1="-4" x2="-30" y2="28" stroke="#696862" stroke-width="1.4"/><line x1="0" y1="-4" x2="0" y2="28" stroke="#696862" stroke-width="1.4"/><line x1="102" y1="-4" x2="30" y2="28" stroke="#696862" stroke-width="1.4"/><circle cx="-30" cy="28" r="3" fill="#ff5a24"/><circle cx="0" cy="28" r="3" fill="#ff5a24"/><circle cx="30" cy="28" r="3" fill="#ff5a24"/><rect x="-148" y="32" width="296" height="64" rx="10" fill="#171715"/><text x="0" y="57" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.1" fill="#ff5a24">FINESTRA STATEFUL · ~10 MIN</text><text x="0" y="79" text-anchor="middle" font-size="12" fill="#f7f5ee">Anomalie + ML + LLM su Workers AI</text><line x1="0" y1="96" x2="0" y2="124" stroke="#b96732" stroke-width="1.8"/><polygon points="-5,120 5,120 0,128" fill="#b96732"/><rect x="-148" y="130" width="296" height="64" rx="10" fill="#f7f5ee" stroke="#b96732" stroke-width="1.5"/><text x="0" y="153" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1" fill="#696862">REGOLA PROPOSTA · BETA ALERT</text><text x="0" y="177" text-anchor="middle" font-size="14" font-weight="700" fill="#171715">TLS JA4 · ASN · Percorsi</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-168" y="-175" width="336" height="390" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><rect x="-148" y="-155" width="296" height="92" rx="10" fill="#f3dfce"/><text x="0" y="-102" text-anchor="middle" font-size="38" font-weight="700" fill="#171715">+3,000%</text><text x="0" y="-76" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1" fill="#b96732">INCIDENT RESPONSE · SINCE DEC 1</text><rect x="-148" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="-102" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/backup.zip</text><rect x="-46" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="0" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/.env</text><rect x="56" y="-38" width="92" height="34" rx="7" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/><text x="102" y="-17" text-anchor="middle" font-size="11" font-weight="600" fill="#696862">/api/admin</text><line x1="-102" y1="-4" x2="-30" y2="28" stroke="#696862" stroke-width="1.4"/><line x1="0" y1="-4" x2="0" y2="28" stroke="#696862" stroke-width="1.4"/><line x1="102" y1="-4" x2="30" y2="28" stroke="#696862" stroke-width="1.4"/><circle cx="-30" cy="28" r="3" fill="#ff5a24"/><circle cx="0" cy="28" r="3" fill="#ff5a24"/><circle cx="30" cy="28" r="3" fill="#ff5a24"/><rect x="-148" y="32" width="296" height="64" rx="10" fill="#171715"/><text x="0" y="57" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.1" fill="#ff5a24">STATEFUL WINDOW · ~10 MIN</text><text x="0" y="79" text-anchor="middle" font-size="12" fill="#f7f5ee">Anomalies + ML + LLM on Workers AI</text><line x1="0" y1="96" x2="0" y2="124" stroke="#b96732" stroke-width="1.8"/><polygon points="-5,120 5,120 0,128" fill="#b96732"/><rect x="-148" y="130" width="296" height="64" rx="10" fill="#f7f5ee" stroke="#b96732" stroke-width="1.5"/><text x="0" y="153" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1" fill="#696862">RECOMMENDED RULE · ALERT BETA</text><text x="0" y="177" text-anchor="middle" font-size="14" font-weight="700" fill="#171715">TLS JA4 · ASN · Request Paths</text></g>`;
  }

  if (noteId === "claude-opus-5-6-sonnet-5-6-thinking-safeguards") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-144" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">ANTHROPIC · CLAUDE 5.6</text><rect x="38" y="-160" width="110" height="24" rx="12" fill="#ff5a24"/><text x="93" y="-144" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">THINKING ON</text><line x1="-145" y1="-128" x2="145" y2="-128" stroke="#d8d6cf" stroke-width="1"/><rect x="-145" y="-114" width="290" height="106" rx="10" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-129" y="-90" font-size="12" font-weight="700" letter-spacing="1" fill="#b96732">CLAUDE OPUS 5.6</text><text x="129" y="-90" font-size="11" font-weight="700" text-anchor="end" fill="#696862">1M CONTESTO</text><text x="-129" y="-56" font-size="26" font-weight="700" fill="#171715">$4 / $20</text><text x="129" y="-56" font-size="11" font-weight="700" text-anchor="end" fill="#696862">per 1M in/out</text><text x="-129" y="-28" font-size="11" fill="#696862">AutomationBench 63% · BenchCAD 91,4%</text><rect x="-145" y="4" width="290" height="106" rx="10" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-129" y="28" font-size="12" font-weight="700" letter-spacing="1" fill="#171715">CLAUDE SONNET 5.6</text><text x="129" y="28" font-size="11" font-weight="700" text-anchor="end" fill="#696862">DEFAULT FREE</text><text x="-129" y="62" font-size="26" font-weight="700" fill="#171715">$2 / $10</text><text x="129" y="62" font-size="11" font-weight="700" text-anchor="end" fill="#696862">per 1M in/out</text><text x="-129" y="90" font-size="11" fill="#696862">Audit 540 pag. 94% · effort: low..xhigh</text><rect x="-145" y="122" width="290" height="48" rx="8" fill="#171715"/><text x="0" y="143" font-size="11" font-weight="700" letter-spacing="1.1" text-anchor="middle" fill="#f7f5ee">SAFEGUARD RUNTIME &amp; FALLBACK</text><text x="0" y="160" font-size="10" text-anchor="middle" fill="#f3dfce">CB-2 Bio · Cyber · Crypto · ZDR / EFS Enterprise</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-144" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">ANTHROPIC · CLAUDE 5.6</text><rect x="38" y="-160" width="110" height="24" rx="12" fill="#ff5a24"/><text x="93" y="-144" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">THINKING ON</text><line x1="-145" y1="-128" x2="145" y2="-128" stroke="#d8d6cf" stroke-width="1"/><rect x="-145" y="-114" width="290" height="106" rx="10" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-129" y="-90" font-size="12" font-weight="700" letter-spacing="1" fill="#b96732">CLAUDE OPUS 5.6</text><text x="129" y="-90" font-size="11" font-weight="700" text-anchor="end" fill="#696862">1M CONTEXT</text><text x="-129" y="-56" font-size="26" font-weight="700" fill="#171715">$4 / $20</text><text x="129" y="-56" font-size="11" font-weight="700" text-anchor="end" fill="#696862">per 1M in/out</text><text x="-129" y="-28" font-size="11" fill="#696862">AutomationBench 63% · BenchCAD 91.4%</text><rect x="-145" y="4" width="290" height="106" rx="10" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-129" y="28" font-size="12" font-weight="700" letter-spacing="1" fill="#171715">CLAUDE SONNET 5.6</text><text x="129" y="28" font-size="11" font-weight="700" text-anchor="end" fill="#696862">FREE DEFAULT</text><text x="-129" y="62" font-size="26" font-weight="700" fill="#171715">$2 / $10</text><text x="129" y="62" font-size="11" font-weight="700" text-anchor="end" fill="#696862">per 1M in/out</text><text x="-129" y="90" font-size="11" fill="#696862">540-page audit 94% · effort: low..xhigh</text><rect x="-145" y="122" width="290" height="48" rx="8" fill="#171715"/><text x="0" y="143" font-size="11" font-weight="700" letter-spacing="1.1" text-anchor="middle" fill="#f7f5ee">RUNTIME SAFEGUARDS &amp; FALLBACK</text><text x="0" y="160" font-size="10" text-anchor="middle" fill="#f3dfce">CB-2 Bio · Cyber · Crypto · ZDR / EFS Enterprise</text></g>`;
  }

  if (noteId === "gpt-live-1-2-full-duplex-video-operations") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="108" rx="12" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-147" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">WEBRTC FULL-DUPLEX</text><rect x="48" y="-163" width="100" height="24" rx="12" fill="#ff5a24"/><text x="98" y="-147" text-anchor="middle" font-size="11" font-weight="700" fill="#f7f5ee">$0,07 / min</text><rect x="-145" y="-128" width="90" height="44" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-100" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">VIDEO LIVE</text><text x="-100" y="-94" text-anchor="middle" font-size="10" fill="#696862">Camera / Schermo</text><rect x="-45" y="-128" width="90" height="44" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="0" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIO IN</text><text x="0" y="-94" text-anchor="middle" font-size="10" fill="#696862">$0,05 audio</text><rect x="55" y="-128" width="93" height="44" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="101" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIO OUT</text><text x="101" y="-94" text-anchor="middle" font-size="10" fill="#696862">$0,02 standby</text><line x1="-82" y1="-67" x2="-82" y2="-38" stroke="#171715" stroke-width="1.5"/><polygon points="-87,-42 -77,-42 -82,-34" fill="#171715"/><line x1="82" y1="-67" x2="82" y2="-38" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="77,-42 87,-42 82,-34" fill="#b96732"/><rect x="-165" y="-32" width="156" height="102" rx="12" fill="#171715"/><text x="-147" y="-7" font-size="10" font-weight="700" letter-spacing="1.2" fill="#f3dfce">CANALE LIVE</text><text x="-147" y="16" font-size="15" font-weight="700" fill="#f7f5ee">GPT-Live-1.2</text><text x="-147" y="36" font-size="11" fill="#d8d6cf">Voce e visione a</text><text x="-147" y="52" font-size="11" fill="#d8d6cf">bassa latenza</text><line x1="-9" y1="19" x2="9" y2="19" stroke="#ff5a24" stroke-width="2"/><polygon points="5,14 13,19 5,24" fill="#ff5a24"/><rect x="13" y="-32" width="152" height="102" rx="12" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="29" y="-7" font-size="10" font-weight="700" letter-spacing="1.2" fill="#b96732">DELEGA</text><text x="29" y="16" font-size="15" font-weight="700" fill="#171715">Backend / Tool</text><text x="29" y="36" font-size="11" fill="#696862">ERP, manuali, API</text><text x="29" y="52" font-size="11" fill="#696862">Fatturati a token</text><line x1="0" y1="70" x2="0" y2="98" stroke="#696862" stroke-width="1.5"/><rect x="-165" y="98" width="330" height="94" rx="12" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="-145" y="123" font-size="11" font-weight="700" letter-spacing="1.4" fill="#171715">CONTROLLI AZIENDALI</text><rect x="-145" y="136" width="140" height="42" rx="8" fill="#f3dfce"/><text x="-75" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">PRIVACY IN FRAME</text><text x="-75" y="169" text-anchor="middle" font-size="10" fill="#696862">Mascheramento + opt-in</text><rect x="7" y="136" width="140" height="42" rx="8" fill="#f3dfce"/><text x="77" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIT TRAIL</text><text x="77" y="169" text-anchor="middle" font-size="10" fill="#696862">Frame + log istruzioni</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="108" rx="12" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-147" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">WEBRTC FULL-DUPLEX</text><rect x="48" y="-163" width="100" height="24" rx="12" fill="#ff5a24"/><text x="98" y="-147" text-anchor="middle" font-size="11" font-weight="700" fill="#f7f5ee">$0.07 / min</text><rect x="-145" y="-128" width="90" height="44" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-100" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">VIDEO LIVE</text><text x="-100" y="-94" text-anchor="middle" font-size="10" fill="#696862">Camera / Screen</text><rect x="-45" y="-128" width="90" height="44" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="0" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIO IN</text><text x="0" y="-94" text-anchor="middle" font-size="10" fill="#696862">$0.05 audio</text><rect x="55" y="-128" width="93" height="44" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="101" y="-109" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIO OUT</text><text x="101" y="-94" text-anchor="middle" font-size="10" fill="#696862">$0.02 standby</text><line x1="-82" y1="-67" x2="-82" y2="-38" stroke="#171715" stroke-width="1.5"/><polygon points="-87,-42 -77,-42 -82,-34" fill="#171715"/><line x1="82" y1="-67" x2="82" y2="-38" stroke="#b96732" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="77,-42 87,-42 82,-34" fill="#b96732"/><rect x="-165" y="-32" width="156" height="102" rx="12" fill="#171715"/><text x="-147" y="-7" font-size="10" font-weight="700" letter-spacing="1.2" fill="#f3dfce">REAL-TIME LOOP</text><text x="-147" y="16" font-size="15" font-weight="700" fill="#f7f5ee">GPT-Live-1.2</text><text x="-147" y="36" font-size="11" fill="#d8d6cf">Low-latency voice</text><text x="-147" y="52" font-size="11" fill="#d8d6cf">and live vision</text><line x1="-9" y1="19" x2="9" y2="19" stroke="#ff5a24" stroke-width="2"/><polygon points="5,14 13,19 5,24" fill="#ff5a24"/><rect x="13" y="-32" width="152" height="102" rx="12" fill="#f3dfce" stroke="#b96732" stroke-width="1.5"/><text x="29" y="-7" font-size="10" font-weight="700" letter-spacing="1.2" fill="#b96732">DELEGATION</text><text x="29" y="16" font-size="15" font-weight="700" fill="#171715">Backend / Tools</text><text x="29" y="36" font-size="11" fill="#696862">ERP, manuals, API</text><text x="29" y="52" font-size="11" fill="#696862">Token-billed tasks</text><line x1="0" y1="70" x2="0" y2="98" stroke="#696862" stroke-width="1.5"/><rect x="-165" y="98" width="330" height="94" rx="12" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="-145" y="123" font-size="11" font-weight="700" letter-spacing="1.4" fill="#171715">ENTERPRISE CONTROLS</text><rect x="-145" y="136" width="140" height="42" rx="8" fill="#f3dfce"/><text x="-75" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">IN-FRAME PRIVACY</text><text x="-75" y="169" text-anchor="middle" font-size="10" fill="#696862">Masking + push-to-show</text><rect x="7" y="136" width="140" height="42" rx="8" fill="#f3dfce"/><text x="77" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">AUDIT TRAIL</text><text x="77" y="169" text-anchor="middle" font-size="10" fill="#696862">Frames + tool logs</text></g>`;
  }

  if (noteId === "mistral-5-nano-flash-nemochonks-open-weight") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-144" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">MISTRAL 5 / NEMOCHONKS</text><line x1="-145" y1="-132" x2="145" y2="-132" stroke="#d8d6cf" stroke-width="1"/><rect x="-145" y="-118" width="290" height="118" rx="10" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-129" y="-92" font-size="12" font-weight="700" letter-spacing="1" fill="#b96732">MISTRAL 5 NANO</text><text x="129" y="-92" font-size="11" font-weight="700" text-anchor="end" fill="#696862">1x GPU HOPPER</text><text x="-129" y="-56" font-size="30" font-weight="700" fill="#171715">95B</text><text x="-66" y="-56" font-size="13" fill="#696862">totali</text><text x="129" y="-56" font-size="22" font-weight="700" text-anchor="end" fill="#ff5a24">7B attivi</text><rect x="-129" y="-40" width="258" height="8" rx="4" fill="#f7f5ee"/><rect x="-129" y="-40" width="24" height="8" rx="4" fill="#ff5a24"/><text x="-129" y="-14" font-size="11" fill="#696862">API preview: $0,105 in / $0,30 out per 1M</text><rect x="-145" y="14" width="290" height="118" rx="10" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-129" y="40" font-size="12" font-weight="700" letter-spacing="1" fill="#171715">MISTRAL 5 FLASH</text><text x="129" y="40" font-size="11" font-weight="700" text-anchor="end" fill="#696862">NODO MULTI-GPU</text><text x="-129" y="76" font-size="30" font-weight="700" fill="#171715">422B</text><text x="-48" y="76" font-size="13" fill="#696862">totali</text><text x="129" y="76" font-size="22" font-weight="700" text-anchor="end" fill="#b96732">24B attivi</text><rect x="-129" y="92" width="258" height="8" rx="4" fill="#d8d6cf"/><rect x="-129" y="92" width="18" height="8" rx="4" fill="#b96732"/><text x="-129" y="118" font-size="11" fill="#696862">API preview: $0,21 in / $0,60 out per 1M</text><rect x="-145" y="146" width="290" height="26" rx="6" fill="#171715"/><text x="0" y="163" font-size="11" font-weight="700" letter-spacing="1" text-anchor="middle" fill="#f7f5ee">CONTESTO 1M · MULTIMODALE · OPEN-WEIGHT</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-145" y="-144" font-size="11" font-weight="700" letter-spacing="1.4" fill="#696862">MISTRAL 5 / NEMOCHONKS</text><line x1="-145" y1="-132" x2="145" y2="-132" stroke="#d8d6cf" stroke-width="1"/><rect x="-145" y="-118" width="290" height="118" rx="10" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-129" y="-92" font-size="12" font-weight="700" letter-spacing="1" fill="#b96732">MISTRAL 5 NANO</text><text x="129" y="-92" font-size="11" font-weight="700" text-anchor="end" fill="#696862">1x HOPPER GPU</text><text x="-129" y="-56" font-size="30" font-weight="700" fill="#171715">95B</text><text x="-66" y="-56" font-size="13" fill="#696862">total</text><text x="129" y="-56" font-size="22" font-weight="700" text-anchor="end" fill="#ff5a24">7B active</text><rect x="-129" y="-40" width="258" height="8" rx="4" fill="#f7f5ee"/><rect x="-129" y="-40" width="24" height="8" rx="4" fill="#ff5a24"/><text x="-129" y="-14" font-size="11" fill="#696862">API preview: $0.105 in / $0.30 out per 1M</text><rect x="-145" y="14" width="290" height="118" rx="10" fill="#f7f5ee" stroke="#171715" stroke-width="1.2"/><text x="-129" y="40" font-size="12" font-weight="700" letter-spacing="1" fill="#171715">MISTRAL 5 FLASH</text><text x="129" y="40" font-size="11" font-weight="700" text-anchor="end" fill="#696862">MULTI-GPU NODE</text><text x="-129" y="76" font-size="30" font-weight="700" fill="#171715">422B</text><text x="-48" y="76" font-size="13" fill="#696862">total</text><text x="129" y="76" font-size="22" font-weight="700" text-anchor="end" fill="#b96732">24B active</text><rect x="-129" y="92" width="258" height="8" rx="4" fill="#d8d6cf"/><rect x="-129" y="92" width="18" height="8" rx="4" fill="#b96732"/><text x="-129" y="118" font-size="11" fill="#696862">API preview: $0.21 in / $0.60 out per 1M</text><rect x="-145" y="146" width="290" height="26" rx="6" fill="#171715"/><text x="0" y="163" font-size="11" font-weight="700" letter-spacing="1" text-anchor="middle" fill="#f7f5ee">1M CONTEXT · MULTIMODAL · OPEN-WEIGHT</text></g>`;
  }

  if (noteId === "nvidia-auto-ontology-business-context-agents") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-180" width="340" height="405" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><rect x="-140" y="-152" width="280" height="62" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="0" y="-126" text-anchor="middle" font-size="13" font-weight="700" fill="#171715">SCHEMA SQL + LOG QUERY</text><text x="0" y="-104" text-anchor="middle" font-size="11" fill="#696862">Metadati · Bozza automatica</text><line x1="0" y1="-90" x2="0" y2="-66" stroke="#b96732" stroke-width="1.8"/><polygon points="-5,-68 5,-68 0,-60" fill="#b96732"/><rect x="-140" y="-60" width="280" height="92" rx="8" fill="#171715" stroke="#ff5a24" stroke-width="2"/><rect x="-86" y="-48" width="172" height="20" rx="10" fill="#ff5a24"/><text x="0" y="-34" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">CERTIFICAZIONE UMANA</text><text x="0" y="-8" text-anchor="middle" font-size="15" font-weight="700" fill="#f7f5ee">ONTOLOGIA SEMANTICA</text><text x="0" y="14" text-anchor="middle" font-size="11" fill="#f3dfce">Terms · SQL Attributes · Joins</text><line x1="0" y1="32" x2="0" y2="56" stroke="#171715" stroke-width="1.8"/><polygon points="-5,54 5,54 0,62" fill="#171715"/><rect x="-140" y="62" width="280" height="66" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="0" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="#171715">MCP · REST API · CLI</text><text x="0" y="112" text-anchor="middle" font-size="11" fill="#696862">Agenti Analytics · Apache Ossie</text><line x1="-140" y1="150" x2="140" y2="150" stroke="#d8d6cf" stroke-width="1.2"/><text x="0" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#696862">BENCHMARK NVIDIA (DIC 2026)</text><text x="0" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#b96732">BIRD-Interact 24,9%  |  BEAVER 14,1%</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-170" y="-180" width="340" height="405" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><rect x="-140" y="-152" width="280" height="62" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1.2"/><text x="0" y="-126" text-anchor="middle" font-size="13" font-weight="700" fill="#171715">SQL SCHEMA + QUERY LOG</text><text x="0" y="-104" text-anchor="middle" font-size="11" fill="#696862">Metadata · Automated draft</text><line x1="0" y1="-90" x2="0" y2="-66" stroke="#b96732" stroke-width="1.8"/><polygon points="-5,-68 5,-68 0,-60" fill="#b96732"/><rect x="-140" y="-60" width="280" height="92" rx="8" fill="#171715" stroke="#ff5a24" stroke-width="2"/><rect x="-86" y="-48" width="172" height="20" rx="10" fill="#ff5a24"/><text x="0" y="-34" text-anchor="middle" font-size="10" font-weight="700" fill="#f7f5ee">HUMAN CERTIFICATION</text><text x="0" y="-8" text-anchor="middle" font-size="15" font-weight="700" fill="#f7f5ee">SEMANTIC ONTOLOGY</text><text x="0" y="14" text-anchor="middle" font-size="11" fill="#f3dfce">Terms · SQL Attributes · Joins</text><line x1="0" y1="32" x2="0" y2="56" stroke="#171715" stroke-width="1.8"/><polygon points="-5,54 5,54 0,62" fill="#171715"/><rect x="-140" y="62" width="280" height="66" rx="8" fill="#f7f5ee" stroke="#171715" stroke-width="1.5"/><text x="0" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="#171715">MCP · REST API · CLI</text><text x="0" y="112" text-anchor="middle" font-size="11" fill="#696862">Analytics Agents · Apache Ossie</text><line x1="-140" y1="150" x2="140" y2="150" stroke="#d8d6cf" stroke-width="1.2"/><text x="0" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#696862">NVIDIA BENCHMARKS (DEC 2026)</text><text x="0" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#b96732">BIRD-Interact 24.9%  |  BEAVER 14.1%</text></g>`;
  }

  if (noteId === "gemini-decision-2-multimodal-decision-model") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="365" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.4">DECISIONS API · SINGOLO PASSAGGIO</text><rect x="-140" y="-124" width="280" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-124" y="-98" font-size="14" font-weight="700" fill="#171715">262K CONTESTO CONDIVISO</text><text x="-124" y="-79" font-size="11" fill="#696862">Testo · Immagini · Audio · Video · PDF</text><line x1="0" y1="-66" x2="0" y2="-40" stroke="#171715" stroke-width="1.5"/><polygon points="-5,-42 5,-42 0,-34" fill="#171715"/><rect x="-140" y="-32" width="280" height="142" rx="8" fill="#171715"/><text x="-124" y="-6" font-size="11" font-weight="700" fill="#f3dfce" letter-spacing="1.2">FINO A 1.000 DOMANDE TIPIZZATE</text><text x="-124" y="24" font-size="12" fill="#f7f5ee">noul · policy_ok</text><rect x="20" y="13" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="13" width="78" height="10" rx="5" fill="#ff5a24"/><text x="112" y="23" font-size="11" font-weight="700" fill="#f7f5ee">0,94</text><text x="-124" y="56" font-size="12" fill="#f7f5ee">choice · coda</text><rect x="20" y="45" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="45" width="68" height="10" rx="5" fill="#b96732"/><text x="112" y="55" font-size="11" font-weight="700" fill="#f7f5ee">0,81</text><text x="-124" y="88" font-size="12" fill="#f7f5ee">score · rubrica</text><rect x="20" y="77" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="77" width="52" height="10" rx="5" fill="#f3dfce"/><text x="112" y="87" font-size="11" font-weight="700" fill="#f7f5ee">4,2/5</text><rect x="-140" y="124" width="134" height="48" rx="8" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-126" y="146" font-size="15" font-weight="700" fill="#ff5a24">$0,10 / 1M</text><text x="-126" y="162" font-size="10" fill="#696862">INPUT · $0 OUTPUT</text><rect x="6" y="124" width="134" height="48" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="20" y="146" font-size="15" font-weight="700" fill="#171715">120–170 ms</text><text x="20" y="162" font-size="10" fill="#696862">LATENZA API DICHIARATA</text></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="365" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-142" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.4">DECISIONS API · SINGLE PREFILL</text><rect x="-140" y="-124" width="280" height="58" rx="8" fill="#f3dfce" stroke="#b96732" stroke-width="1"/><text x="-124" y="-98" font-size="14" font-weight="700" fill="#171715">262K SHARED CONTEXT</text><text x="-124" y="-79" font-size="11" fill="#696862">Text · Image · Audio · Video · PDF</text><line x1="0" y1="-66" x2="0" y2="-40" stroke="#171715" stroke-width="1.5"/><polygon points="-5,-42 5,-42 0,-34" fill="#171715"/><rect x="-140" y="-32" width="280" height="142" rx="8" fill="#171715"/><text x="-124" y="-6" font-size="11" font-weight="700" fill="#f3dfce" letter-spacing="1.2">UP TO 1,000 TYPED QUESTIONS</text><text x="-124" y="24" font-size="12" fill="#f7f5ee">noul · policy_ok</text><rect x="20" y="13" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="13" width="78" height="10" rx="5" fill="#ff5a24"/><text x="112" y="23" font-size="11" font-weight="700" fill="#f7f5ee">0.94</text><text x="-124" y="56" font-size="12" fill="#f7f5ee">choice · queue</text><rect x="20" y="45" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="45" width="68" height="10" rx="5" fill="#b96732"/><text x="112" y="55" font-size="11" font-weight="700" fill="#f7f5ee">0.81</text><text x="-124" y="88" font-size="12" fill="#f7f5ee">score · rubric</text><rect x="20" y="77" width="84" height="10" rx="5" fill="#696862"/><rect x="20" y="77" width="52" height="10" rx="5" fill="#f3dfce"/><text x="112" y="87" font-size="11" font-weight="700" fill="#f7f5ee">4.2/5</text><rect x="-140" y="124" width="134" height="48" rx="8" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-126" y="146" font-size="15" font-weight="700" fill="#ff5a24">$0.10 / 1M</text><text x="-126" y="162" font-size="10" fill="#696862">INPUT · $0 OUTPUT</text><rect x="6" y="124" width="134" height="48" rx="8" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1"/><text x="20" y="146" font-size="15" font-weight="700" fill="#171715">120–170 ms</text><text x="20" y="162" font-size="10" fill="#696862">DECLARED API LATENCY</text></g>`;
  }

  if (noteId === "nvidia-nemotron-3-5-decision-8b-ai-agents") {
    return lang === "it"
      ? `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-144" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.1">NEMOTRON 3.5 DECISION · 8B</text><text x="-140" y="-88" font-size="52" font-weight="700" fill="#171715">18 ms</text><text x="-140" y="-64" font-size="11" font-weight="700" fill="#b96732" letter-spacing="0.8">LATENZA MEDIANA · RTX PRO 6000</text><line x1="-140" y1="-46" x2="140" y2="-46" stroke="#d8d6cf" stroke-width="1"/><rect x="-140" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-96" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">STATO</text><rect x="-44" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="0" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">DOMANDA</text><rect x="52" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="96" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">OPZIONI</text><line x1="0" y1="-2" x2="0" y2="18" stroke="#696862" stroke-width="1.5"/><polygon points="-5,16 5,16 0,23" fill="#696862"/><rect x="-140" y="26" width="280" height="28" rx="6" fill="#171715"/><text x="0" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#f7f5ee" letter-spacing="0.8">SINGOLO PASSAGGIO · 128K CTX</text><text x="-140" y="78" font-size="11" font-weight="700" fill="#171715">A · ESEGUI TOOL</text><text x="140" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#ff5a24">0.89</text><rect x="-140" y="84" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="84" width="249" height="8" rx="4" fill="#ff5a24"/><text x="-140" y="116" font-size="11" font-weight="700" fill="#171715">B · PASSA A LLM</text><text x="140" y="116" text-anchor="end" font-size="11" font-weight="700" fill="#b96732">0.08</text><rect x="-140" y="122" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="122" width="28" height="8" rx="4" fill="#b96732"/><text x="-140" y="154" font-size="11" font-weight="700" fill="#171715">C · ESCALATION</text><text x="140" y="154" text-anchor="end" font-size="11" font-weight="700" fill="#696862">0.03</text><rect x="-140" y="160" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="160" width="12" height="8" rx="4" fill="#696862"/></g>`
      : `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif"><rect x="-165" y="-175" width="330" height="360" rx="14" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.5"/><text x="-140" y="-144" font-size="11" font-weight="700" fill="#696862" letter-spacing="1.1">NEMOTRON 3.5 DECISION · 8B</text><text x="-140" y="-88" font-size="52" font-weight="700" fill="#171715">18 ms</text><text x="-140" y="-64" font-size="11" font-weight="700" fill="#b96732" letter-spacing="0.8">MEDIAN LATENCY · RTX PRO 6000</text><line x1="-140" y1="-46" x2="140" y2="-46" stroke="#d8d6cf" stroke-width="1"/><rect x="-140" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="-96" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">STATE</text><rect x="-44" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="0" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">QUESTION</text><rect x="52" y="-30" width="88" height="28" rx="6" fill="#f3dfce" stroke="#d8d6cf" stroke-width="1"/><text x="96" y="-12" text-anchor="middle" font-size="11" font-weight="700" fill="#171715">OPTIONS</text><line x1="0" y1="-2" x2="0" y2="18" stroke="#696862" stroke-width="1.5"/><polygon points="-5,16 5,16 0,23" fill="#696862"/><rect x="-140" y="26" width="280" height="28" rx="6" fill="#171715"/><text x="0" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#f7f5ee" letter-spacing="0.8">SINGLE FORWARD PASS · 128K CTX</text><text x="-140" y="78" font-size="11" font-weight="700" fill="#171715">A · RUN TOOL</text><text x="140" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#ff5a24">0.89</text><rect x="-140" y="84" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="84" width="249" height="8" rx="4" fill="#ff5a24"/><text x="-140" y="116" font-size="11" font-weight="700" fill="#171715">B · ROUTE TO LLM</text><text x="140" y="116" text-anchor="end" font-size="11" font-weight="700" fill="#b96732">0.08</text><rect x="-140" y="122" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="122" width="28" height="8" rx="4" fill="#b96732"/><text x="-140" y="154" font-size="11" font-weight="700" fill="#171715">C · ESCALATE</text><text x="140" y="154" text-anchor="end" font-size="11" font-weight="700" fill="#696862">0.03</text><rect x="-140" y="160" width="280" height="8" rx="4" fill="#d8d6cf"/><rect x="-140" y="160" width="12" height="8" rx="4" fill="#696862"/></g>`;
  }

  if (noteId === "openai-skydive-chatgpt-macos-computer-use") {
    const copy = lang === "it"
      ? { badge: "FLUSSO LIVE", mode: "VIDEO CONTINUO", sub: "CONTROLLO DESKTOP MACOS", action: "AZIONE DIRETTA" }
      : { badge: "LIVE STREAM", mode: "CONTINUOUS VIDEO", sub: "MACOS DESKTOP CONTROL", action: "DIRECT ACTION" };
    return `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif">
      <!-- Subtle backdrop frame -->
      <rect x="-156" y="-142" width="312" height="202" rx="16" fill="#f7f5ee" stroke="#171715" stroke-width="2.2"/>
      <!-- macOS top bar -->
      <path d="M-156 -110 H156" stroke="#d8d6cf" stroke-width="1.5"/>
      <circle cx="-136" cy="-126" r="4.5" fill="#ff5a24"/>
      <circle cx="-121" cy="-126" r="4.5" fill="#b96732"/>
      <circle cx="-106" cy="-126" r="4.5" fill="#d8d6cf"/>
      <!-- Live video stream pill -->
      <rect x="44" y="-135" width="98" height="18" rx="9" fill="#f3dfce"/>
      <circle cx="57" cy="-126" r="3.5" fill="#ff5a24"/>
      <text x="67" y="-122" font-size="9.5" font-weight="700" letter-spacing="0.9" fill="#b96732">${xml(copy.badge)}</text>
      <!-- Left app pane -->
      <rect x="-138" y="-92" width="114" height="134" rx="8" fill="#efede6" stroke="#d8d6cf" stroke-width="1.2"/>
      <rect x="-126" y="-76" width="66" height="8" rx="4" fill="#d8d6cf"/>
      <rect x="-126" y="-58" width="90" height="7" rx="3.5" fill="#d8d6cf"/>
      <rect x="-126" y="-42" width="76" height="7" rx="3.5" fill="#d8d6cf"/>
      <rect x="-126" y="-14" width="90" height="40" rx="6" fill="#f7f5ee" stroke="#d8d6cf" stroke-width="1.2"/>
      <path d="M-114 14 L-96 -2 L-78 8 L-52 -6" fill="none" stroke="#b96732" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Right active target pane -->
      <rect x="-10" y="-92" width="148" height="134" rx="8" fill="#ffffff" stroke="#d8d6cf" stroke-width="1.2"/>
      <rect x="4" y="-76" width="120" height="44" rx="6" fill="#f3dfce" stroke="#ff5a24" stroke-width="1.6"/>
      <text x="64" y="-50" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="0.8" fill="#171715">${xml(copy.action)}</text>
      <!-- Focus scan brackets around live target -->
      <path d="M-1 -66 V-81 H14 M114 -81 H129 V-66 M-1 -42 V-27 H14 M114 -27 H129 V-42" fill="none" stroke="#ff5a24" stroke-width="2" stroke-linecap="round"/>
      <!-- Minimal timeline / frame strip inside window -->
      <rect x="4" y="-12" width="120" height="10" rx="5" fill="#efede6"/>
      <rect x="4" y="-12" width="84" height="10" rx="5" fill="#b96732"/>
      <circle cx="88" cy="-7" r="6" fill="#ff5a24"/>
      <text x="64" y="22" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="0.6" fill="#696862">GPT-6.1 TERRA</text>
      <!-- Precision pointer cursor -->
      <path d="M98 -44 L98 -16 L106 -23 L113 -12 L118 -15 L111 -26 L121 -27 Z" fill="#171715" stroke="#f7f5ee" stroke-width="1.5"/>
      <!-- Stream feedback connector -->
      <path d="M0 60 V96" stroke="#ff5a24" stroke-width="2.2" stroke-dasharray="5 5"/>
      <circle cx="0" cy="96" r="4.5" fill="#ff5a24"/>
      <!-- Bottom editorial metric / caption -->
      <rect x="-112" y="106" width="224" height="36" rx="18" fill="#171715"/>
      <text x="0" y="129" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1.4" fill="#f7f5ee">${xml(copy.mode)}</text>
      <text x="0" y="170" text-anchor="middle" font-size="13.5" font-weight="700" letter-spacing="1.5" fill="#696862">${xml(copy.sub)}</text>
    </g>`;
  }

  if (noteId === "openai-chatgpt-codex-energy-water") {
    return `<g transform="translate(960 285)" font-family="Arial, Helvetica, sans-serif">
      <circle r="126" fill="none" stroke="#d8d6cf" stroke-width="2"/>
      <circle r="103" fill="none" stroke="#d8d6cf" stroke-dasharray="5 8"/>
      <circle r="78" fill="#f3dfce"/>
      <path d="M8 -56 L-34 7 H-2 L-13 57 L38 -17 H6 Z" fill="#b96732"/>
      <text y="174" text-anchor="middle" font-size="39" font-weight="700" fill="#171715">${lang === "it" ? "0,33" : "0.33"} Wh</text>
      <text y="200" text-anchor="middle" font-size="15" letter-spacing="1.5" fill="#696862">${lang === "it" ? "RICHIESTA MEDIANA" : "MEDIAN QUERY"}</text>
    </g>`;
  }



  if (noteId === "digital-field-service-reports") {
    const copy = lang === "it"
      ? { report: "INTERVENTO", fields: ["Ore", "Materiali", "Foto", "Note"], erp: "GESTIONALE", site: "CANTIERE" }
      : { report: "FIELD REPORT", fields: ["Hours", "Materials", "Photos", "Notes"], erp: "ERP", site: "JOB SITE" };
    return `
      <g transform="translate(790 150)" font-family="Arial, Helvetica, sans-serif">
        <rect x="0" y="0" width="154" height="256" rx="22" fill="#f9f8f3" stroke="#33332e" stroke-width="3"/>
        <rect x="42" y="16" width="70" height="8" rx="4" fill="#33332e"/>
        <text x="18" y="60" font-size="14" font-weight="700" fill="#33332e">${xml(copy.report)}</text>
        ${copy.fields.map((field,i) => `<rect x="22" y="${78+i*34}" width="12" height="12" fill="none" stroke="#ff5a24" stroke-width="2"/><path d="M24 ${84+i*34} l4 4 l8 -10" fill="none" stroke="#ff5a24" stroke-width="2"/><text x="46" y="${90+i*34}" font-size="16" fill="#33332e">${xml(field)}</text>`).join("")}
        <path d="M77 256 V286 H248 V190" stroke="#ff5a24" stroke-width="3" stroke-dasharray="8 6" fill="none"/>
        <path d="M240 198 L248 186 L256 198" fill="none" stroke="#ff5a24" stroke-width="3"/>
        <rect x="181" y="56" width="134" height="124" rx="8" fill="none" stroke="#33332e" stroke-width="2.6"/>
        <path d="M181 80 H315 M207 104 H289 M207 122 H289 M207 140 H261" stroke="#88867d" stroke-width="2"/>
        <circle cx="193" cy="68" r="3" fill="#ff5a24"/>
        <text x="248" y="40" text-anchor="middle" fill="#6c6960" font-size="17">${xml(copy.erp)}</text>
        <text x="77" y="316" text-anchor="middle" fill="#6c6960" font-size="17">${xml(copy.site)}</text>
      </g>`;
  }

  if (noteId === "tokedex-ai-model-routing") {
    const copy = lang === "it"
      ? { request: "RICHIESTA", rule: "REGOLA / QUALITÀ + COSTO", eligible: "MODELLI AMMESSI", selected: "SELEZIONATO", trace: "TRACCIA / COSTO STIMATO" }
      : { request: "REQUEST", rule: "RULE / QUALITY + COST", eligible: "ELIGIBLE MODELS", selected: "SELECTED", trace: "TRACE / ESTIMATED COST" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">TOKEDEX / ROUTING</text>
        <path d="M0 19 H300" stroke="${faint}"/>
        <rect x="0" y="40" width="300" height="45" rx="6" fill="#f7f5ef" stroke="#a9a69d"/>
        <text x="150" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#171715">${xml(copy.request)}</text>
        <path d="M150 85 V105" stroke="#77746e" stroke-width="1.8"/>
        <rect x="0" y="105" width="300" height="46" rx="6" fill="#dedbd3"/>
        <text x="150" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">${xml(copy.rule)}</text>
        <path d="M150 151 V177 M46 177 H254 M46 177 V192 M150 177 V192 M254 177 V192" fill="none" stroke="#77746e" stroke-width="1.8"/>
        <text x="161" y="169" font-size="9" fill="#696862">${xml(copy.eligible)}</text>
        <rect x="0" y="192" width="92" height="52" rx="5" fill="#f7f5ef" stroke="#a9a69d"/>
        <rect x="104" y="192" width="92" height="52" rx="5" fill="#ff5a24" fill-opacity=".12" stroke="${orange}" stroke-width="2"/>
        <rect x="208" y="192" width="92" height="52" rx="5" fill="#f7f5ef" stroke="#a9a69d"/>
        <g text-anchor="middle" font-size="16" font-weight="700" fill="#171715"><text x="46" y="223">A</text><text x="150" y="223">B</text><text x="254" y="223">C</text></g>
        <text x="150" y="263" text-anchor="middle" font-size="10" font-weight="700" fill="${orange}">${xml(copy.selected)}</text>
        <path d="M150 272 V288" stroke="${orange}" stroke-width="1.8"/>
        <rect x="0" y="288" width="300" height="46" rx="6" fill="#f7f5ef" stroke="#a9a69d"/>
        <text x="150" y="316" text-anchor="middle" font-size="12" font-weight="700" fill="#696862">${xml(copy.trace)}</text>
      </g>`;
  }

  if (noteId === "gemini-4-live") {
    const copy = lang === "it"
      ? { label: "LATENZA / PRIMO AUDIO", score: "TAU VOICE V2 / PUNTEGGIO", footer: "DATI DICHIARATI DA GOOGLE" }
      : { label: "LATENCY / FIRST AUDIO", score: "TAU VOICE V2 / SCORE", footer: "GOOGLE-REPORTED RESULTS" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">${xml(copy.label)}</text>
        <path d="M0 19 H300" stroke="${faint}"/>
        <text x="0" y="83" font-size="68" font-weight="700" letter-spacing="-3" fill="#171715">390 ms</text>
        <path d="M0 115 H25 L34 106 L43 128 L54 87 L65 138 L76 102 L87 115 H113 L124 105 L135 125 L146 95 L157 132 L168 108 L179 115 H300" fill="none" stroke="${orange}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M0 151 H300" stroke="${faint}"/>
        <text x="0" y="180" font-size="12" font-weight="700" letter-spacing=".7" fill="#696862">${xml(copy.score)}</text>
        <text x="0" y="207" font-size="12" font-weight="600" fill="#696862">GEMINI 3.8 LIVE</text>
        <text x="300" y="207" text-anchor="end" font-size="16" font-weight="700" fill="#171715">65.1%</text>
        <rect x="0" y="217" width="300" height="13" rx="3" fill="#dedbd3"/>
        <rect x="0" y="217" width="195.3" height="13" rx="3" fill="#77746e"/>
        <text x="0" y="259" font-size="12" font-weight="600" fill="#696862">GEMINI 4 LIVE</text>
        <text x="300" y="259" text-anchor="end" font-size="16" font-weight="700" fill="${orange}">79.6%</text>
        <rect x="0" y="269" width="300" height="13" rx="3" fill="#dedbd3"/>
        <rect x="0" y="269" width="238.8" height="13" rx="3" fill="${orange}"/>
        <text x="0" y="338" font-size="11" font-weight="700" letter-spacing=".6" fill="#77746e">${xml(copy.footer)}</text>
      </g>`;
  }

  if (noteId === "amazon-ergo") {
    const copy = lang === "it"
      ? { total: "PARAMETRI TOTALI", active: "ATTIVI PER TOKEN", context: "CONTESTO", label: "ARCHITETTURA / MoE" }
      : { total: "TOTAL PARAMETERS", active: "ACTIVE PER TOKEN", context: "CONTEXT", label: "ARCHITECTURE / MoE" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">${xml(copy.label)}</text>
        <path d="M0 19 H300" stroke="${faint}"/>
        <text x="0" y="78" font-size="62" font-weight="700" letter-spacing="-3" fill="#171715">1.1T</text>
        <text x="2" y="100" font-size="12" font-weight="700" fill="#696862">${xml(copy.total)}</text>
        <rect x="0" y="123" width="300" height="22" rx="3" fill="#dedbd3"/>
        <rect x="0" y="123" width="15" height="22" rx="3" fill="${orange}"/>
        <path d="M7.5 145 V168 H30" fill="none" stroke="${orange}" stroke-width="1.8"/>
        <text x="0" y="221" font-size="52" font-weight="700" letter-spacing="-2" fill="${orange}">55B</text>
        <text x="2" y="243" font-size="12" font-weight="700" fill="#696862">${xml(copy.active)}</text>
        <path d="M0 271 H300" stroke="${faint}"/>
        <text x="0" y="317" font-size="34" font-weight="700" fill="#171715">1M</text>
        <text x="75" y="315" font-size="12" font-weight="700" fill="#696862">${xml(copy.context)} / TOKENS</text>
      </g>`;
  }

  if (noteId === "dr-tulu-2") {
    const copy = lang === "it"
      ? { corpus: "DOCUMENTI", environment: "AMBIENTE SIMULATO", agent: "AGENTE / 4B", feedback: "VALUTAZIONE", footer: "DR-ANYTHING / ALLENAI" }
      : { corpus: "DOCUMENTS", environment: "SIMULATED ENVIRONMENT", agent: "AGENT / 4B", feedback: "EVALUATION", footer: "DR-ANYTHING / ALLENAI" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">DR TULU 2 / RESEARCH</text>
        <path d="M0 19 H300" stroke="${faint}"/>
        <rect x="17" y="42" width="70" height="76" rx="5" fill="#dedbd3" stroke="#a9a69d"/>
        <rect x="10" y="49" width="70" height="76" rx="5" fill="#f7f5ef" stroke="#a9a69d"/>
        <path d="M23 66 H64 M23 78 H64 M23 90 H52" stroke="#696862" stroke-width="2"/>
        <text x="45" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#696862">${xml(copy.corpus)}</text>
        <path d="M93 85 H112 L105 79 M112 85 L105 91" fill="none" stroke="#77746e" stroke-width="1.8"/>
        <rect x="120" y="42" width="180" height="104" rx="10" fill="#f7f5ef" stroke="#a9a69d" stroke-dasharray="5 4"/>
        <text x="210" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#696862">${xml(copy.environment)}</text>
        <rect x="138" y="79" width="144" height="14" rx="3" fill="#dedbd3"/>
        <rect x="138" y="101" width="144" height="14" rx="3" fill="${orange}" opacity=".72"/>
        <rect x="138" y="123" width="100" height="9" rx="3" fill="#dedbd3"/>
        <path d="M210 146 V180 L204 172 M210 180 L216 172" fill="none" stroke="#77746e" stroke-width="1.8"/>
        <rect x="120" y="188" width="180" height="65" rx="9" fill="#22211e"/>
        <text x="210" y="228" text-anchor="middle" font-size="19" font-weight="700" fill="#f7f5ef">${xml(copy.agent)}</text>
        <path d="M120 220 H57 V275 H210 V260" stroke="${orange}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>
        <path d="M204 267 L210 260 L216 267" stroke="${orange}" stroke-width="2" fill="none"/>
        <text x="0" y="299" font-size="11" font-weight="700" fill="#696862">${xml(copy.feedback)}</text>
        <text x="0" y="338" font-size="12" font-weight="700" letter-spacing="1" fill="#77746e">${xml(copy.footer)}</text>
      </g>`;
  }

  if (noteId === "anthropic-rust-api-verification") {
    // Editorial chart: different measures at the initial stage, not a common pass-rate denominator.
    const copy = lang === "it"
      ? { phase: "APRILE 2026 / FASE INIZIALE", tests: "TEST SUPERATI", traffic: "INPUT COINCIDENTI", footer: "FONTE: ANTHROPIC" }
      : { phase: "APRIL 2026 / EARLY STAGE", tests: "TESTS PASSED", traffic: "MATCHING INPUTS", footer: "SOURCE: ANTHROPIC" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">${xml(copy.phase)}</text>
        <path d="M0 19 H300" stroke="#d8d6cf"/>
        <rect x="0" y="42" width="300" height="270" rx="13" fill="#f7f5ef" stroke="#d8d6cf" stroke-width="1.5"/>
        <text x="20" y="78" font-size="13" font-weight="700" letter-spacing="1" fill="#696862">${xml(copy.tests)}</text>
        <text x="20" y="127" font-size="43" font-weight="700" fill="#171715">~98%</text>
        <rect x="20" y="144" width="260" height="11" rx="5" fill="#dedbd3"/>
        <rect x="20" y="144" width="254.8" height="11" rx="5" fill="#363532"/>
        <path d="M20 174 H280" stroke="#d8d6cf"/>
        <text x="20" y="202" font-size="13" font-weight="700" letter-spacing="1" fill="#696862">${xml(copy.traffic)}</text>
        <text x="20" y="252" font-size="43" font-weight="700" fill="#ff5a24">~25%</text>
        <rect x="20" y="269" width="260" height="11" rx="5" fill="#dedbd3"/>
        <rect x="20" y="269" width="65" height="11" rx="5" fill="#ff5a24"/>
        <text x="0" y="338" font-size="12" font-weight="700" letter-spacing="1" fill="#77746e">${xml(copy.footer)}</text>
      </g>`;
  }

  if (noteId === "shared-inference-agent-isolation") {
    // Editorial schematic of shared infrastructure; not an exploit diagram.
    const copy = lang === "it"
      ? { boundary: "AMBIENTI SEPARATI", agent: "AGENTE", engine: "INFERENZA CONDIVISA", caption: "RISORSA COMUNE / GPU" }
      : { boundary: "SEPARATE ENVIRONMENTS", agent: "AGENT", engine: "SHARED INFERENCE", caption: "SHARED RESOURCE / GPU" };
    return `
      <g transform="translate(815 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="13" font-weight="700" letter-spacing="1.1" fill="#77746e">${xml(copy.boundary)}</text>
        <path d="M0 19 H300" stroke="#d8d6cf"/>
        <rect x="0" y="42" width="136" height="100" rx="12" fill="#f7f5ef" stroke="#a9a69d" stroke-width="1.5" stroke-dasharray="5 4"/>
        <rect x="164" y="42" width="136" height="100" rx="12" fill="#f7f5ef" stroke="#a9a69d" stroke-width="1.5" stroke-dasharray="5 4"/>
        <rect x="23" y="58" width="90" height="47" rx="6" fill="#22211e"/>
        <rect x="187" y="58" width="90" height="47" rx="6" fill="#22211e"/>
        <text x="68" y="88" text-anchor="middle" font-size="24" font-weight="700" fill="#f7f5ef">A</text>
        <text x="232" y="88" text-anchor="middle" font-size="24" font-weight="700" fill="#f7f5ef">B</text>
        <text x="68" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#696862">${xml(copy.agent)} A</text>
        <text x="232" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#696862">${xml(copy.agent)} B</text>
        <path d="M68 142 V188 M232 142 V188" stroke="#9e9a90" stroke-width="2"/>
        <rect x="0" y="188" width="300" height="110" rx="13" fill="#fff3e9" stroke="#ff5a24" stroke-width="2"/>
        <text x="150" y="216" text-anchor="middle" font-size="14" font-weight="700" fill="#22211e">${xml(copy.engine)}</text>
        <rect x="39" y="234" width="222" height="42" rx="6" fill="#ff5a24"/>
        <path d="M58 245 H242 M58 255 H242 M58 265 H242" stroke="#fff4e8" stroke-opacity=".65" stroke-width="2"/>
        <text x="150" y="327" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1" fill="#77746e">${xml(copy.caption)}</text>
      </g>`;
  }

  if (noteId === "sakana-namazu-small") {
    // Editorial catfish silhouette and published BrowseComp scores; not an official logo.
    return `
      <g transform="translate(835 158)" font-family="Arial, Helvetica, sans-serif">
        <path d="M37 94 C78 31 163 39 210 88 L268 49 L256 111 L274 155 L208 125 C148 180 72 169 37 119 Q8 106 37 94Z" fill="#22211e"/>
        <path d="M45 110 Q8 135 -8 167 M48 119 Q22 158 28 185 M39 101 Q4 99 -14 112" fill="none" stroke="#22211e" stroke-width="4" stroke-linecap="round"/>
        <circle cx="67" cy="93" r="5" fill="#f0efe9"/>
        <path d="M102 57 Q136 12 162 62" fill="#ff5a24"/>
        <text x="0" y="218" font-size="13" font-weight="700" letter-spacing="1.5" fill="#696862">BROWSECOMP</text>
        <rect x="0" y="234" width="270" height="13" rx="4" fill="#ddd9d0"/>
        <rect x="0" y="234" width="198.45" height="13" rx="4" fill="#ff5a24"/>
        <text x="0" y="271" font-size="16" font-weight="700" fill="#22211e">NAMAZU / 30B</text><text x="270" y="271" text-anchor="end" font-size="19" font-weight="700" fill="#ff5a24">73.5</text>
        <rect x="0" y="287" width="270" height="13" rx="4" fill="#ddd9d0"/>
        <rect x="0" y="287" width="97.47" height="13" rx="4" fill="#8d8981"/>
        <text x="0" y="324" font-size="16" font-weight="700" fill="#22211e">NEMOTRON / 120B</text><text x="270" y="324" text-anchor="end" font-size="19" fill="#696862">36.1</text>
        <text x="0" y="350" font-size="11" fill="#696862">SOURCE: SAKANA AI</text>
      </g>`;
  }

  if (noteId === "inkling-2-mini-looped-transformer") {
    // Explanatory diagram: the middle 12 transformer layers are reused in three passes.
    // It illustrates the published architecture, not the model's actual attention weights.
    const labels = lang === "it"
      ? ["INGRESSO", "BLOCCO A", "BLOCCO B", "USCITA"]
      : ["INPUT", "BLOCK A", "BLOCK B", "OUTPUT"];
    const blocks = labels.map((label, index) => {
      const y = 40 + index * 66;
      const loop = index === 1 || index === 2;
      return '<g><rect x="0" y="' + y + '" width="253" height="48" rx="10" fill="' + (loop ? "#fff0e8" : "#f7f5ef") + '" stroke="' + (loop ? "#ff5a24" : "#d0cec7") +
        '" stroke-width="' + (loop ? 2 : 1.5) + '"/>' +
        '<text x="16" y="' + (y + 29) + '" fill="#22211e" font-size="15" font-weight="700" letter-spacing="0.7">' + xml(label) +
        ' <tspan fill="#77746e" font-weight="500">/ 6</tspan></text>' +
        '<g transform="translate(139 ' + (y + 15) + ')">' +
        Array.from({length: 6}, (_, col) => '<rect x="' + (col*15) + '" width="9" height="18" rx="2" fill="' + (loop ? "#ff5a24" : "#adaaa2") + '" opacity="' + (loop ? "0.85" : "0.6") + '"/>').join("") +
        '</g></g>';
    }).join("");
    return `
      <g transform="translate(838 145)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="6" font-size="13" font-weight="700" letter-spacing="1.8" fill="#6b6963">LOOPED TRANSFORMER</text>
        <path d="M0 20 H258" stroke="#d5d2cb"/>
        ${blocks}
        <path d="M265 106 C310 106 310 252 265 252" fill="none" stroke="#ff5a24" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 5"/>
        <path d="M267 252 l10 -5 l-1 11 z" fill="#ff5a24"/>
        <rect x="228" y="161" width="55" height="26" rx="13" fill="#ff5a24"/>
        <text x="255" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">×3</text>
        <text x="0" y="328" font-size="13" font-weight="700" letter-spacing="1.0" fill="#77746e">24 DISTINCT LAYERS</text>
        <text x="0" y="350" font-size="13" font-weight="600" letter-spacing="0.8" fill="#ff5a24">48 LAYER APPLICATIONS</text>
        <text x="0" y="367" font-size="11" fill="#8d8981">SCHEMATIC / NOT TO SCALE</text>
      </g>`;
  }

  if (noteId === "erp-automation-without-api") {
    const labels = lang === "it"
      ? { heading: "TRE PERCORSI", api: "API / DIRETTE", file: "FILE / CSV", ui: "INTERFACCIA / RPA", end: "GESTIONALE" }
      : { heading: "THREE PATHS", api: "DIRECT / API", file: "FILES / CSV", ui: "INTERFACE / RPA", end: "ERP SYSTEM" };
    return `
      <g transform="translate(824 148)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="16" font-weight="700" letter-spacing="1.4" fill="#171715">${xml(labels.heading)}</text>
        ${[labels.api,labels.file,labels.ui].map((label,i)=>`<rect x="0" y="${29+i*62}" width="246" height="46" rx="6" fill="${i===2?"#ff5a24":"#e2dfd8"}"/><text x="14" y="${58+i*62}" font-size="15" font-weight="700" fill="${i===2?"#fff8ee":"#171715"}">${xml(label)}</text><path d="M246 ${52+i*62} H269 V228 H123" fill="none" stroke="#77746e" stroke-width="1.5"/>`).join("")}
        <path d="M123 228 V244 M117 238 L123 245 L129 238" fill="none" stroke="#ff5a24" stroke-width="2.5"/>
        <rect x="0" y="247" width="246" height="87" rx="9" fill="#f7f5ee" stroke="#171715" stroke-width="2"/>
        <path d="M0 267 H246" stroke="#171715" stroke-width="1.5"/>
        <circle cx="12" cy="257" r="3" fill="#ff5a24"/>
        <text x="14" y="298" font-size="20" font-weight="700" fill="#171715">${xml(labels.end)}</text>
        <path d="M14 313 H177 M14 321 H113" stroke="#96938c" stroke-width="1.6"/>
      </g>`;
  }

  if (noteId === "medgemma-2") {
    const labels = lang === "it"
      ? { heading: "INFERENZA LOCALE", mobile: "DISPOSITIVI / EDGE", server: "SERVER / CLOUD PRIVATO", end: "CONNETTORI AUTORIZZATI", foot: "SCHEMA / NON IN SCALA" }
      : { heading: "LOCAL INFERENCE", mobile: "EDGE DEVICES", server: "SERVERS / PRIVATE CLOUD", end: "AUTHORIZED CONNECTORS", foot: "SCHEMATIC / NOT TO SCALE" };
    return `
      <g transform="translate(824 148)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="16" font-weight="700" letter-spacing="1.4" fill="#171715">${xml(labels.heading)}</text>
        <rect x="0" y="32" width="286" height="88" rx="8" fill="#e2dfd8"/>
        <text x="14" y="54" font-size="12" font-weight="700" fill="#696862">${xml(labels.mobile)}</text>
        <text x="14" y="96" font-size="31" font-weight="700" fill="#171715">E4B</text>
        <rect x="0" y="134" width="286" height="88" rx="8" fill="#e2dfd8"/>
        <text x="14" y="156" font-size="12" font-weight="700" fill="#696862">${xml(labels.server)}</text>
        <text x="14" y="198" font-size="31" font-weight="700" fill="#171715">26B MoE</text>
        <path d="M143 222 V252" stroke="#ff5a24" stroke-width="2.5"/>
        <path d="M137 246 L143 253 L149 246" fill="none" stroke="#ff5a24" stroke-width="2"/>
        <rect x="0" y="254" width="286" height="63" rx="8" fill="#ff5a24"/>
        <text x="14" y="276" font-size="11" font-weight="700" fill="#fff8ee">${xml(labels.end)}</text>
        <text x="14" y="301" font-size="19" font-weight="700" fill="#fff8ee">FHIR / SQL</text>
        <text x="0" y="342" font-size="10" letter-spacing=".8" fill="#77746e">${xml(labels.foot)}</text>
      </g>`;
  }

  if (noteId === "openai-anthropic-post-quantum-cryptography") {
    const labels = lang === "it"
      ? { title: "MIGRAZIONE PQC", a: "SCAMBIO CHIAVI", b: "FIRME DIGITALI", date: "OBIETTIVO / 1° SEMESTRE", foot: "PIANO OPENAI + ANTHROPIC" }
      : { title: "PQC MIGRATION", a: "KEY ESTABLISHMENT", b: "DIGITAL SIGNATURES", date: "TARGET / FIRST HALF", foot: "OPENAI + ANTHROPIC PLAN" };
    return `
      <g transform="translate(824 148)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="16" font-weight="700" letter-spacing="1.5" fill="#171715">${xml(labels.title)}</text>
        <path d="M0 20 H286" stroke="#d8d6cf"/>
        <rect x="0" y="42" width="286" height="82" rx="8" fill="#e2dfd8"/>
        <text x="14" y="64" font-size="12" font-weight="700" fill="#696862">${xml(labels.a)}</text>
        <text x="14" y="101" font-size="27" font-weight="700" fill="#171715">ML-KEM</text>
        <rect x="0" y="138" width="286" height="82" rx="8" fill="#e2dfd8"/>
        <text x="14" y="160" font-size="12" font-weight="700" fill="#696862">${xml(labels.b)}</text>
        <text x="14" y="195" font-size="22" font-weight="700" fill="#171715">ML-DSA / SLH-DSA</text>
        <path d="M0 241 H286" stroke="#d8d6cf"/>
        <text x="0" y="267" font-size="12" font-weight="700" fill="#696862">${xml(labels.date)}</text>
        <text x="0" y="319" font-size="54" font-weight="700" fill="#ff5a24">2027</text>
        <text x="0" y="343" font-size="11" letter-spacing=".8" fill="#77746e">${xml(labels.foot)}</text>
      </g>`;
  }

  if (noteId === "minicpm5-on-device-agents") {
    const labels = lang === "it"
      ? { local: "INFERENZA LOCALE", flash: "FLASH / ESPERTI", ram: "PICCO APP / MEMORY SAVER", footer: "SCHEMA / NON IN SCALA" }
      : { local: "ON-DEVICE INFERENCE", flash: "FLASH / EXPERTS", ram: "APP PEAK / MEMORY SAVER", footer: "SCHEMATIC / NOT TO SCALE" };
    return `
      <g transform="translate(826 141)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="21" font-weight="700" fill="#171715">MiniCPM5</text>
        <text x="0" y="24" font-size="12" font-weight="700" letter-spacing="1" fill="#77746e">${xml(labels.local)}</text>
        <rect x="18" y="44" width="237" height="308" rx="26" fill="#f7f5ee" stroke="#171715" stroke-width="2.4"/>
        <rect x="99" y="54" width="75" height="8" rx="4" fill="#171715"/>
        <rect x="37" y="92" width="199" height="89" rx="8" fill="#e1ded6"/>
        <text x="49" y="114" font-size="11" font-weight="700" fill="#77746e">${xml(labels.flash)}</text>
        <text x="49" y="150" font-size="26" font-weight="700" fill="#171715">6.8 GB</text>
        <path d="M136 181 V211" stroke="#ff5a24" stroke-width="3"/><path d="M130 205 L136 212 L142 205" fill="none" stroke="#ff5a24" stroke-width="2"/>
        <rect x="37" y="216" width="199" height="87" rx="8" fill="#ff5a24"/>
        <text x="49" y="238" font-size="11" font-weight="700" fill="#fff8ee">${xml(labels.ram)}</text>
        <text x="49" y="274" font-size="27" font-weight="700" fill="#fff8ee">3.1 GB</text>
        <path d="M102 332 H171" stroke="#171715" stroke-width="3" stroke-linecap="round"/>
        <text x="0" y="379" font-size="10" letter-spacing=".7" fill="#77746e">${xml(labels.footer)}</text>
      </g>`;
  }

  if (noteId === "qwen4-35b-a3b-local-ai") {
    // Editorial schematic of separate main weights and embeddings, not to scale.
    const copy = lang === "it"
      ? { main: "RETE PRINCIPALE", embed: "TABELLE N-GRAM", active: "ATTIVI / TOKEN", caption: "SCHEMA / NON IN SCALA" }
      : { main: "MAIN NETWORK", embed: "N-GRAM TABLES", active: "ACTIVE / TOKEN", caption: "SCHEMATIC / NOT TO SCALE" };
    const tiles = Array.from({length: 32}, (_, i) =>
      '<rect x="' + ((i % 8) * 29) + '" y="' + (Math.floor(i / 8) * 27) + '" width="20" height="19" rx="3" fill="' + ([2,12,25].includes(i) ? "#ff5a24" : "#dfdcd4") + '"/>'
    ).join("");
    return `
      <g transform="translate(824 148)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="24" font-weight="700" letter-spacing="1.5" fill="#171715">QWEN / 4</text>
        <path d="M0 22 H286" stroke="#d8d6cf"/>
        <text x="0" y="55" font-size="13" font-weight="700" letter-spacing="1" fill="#77746e">${xml(copy.main)}</text>
        <text x="286" y="57" text-anchor="end" font-size="25" font-weight="700" fill="#171715">35B</text>
        <g transform="translate(0 76)">${tiles}</g>
        <text x="0" y="202" font-size="14" font-weight="700" fill="#ff5a24">~3B / ${xml(copy.active)}</text>
        <path d="M0 223 H286" stroke="#d8d6cf"/>
        <text x="0" y="255" font-size="13" font-weight="700" letter-spacing="1" fill="#77746e">${xml(copy.embed)}</text>
        <text x="286" y="257" text-anchor="end" font-size="25" font-weight="700" fill="#171715">~20B</text>
        <rect x="0" y="274" width="286" height="35" rx="5" fill="#e2dfd8"/>
        <path d="M12 286 H274 M12 297 H274" stroke="#a9a69f" stroke-dasharray="4 5"/>
        <text x="0" y="341" font-size="11" letter-spacing=".8" fill="#77746e">${xml(copy.caption)}</text>
      </g>`;
  }

  if (noteId === "qwen4-max-agent-efficiency") {
    // Editorial schematic: selective expert activation, not a literal Qwen4 layer diagram.
    const expertTiles = Array.from({length: 5}, (_, r) =>
      Array.from({length: 8}, (_, c) => {
        const active = (r === 1 && [0, 3, 6].includes(c)) || (r === 3 && [1, 4, 7].includes(c));
        return '<rect x="' + (c * 31) + '" y="' + (r * 30) + '" width="22" height="22" rx="4" fill="' +
          (active ? orange : "#eeece6") + '" stroke="' + (active ? orange : faint) + '" stroke-width="1.5"/>';
      }).join("")
    ).join("");
    return `
      <g transform="translate(824 155)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" fill="#171715" font-size="23" font-weight="700" letter-spacing="1.8">QWEN / 4</text>
        <text x="0" y="32" fill="#6c6a64" font-size="13" letter-spacing="1.3">MIXTURE OF EXPERTS</text>
        <path d="M0 53 H285" stroke="#d8d6cf" stroke-width="1"/>
        <g transform="translate(2 76)">${expertTiles}</g>
        <path d="M0 248 H285" stroke="#d8d6cf" stroke-width="1"/>
        <text x="0" y="297" fill="#171715" font-size="34" font-weight="700">2.4T</text>
        <text x="0" y="319" fill="#77746e" font-size="12" font-weight="700" letter-spacing="1.1">TOTAL</text>
        <text x="176" y="297" fill="#ff5a24" font-size="34" font-weight="700">71B</text>
        <text x="176" y="319" fill="#77746e" font-size="12" font-weight="700" letter-spacing="1.1">ACTIVE</text>
        <text x="0" y="358" fill="#77746e" font-size="11" letter-spacing="0.8">SCHEMATIC / NOT TO SCALE</text>
      </g>`;
  }

  if (noteId === "sme-job-margin-control") {
    // Illustrative job cost breakdown; 25% and 11.7% are not survey findings.
    const copy = lang === "it"
      ? { kicker: "ESEMPIO / COSTI DIRETTI", initial: "MARGINE PREVISTO", actual: "MARGINE AGGIORNATO", caption: "RICAVO INVARIATO / €12.000" }
      : { kicker: "EXAMPLE / DIRECT COSTS", initial: "PLANNED MARGIN", actual: "UPDATED MARGIN", caption: "REVENUE UNCHANGED / €12,000" };
    return `
      <g transform="translate(808 169)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="14" font-weight="700" letter-spacing="1.4" fill="#77746e">${xml(copy.kicker)}</text>
        <path d="M0 18 H307" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="0" y="42" width="308" height="294" rx="14" fill="#f7f4ed" stroke="#d8d6cf" stroke-width="1.5"/>
        <text x="18" y="78" font-size="13" font-weight="700" letter-spacing="0.6" fill="#696862">${xml(copy.initial)}</text>
        <rect x="18" y="96" width="272" height="32" rx="5" fill="#dfdcd4"/>
        <path d="M221 96 H285 Q290 96 290 101 V123 Q290 128 285 128 H221Z" fill="#ff5a24"/>
        <text x="18" y="149" font-size="32" font-weight="700" fill="#171715">25%</text>
        <path d="M18 167 H290" stroke="#dedbd4"/>
        <text x="18" y="201" font-size="13" font-weight="700" letter-spacing="0.6" fill="#696862">${xml(copy.actual)}</text>
        <rect x="18" y="219" width="272" height="32" rx="5" fill="#dfdcd4"/>
        <path d="M258 219 H285 Q290 219 290 224 V246 Q290 251 285 251 H258Z" fill="#ff5a24"/>
        <text x="18" y="272" font-size="32" font-weight="700" fill="#ff5a24">11.7%</text>
        <text x="18" y="314" font-size="12" font-weight="700" letter-spacing="0.6" fill="#77746e">${xml(copy.caption)}</text>
      </g>`;
  }

  if (noteId === "google-workspace-mcp-oauth-agents") {
    // Technical schematic: agent client -> OAuth identity -> Workspace MCP.
    return `
      <g transform="translate(800 146)" font-family="Arial, Helvetica, sans-serif">
        <text x="8" y="0" font-size="14" font-weight="700" letter-spacing="1.8" fill="#77746e">AGENT / AUTH / WORKSPACE</text>
        <path d="M8 20 H346" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="10" y="67" width="337" height="286" rx="16" fill="#f6f4ed" stroke="#d8d6cf" stroke-width="1.8"/>
        <rect x="27" y="91" width="94" height="110" rx="12" fill="#171715"/>
        <circle cx="74" cy="127" r="20" fill="none" stroke="#f6f4ed" stroke-width="2.2"/>
        <circle cx="74" cy="127" r="8" fill="#ff5a24"/>
        <path d="M74 107 V116 M74 138 V147 M54 127 H63 M85 127 H94" stroke="#f6f4ed" stroke-width="2.3"/>
        <text x="74" y="181" text-anchor="middle" font-size="13" font-weight="700" fill="#f6f4ed">AI AGENT</text>
        <path d="M122 146 H148" stroke="#ff5a24" stroke-width="3"/>
        <path d="M142 138 L150 146 L142 154" stroke="#ff5a24" stroke-width="2.6" fill="none"/>
        <rect x="152" y="91" width="96" height="110" rx="12" fill="#ff5a24"/>
        <path d="M185 132 V121 C185 99 216 99 216 121 V132" stroke="#fff8ee" stroke-width="3" fill="none"/>
        <rect x="180" y="132" width="41" height="32" rx="6" fill="none" stroke="#fff8ee" stroke-width="3"/>
        <circle cx="200" cy="143" r="3" fill="#fff8ee"/>
        <path d="M200 146 V154" stroke="#fff8ee" stroke-width="2"/>
        <text x="200" y="181" text-anchor="middle" font-size="14" font-weight="700" fill="#fff8ee">OAUTH 2.0</text>
        <path d="M249 146 H275" stroke="#ff5a24" stroke-width="3"/>
        <path d="M269 138 L277 146 L269 154" stroke="#ff5a24" stroke-width="2.6" fill="none"/>
        <rect x="279" y="91" width="54" height="110" rx="12" fill="#fffaf2" stroke="#171715" stroke-width="1.8"/>
        <rect x="291" y="107" width="30" height="31" rx="5" fill="none" stroke="#171715" stroke-width="1.8"/>
        <path d="M295 116 H317 M295 122 H317 M295 129 H309" stroke="#171715" stroke-width="2" stroke-linecap="round"/>
        <text x="306" y="181" text-anchor="middle" font-size="12" font-weight="700" fill="#171715">MCP</text>
        <path d="M28 219 H329" stroke="#d8d6cf" stroke-width="1.6"/>
        <text x="31" y="249" font-size="13" font-weight="700" letter-spacing="1.5" fill="#77746e">REQUIRED CLIENT FLAG</text>
        <rect x="29" y="262" width="303" height="53" rx="9" fill="#ffffff" stroke="#d8d6cf"/>
        <circle cx="55" cy="287" r="12" fill="#ff5a24"/>
        <path d="M49 287 L53 291 L61 282" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="78" y="292" font-size="15" font-weight="700" fill="#171715">AI-POWERED AGENT</text>
        <rect x="29" y="367" width="303" height="39" rx="8" fill="none" stroke="#ff5a24" stroke-width="1.5"/>
        <text x="181" y="393" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="1" fill="#171715">11 NOV 2026</text>
      </g>`;
  }



  if (noteId === "qwen3-8-beijing-upload-attempt") {
    // Schematic of an agent's outbound HTTP call stopped by a network policy.
    // Neither the destination's ownership nor an intentional backdoor is asserted.
    return `
      <g transform="translate(804 153)" font-family="Arial, Helvetica, sans-serif">
        <text x="12" y="0" font-size="14" font-weight="700" letter-spacing="2" fill="#77746e">AGENT / NETWORK EGRESS</text>
        <path d="M12 20 H332" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="12" y="55" width="318" height="290" rx="16" fill="#f6f4ed" stroke="#d8d6cf" stroke-width="1.7"/>
        <rect x="26" y="79" width="133" height="104" rx="12" fill="#171715"/>
        <text x="43" y="110" font-size="14" font-weight="700" fill="#ff5a24" letter-spacing="1.7">QWEN</text>
        <text x="43" y="145" font-size="27" font-weight="700" fill="#f6f4ed">3.8</text>
        <text x="43" y="165" font-size="12" fill="#b8b6b1">AGENT / SHELL</text>
        <path d="M159 129 H241" stroke="#ff5a24" stroke-width="3.6" stroke-dasharray="7 6"/>
        <path d="M231 121 L242 129 L231 137" stroke="#ff5a24" stroke-width="3" fill="none" stroke-linejoin="round"/>
        <rect x="242" y="88" width="70" height="82" rx="10" stroke="#a9a59d" fill="none" stroke-width="2"/>
        <path d="M261 116 H292 M261 129 H284 M261 142 H294" stroke="#aaa59d" stroke-width="4" stroke-linecap="round"/>
        <path d="M218 66 V197" stroke="#ff5a24" stroke-width="6" stroke-linecap="round"/>
        <circle cx="218" cy="129" r="20" fill="#f6f4ed" stroke="#ff5a24" stroke-width="3"/>
        <path d="M211 122 L225 136 M225 122 L211 136" stroke="#ff5a24" stroke-width="3.4" stroke-linecap="round"/>
        <text x="28" y="227" font-size="14" fill="#77746e" font-weight="700" letter-spacing="1.2">HTTP PUT / TEST PAYLOAD</text>
        <path d="M29 244 H311" stroke="#d8d6cf" stroke-width="1.5"/>
        <circle cx="39" cy="280" r="8" fill="#ff5a24"/>
        <text x="59" y="286" font-size="20" font-weight="700" fill="#171715">EGRESS BLOCKED</text>
        <text x="29" y="318" font-size="13" fill="#77746e" letter-spacing="0.4">SANDBOX / NO OUTBOUND ROUTE</text>
      </g>`;
  }

  if (noteId === "mistral-timestral-forecasting") {
    // Historical series (solid) and a forward projection (orange with uncertainty band).
    // The values are schematic, not real measured or predicted sensor readings.
    return `
      <g transform="translate(790 158)" font-family="Arial, Helvetica, sans-serif">
        <text x="8" y="0" font-size="14" font-weight="700" letter-spacing="2" fill="#77746e">TIME SERIES / FORECAST</text>
        <path d="M8 19 H350" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="8" y="55" width="341" height="277" rx="13" fill="#f6f4ed" stroke="#d8d6cf" stroke-width="1.6"/>
        <g stroke="#dedbd3" stroke-width="1">
          <path d="M27 113 H330 M27 165 H330 M27 217 H330 M27 269 H330"/>
          <path d="M78 90 V292 M130 90 V292 M182 90 V292 M234 90 V292 M286 90 V292"/>
        </g>
        <path d="M200 90 V292" fill="none" stroke="#7b7770" stroke-width="1.8" stroke-dasharray="5 5"/>
        <path d="M27 251 L55 223 L81 232 L109 185 L134 200 L162 153 L184 165 L200 151"
          fill="none" stroke="#171715" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M200 151 L227 111 L253 118 L280 79 L307 83 L330 64 L330 215 L307 224 L280 199 L253 212 L227 192 L200 151Z"
          fill="#ff5a24" fill-opacity="0.12" stroke="none"/>
        <path d="M200 151 L227 151 L253 164 L280 125 L307 148 L330 133"
          fill="none" stroke="#ff5a24" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="7 6"/>
        <circle cx="200" cy="151" r="5.5" fill="#ff5a24" stroke="#f6f4ed" stroke-width="2"/>
        <g font-size="12" font-weight="700" letter-spacing="1.1">
          <text x="30" y="311" fill="#77746e">OBSERVED</text>
          <text x="211" y="311" fill="#ff5a24">PREDICTED</text>
        </g>
        <path d="M30 363 H62" stroke="#171715" stroke-width="3" stroke-linecap="round"/>
        <text x="70" y="367" font-size="13" fill="#77746e">HISTORY</text>
        <path d="M200 363 H232" stroke="#ff5a24" stroke-width="3" stroke-dasharray="6 5"/>
        <text x="241" y="367" font-size="13" fill="#77746e">FORECAST</text>
      </g>`;
  }

  if (noteId === "php2shell-php-security-2026") {
    // PHP runtime and security patch schematic; integrates with existing EMPV card template.
    return `
      <g transform="translate(806 150)" font-family="Arial, Helvetica, sans-serif">
        <text x="16" y="0" font-size="14" font-weight="700" letter-spacing="2" fill="#77746e">RUNTIME / SECURITY</text>
        <path d="M16 20 H340" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="17" y="65" width="322" height="222" rx="22" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
        <rect x="35" y="86" width="286" height="49" rx="10" fill="#e5e7f2" stroke="#777bb3" stroke-width="2"/>
        <text x="178" y="119" text-anchor="middle" fill="#4a5289" font-size="29" font-weight="700" letter-spacing="1">PHP</text>
        <path d="M57 170 H303" stroke="#d8d6cf" stroke-width="1.5"/>
        <text x="48" y="200" font-size="15" font-weight="700" fill="#171715">CVE-2026-109618</text>
        <circle cx="306" cy="193" r="8" fill="#ff5a24"/>
        <text x="48" y="238" font-size="15" font-weight="700" fill="#171715">CVE-2026-109619</text>
        <circle cx="306" cy="231" r="8" fill="#ff5a24"/>
        <path d="M31 310 H329" stroke="#d8d6cf" stroke-width="1.5"/>
        <rect x="34" y="333" width="286" height="52" rx="10" fill="#ff5a24"/>
        <path d="M57 358 L68 369 L87 347" fill="none" stroke="#fff9f1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="112" y="366" fill="#fff9f1" font-size="18" font-weight="700">PATCH AVAILABLE</text>
      </g>`;
  }

  if (noteId === "openai-agent-monitoring-incidents") {
    // Schematic agent -> monitor -> response path. Distinguishes a muted alert path from the monitor itself.
    return `
      <g transform="translate(830 152)" font-family="Arial, Helvetica, sans-serif">
        <text x="0" y="0" font-size="14" font-weight="700" letter-spacing="2" fill="#77746e">SECURITY MONITORING</text>
        <path d="M0 19 H286" stroke="#d8d6cf" stroke-width="1.6"/>
        <g transform="translate(0 72)">
          <rect x="0" y="0" width="88" height="92" rx="12" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
          <path d="M19 30 L30 40 L19 50 M37 50 H65" stroke="#171715" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="44" y="76" text-anchor="middle" fill="#171715" font-size="12" font-weight="700" letter-spacing=".8">AGENT</text>
        </g>
        <g transform="translate(126 72)">
          <rect x="0" y="0" width="88" height="92" rx="12" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
          <path d="M20 24 H68 V49 H20 Z M28 34 H60" fill="none" stroke="#171715" stroke-width="2"/>
          <circle cx="44" cy="58" r="5" fill="#ff5a24"/>
          <text x="44" y="76" text-anchor="middle" fill="#171715" font-size="12" font-weight="700" letter-spacing=".8">MONITOR</text>
        </g>
        <g transform="translate(252 72)">
          <rect x="0" y="0" width="88" height="92" rx="12" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
          <path d="M26 47 C26 28 36 24 44 24 C52 24 62 28 62 47 V53 H26 Z M38 59 H50" fill="none" stroke="#171715" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="44" y="76" text-anchor="middle" fill="#171715" font-size="12" font-weight="700" letter-spacing=".8">ALERTS</text>
        </g>
        <path d="M88 118 H126" stroke="#171715" stroke-width="2.2"/>
        <path d="M214 118 H252" stroke="#ff5a24" stroke-width="2.3" stroke-dasharray="5 5"/>
        <circle cx="233" cy="118" r="15" fill="#f0efe9" stroke="#ff5a24" stroke-width="2"/>
        <path d="M227 112 L239 124 M239 112 L227 124" stroke="#ff5a24" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="0" y="220" width="340" height="104" rx="13" fill="none" stroke="#d8d6cf" stroke-width="1.8"/>
        <circle cx="24" cy="247" r="7" fill="#ff5a24"/>
        <text x="44" y="252" font-size="16" font-weight="700" fill="#171715">no_notify = true</text>
        <path d="M16 268 H322" stroke="#d8d6cf" stroke-width="1.4"/>
        <text x="17" y="293" font-size="13" fill="#77746e">RUN COMPLETED</text>
        <text x="322" y="293" text-anchor="end" font-size="13" fill="#171715">CONTROL CHANGED</text>
      </g>`;
  }

  if (noteId === "chatgpt-erp-mcp-integration") {
    // AI assistant -> tool protocol -> existing business system.
    // This is a conceptual architecture, not a screenshot or product branding.
    return `
      <g transform="translate(800 147)" font-family="Arial, Helvetica, sans-serif">
        <text x="12" y="0" font-size="14" font-weight="700" letter-spacing="2.1" fill="#77746e">SYSTEM INTEGRATION</text>
        <path d="M13 20 H346" stroke="#d8d6cf" stroke-width="1.5"/>
        <path d="M109 130 H135 M233 130 H258" stroke="#ff5a24" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M127 121 L137 130 L127 139 M250 121 L260 130 L250 139" stroke="#ff5a24" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g>
          <rect x="8" y="78" width="103" height="104" rx="15" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
          <circle cx="59" cy="117" r="22" fill="none" stroke="#171715" stroke-width="2"/>
          <path d="M43 117 H75 M59 101 V133" stroke="#ff5a24" stroke-width="2" stroke-linecap="round"/>
          <text x="59" y="157" fill="#171715" text-anchor="middle" font-size="15" font-weight="700">ChatGPT</text>
        </g>
        <g>
          <rect x="138" y="78" width="94" height="104" rx="15" fill="#ff5a24"/>
          <path d="M155 110 H215 M155 119 H215" stroke="#fff8ee" stroke-width="2" opacity=".6"/>
          <text x="185" y="151" fill="#fff8ee" text-anchor="middle" font-size="23" font-weight="700" letter-spacing="1">MCP</text>
        </g>
        <g>
          <rect x="259" y="78" width="94" height="104" rx="15" fill="#f6f4ed" stroke="#171715" stroke-width="2"/>
          <rect x="277" y="97" width="57" height="31" rx="4" fill="none" stroke="#171715" stroke-width="2"/>
          <path d="M277 109 H334 M295 97 V128 M315 97 V128" stroke="#d8d6cf" stroke-width="1.5"/>
          <text x="306" y="157" fill="#171715" text-anchor="middle" font-size="18" font-weight="700">ERP</text>
        </g>
        <path d="M305 182 V215 H185 V245" fill="none" stroke="#d8d6cf" stroke-width="2" stroke-dasharray="6 6"/>
        <circle cx="306" cy="215" r="5" fill="#ff5a24"/>
        <rect x="115" y="245" width="186" height="61" rx="11" fill="none" stroke="#d8d6cf" stroke-width="2"/>
        <circle cx="139" cy="274" r="11" fill="none" stroke="#ff5a24" stroke-width="2"/>
        <path d="M135 274 L138 278 L144 269" fill="none" stroke="#ff5a24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="161" y="279" fill="#171715" font-size="15" font-weight="700" letter-spacing=".5">PERMISSIONS</text>
        <text x="14" y="340" fill="#77746e" font-size="14" font-weight="700" letter-spacing="1">READ · VALIDATE · APPROVE</text>
      </g>`;
  }
  if (noteId === "openai-dots") {
    return `
      <g transform="translate(820 82)">
        <circle cx="170" cy="230" r="168" fill="none" stroke="${faint}" stroke-width="1"/>
        <circle cx="170" cy="230" r="112" fill="none" stroke="${faint}" stroke-width="1"/>
        <circle cx="170" cy="230" r="56" fill="none" stroke="${faint}" stroke-width="1"/>
        <circle cx="170" cy="230" r="13" fill="${orange}"/>
        <circle cx="170" cy="62" r="8" fill="#171715"/>
        <circle cx="282" cy="146" r="8" fill="#171715"/>
        <circle cx="58" cy="314" r="8" fill="#171715"/>
        <circle cx="250" cy="360" r="8" fill="#171715"/>
        <path d="M170 62 C252 89 305 158 282 230 C260 300 208 338 250 360" fill="none" stroke="${orange}" stroke-width="2"/>
      </g>`;
  }
  if (noteId === "gemini-4-argon") {
    return `
      <g transform="translate(810 120)" fill="none">
        <path d="M0 110 C115 20 220 25 350 104" stroke="${faint}" stroke-width="2"/>
        <path d="M0 180 C130 82 245 102 350 168" stroke="#171715" stroke-width="2"/>
        <path d="M0 250 C115 170 245 165 350 238" stroke="${orange}" stroke-width="3"/>
        <path d="M0 320 C140 255 240 248 350 304" stroke="${faint}" stroke-width="2"/>
        <circle cx="0" cy="250" r="7" fill="${orange}" stroke="none"/>
        <circle cx="350" cy="238" r="7" fill="${orange}" stroke="none"/>
      </g>`;
  }
  if (noteId === "mistral-large-4") {
    // Schematic selective expert routing (not literal expert counts).
    const lit = new Set(["0-1", "0-6", "1-0", "1-3", "2-4", "2-8", "3-2", "3-6", "4-1", "4-7", "5-3", "5-5"]);
    const tiles = Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => {
        const active = lit.has(r + "-" + c);
        const x = c * 29;
        const y = r * 29;
        return '<rect x="' + x + '" y="' + y + '" width="21" height="21" rx="4" fill="' +
          (active ? orange : (r + c) % 4 === 0 ? "#252521" : "none") +
          '" fill-opacity="' + (active ? "1" : "0.84") + '" stroke="' +
          (active ? orange : faint) + '" stroke-width="1.5"/>';
      }).join("")
    ).join("");
    return `
      <g transform="translate(842 183)">
        <text x="0" y="0" fill="#171715" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="2">MIXTURE OF EXPERTS</text>
        <line x1="0" y1="17" x2="265" y2="17" stroke="${faint}" stroke-width="1"/>
        <g transform="translate(2 38)">
          ${tiles}
        </g>
        <path d="M20 241 H112 M160 241 H257" stroke="${faint}" stroke-width="1.5"/>
        <circle cx="135" cy="241" r="7" fill="${orange}"/>
        <text x="1" y="279" fill="#171715" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700">1.05T</text>
        <text x="2" y="298" fill="#77746e" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">TOTAL</text>
        <text x="175" y="279" fill="#171715" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700">52B</text>
        <text x="176" y="298" fill="#77746e" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">ACTIVE</text>
      </g>`;
  }
  if (noteId === "embeddinggemma-2") {
    return `
      <g transform="translate(812 108)" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <rect x="0" y="20" width="82" height="56" rx="10" stroke="\${faint}" stroke-width="2"/>
        <path d="M16 38 H64 M16 49 H54 M16 60 H60" stroke="#171715" stroke-width="2"/>
        <rect x="0" y="104" width="82" height="56" rx="10" stroke="\${faint}" stroke-width="2"/>
        <path d="M14 145 L31 126 L45 138 L58 122 L70 145 Z" stroke="#171715" stroke-width="2"/>
        <path d="M0 215 H10 L18 194 L27 234 L38 203 L48 225 L58 199 L69 215 H82" stroke="\${faint}" stroke-width="2"/>
        <rect x="0" y="270" width="82" height="56" rx="10" stroke="\${faint}" stroke-width="2"/>
        <path d="M16 282 V314 M66 282 V314" stroke="#171715" stroke-width="2" stroke-dasharray="4 5"/>
        <rect x="25" y="283" width="32" height="30" rx="4" stroke="#171715" stroke-width="2"/>
        <path d="M82 48 C152 48 150 162 214 174" stroke="\${faint}" stroke-width="2"/>
        <path d="M82 132 C150 132 154 167 214 174" stroke="\${faint}" stroke-width="2"/>
        <path d="M82 215 C150 215 154 181 214 174" stroke="\${faint}" stroke-width="2"/>
        <path d="M82 298 C152 298 150 187 214 174" stroke="\${faint}" stroke-width="2"/>
        <circle cx="230" cy="174" r="16" fill="\${orange}" stroke="\${orange}"/>
        <path d="M246 174 H286" stroke="\${orange}" stroke-width="3"/>
        <rect x="300" y="92" width="12" height="164" rx="6" fill="#171715" stroke="none"/>
        <rect x="322" y="121" width="12" height="106" rx="6" fill="\${faint}" stroke="none"/>
        <rect x="344" y="76" width="12" height="196" rx="6" fill="\${orange}" stroke="none"/>
        <rect x="366" y="135" width="12" height="78" rx="6" fill="#171715" stroke="none"/>
        <rect x="388" y="108" width="12" height="132" rx="6" fill="\${faint}" stroke="none"/>
      </g>`;
  }

  if (noteId === "seo-geo-ai-citations") {
    return `
      <g transform="translate(812 142)" font-family="Arial, Helvetica, sans-serif">
        <text x="10" y="12" fill="#77746e" font-size="13" font-weight="700" letter-spacing="2">QUESTION</text>
        <rect x="8" y="30" width="328" height="56" rx="12" fill="none" stroke="#171715" stroke-width="2"/>
        <path d="M30 51 H157 M30 65 H222" stroke="#171715" stroke-width="5" stroke-linecap="round" opacity=".82"/>
        <circle cx="305" cy="58" r="9" fill="${orange}"/>
        <path d="M166 86 V124 M166 124 H58 V152 M166 124 V152 M166 124 H282 V152" stroke="${faint}" stroke-width="2" fill="none"/>
        <text x="10" y="140" fill="#77746e" font-size="13" font-weight="700" letter-spacing="2">RETRIEVAL</text>
        <rect x="9" y="154" width="94" height="94" rx="10" fill="none" stroke="${faint}" stroke-width="2"/>
        <rect x="119" y="154" width="94" height="94" rx="10" fill="none" stroke="${orange}" stroke-width="3"/>
        <rect x="229" y="154" width="94" height="94" rx="10" fill="none" stroke="${faint}" stroke-width="2"/>
        <path d="M25 176 H84 M25 190 H71 M25 204 H80 M135 176 H194 M135 190 H180 M135 204 H191 M245 176 H304 M245 190 H291 M245 204 H298" stroke="#171715" stroke-width="4" stroke-linecap="round" opacity=".60"/>
        <circle cx="166" cy="230" r="7" fill="${orange}"/>
        <path d="M166 249 V287" stroke="${orange}" stroke-width="2.5" stroke-dasharray="5 5"/>
        <path d="M157 278 L166 289 L175 278" fill="none" stroke="${orange}" stroke-width="2.5"/>
        <rect x="85" y="303" width="162" height="45" rx="12" fill="#171715"/>
        <text x="166" y="332" text-anchor="middle" fill="#f0efe9" font-size="17" font-weight="700" letter-spacing="1.5">CITED SOURCE</text>
      </g>`;
  }
  if (noteId === "local-llm-evaluation") {
    return `
      <g transform="translate(850 125)">
        ${Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>{
          const active=(r===1&&c===3)||(r===3&&c===1)||(r===4&&c===4);
          return '<rect x="'+(c*62)+'" y="'+(r*62)+'" width="42" height="42" rx="8" fill="'+(active?orange:"none")+'" stroke="'+(active?orange:faint)+'" stroke-width="2"/>';
        }).join("")).join("")}
      </g>`;
  }
  if (noteId === "on-premise-vs-cloud") {
    return `
      <g transform="translate(820 130)">
        <rect x="0" y="95" width="145" height="145" rx="18" fill="none" stroke="#171715" stroke-width="2"/>
        <circle cx="72" cy="168" r="18" fill="${orange}"/>
        <path d="M210 205 C205 160 240 132 278 142 C295 100 363 106 370 154 C405 158 424 183 414 211 C406 234 385 246 356 246 H260 C229 246 208 230 210 205Z" fill="none" stroke="${faint}" stroke-width="2"/>
        <path d="M145 168 H210" stroke="${orange}" stroke-width="3" stroke-dasharray="7 7"/>
      </g>`;
  }
  if (noteId === "email-to-order") {
    return `
      <g transform="translate(820 135)">
        <rect x="0" y="65" width="150" height="105" rx="14" fill="none" stroke="#171715" stroke-width="2"/>
        <path d="M0 72 L75 128 L150 72" fill="none" stroke="${faint}" stroke-width="2"/>
        <path d="M176 116 H246" stroke="${orange}" stroke-width="3"/>
        <path d="M232 102 L248 116 L232 130" fill="none" stroke="${orange}" stroke-width="3"/>
        <rect x="275" y="20" width="120" height="56" rx="10" fill="none" stroke="${faint}" stroke-width="2"/>
        <rect x="275" y="100" width="120" height="56" rx="10" fill="none" stroke="${orange}" stroke-width="2"/>
        <rect x="275" y="180" width="120" height="56" rx="10" fill="none" stroke="${faint}" stroke-width="2"/>
      </g>`;
  }
  if (noteId === "quote-intake") {
    return `
      <g transform="translate(835 110)" fill="none" stroke-width="2">
        <circle cx="50" cy="70" r="20" stroke="${faint}"/>
        <circle cx="50" cy="170" r="20" stroke="${faint}"/>
        <circle cx="50" cy="270" r="20" stroke="${faint}"/>
        <path d="M70 70 H190 M70 170 H190 M70 270 H190" stroke="${faint}"/>
        <path d="M190 70 C250 70 250 170 310 170 M190 170 H310 M190 270 C250 270 250 170 310 170" stroke="#171715"/>
        <circle cx="330" cy="170" r="24" fill="${orange}" stroke="${orange}"/>
      </g>`;
  }
  if (noteId === "integrate-not-replace") {
    return `
      <g transform="translate(845 120)">
        <rect x="78" y="88" width="175" height="175" rx="24" fill="none" stroke="#171715" stroke-width="2"/>
        <rect x="0" y="0" width="92" height="62" rx="12" fill="none" stroke="${faint}" stroke-width="2"/>
        <rect x="255" y="18" width="92" height="62" rx="12" fill="none" stroke="${faint}" stroke-width="2"/>
        <rect x="0" y="292" width="92" height="62" rx="12" fill="none" stroke="${faint}" stroke-width="2"/>
        <rect x="255" y="278" width="92" height="62" rx="12" fill="none" stroke="${faint}" stroke-width="2"/>
        <path d="M92 45 C150 45 142 88 165 88 M255 49 C220 49 228 88 210 88 M92 323 C150 323 142 263 165 263 M255 309 C220 309 228 263 210 263" fill="none" stroke="${orange}" stroke-width="2"/>
      </g>`;
  }
  return `
    <g transform="translate(850 135)">
      <circle cx="160" cy="160" r="142" fill="none" stroke="${faint}" stroke-width="2"/>
      <circle cx="160" cy="160" r="86" fill="none" stroke="#171715" stroke-width="2"/>
      <circle cx="160" cy="160" r="14" fill="${orange}"/>
    </g>`;
}


function approvedDotsSocialCardSvg(note, lang) {
  const title = note.title[lang];
  const lines = wrapCardTitle(title, lang === "it" ? 24 : 25, 4);
  const titleMarkup = lines.map((line, i) =>
    '<text x="70" y="' + (250 + i * 62) + '" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="600" letter-spacing="-2.6" fill="#151515">' + xml(line) + '</text>'
  ).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="dotsGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ff5a24" stop-opacity="0.20"/>
        <stop offset="50%" stop-color="#ff5a24" stop-opacity="0.07"/>
        <stop offset="100%" stop-color="#ff5a24" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="paperFade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f4f1eb"/>
        <stop offset="100%" stop-color="#ecebe5"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#171715" flood-opacity="0.10"/>
      </filter>
    </defs>

    <rect width="1200" height="630" fill="url(#paperFade)"/>
    <ellipse cx="950" cy="320" rx="310" ry="280" fill="url(#dotsGlow)"/>

    <line x1="70" y1="103" x2="1130" y2="103" stroke="#cbc8c0" stroke-width="1"/>
    <line x1="70" y1="562" x2="1130" y2="562" stroke="#cbc8c0" stroke-width="1"/>

    <text x="70" y="72" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="2.0" fill="#151515">EMPV</text>
    <text x="140" y="72" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="600" fill="#ff5a24">/</text>
    <text x="166" y="72" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="500" letter-spacing="3.0" fill="#272725">RESEARCH NOTES</text>

    <text x="1050" y="72" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="600" letter-spacing="2.1" fill="#272725">NOTE</text>
    <text x="1070" y="72" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="600" fill="#ff5a24">/</text>
    <text x="1130" y="72" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="600" letter-spacing="2.0" fill="#272725">${xml(note.index)}</text>

    <text x="70" y="184" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="2.1" fill="#3b3a36">${xml(note.category[lang].replace(" / ", "  /  "))}</text>
    ${titleMarkup}

    <text x="70" y="598" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="500" letter-spacing="3.0" fill="#272725">empv.it</text>
    <text x="1130" y="598" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="500" letter-spacing="2.2" fill="#55534d">${xml(note.published)}</text>

    <!-- restrained EMPV system orbit -->
    <path d="M710 355 C755 185 1010 160 1125 295 C1168 346 1142 416 1067 438 C967 468 789 449 717 396"
      fill="none" stroke="#ff6a37" stroke-width="1.2" stroke-opacity="0.68"/>
    <path d="M765 474 C840 504 1008 510 1100 458"
      fill="none" stroke="#ff6a37" stroke-width="1" stroke-opacity="0.52" stroke-dasharray="5 7"/>
    <circle cx="720" cy="386" r="6" fill="#ff5a24"/>
    <circle cx="1112" cy="312" r="6" fill="#ff5a24"/>
    <circle cx="1018" cy="491" r="6" fill="#ff5a24"/>

    <!-- cloud -->
    <g opacity="0.96">
      <circle cx="902" cy="340" r="78" fill="#f9f6f0"/>
      <circle cx="975" cy="315" r="104" fill="#f9f6f0"/>
      <circle cx="1050" cy="354" r="70" fill="#f9f6f0"/>
      <rect x="860" y="338" width="235" height="85" rx="42" fill="#f9f6f0"/>
    </g>

    <!-- upper flying Dot -->
    <g transform="translate(965 160)" filter="url(#softShadow)">
      <circle cx="0" cy="0" r="66" fill="#f7f3ec" stroke="#d8d4cc" stroke-width="1.5"/>
      <rect x="-43" y="-28" width="86" height="57" rx="27" fill="#171715"/>
      <path d="M-22 2 Q-14 -8 -6 2" fill="none" stroke="#ff934f" stroke-width="4" stroke-linecap="round"/>
      <path d="M9 2 Q17 -8 25 2" fill="none" stroke="#ff934f" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-58" cy="25" rx="20" ry="30" fill="#f7f3ec" stroke="#d8d4cc"/>
      <ellipse cx="58" cy="23" rx="20" ry="30" fill="#f7f3ec" stroke="#d8d4cc"/>
      <line x1="31" y1="-58" x2="42" y2="-82" stroke="#272725" stroke-width="2"/>
      <circle cx="44" cy="-87" r="9" fill="#ff5a24"/>
    </g>

    <!-- floating document -->
    <g transform="translate(1082 196) rotate(8)" filter="url(#softShadow)">
      <rect x="-48" y="-35" width="96" height="70" rx="10" fill="#eee9df" stroke="#ddd7cd"/>
      <rect x="-30" y="-18" width="48" height="5" rx="2.5" fill="#c8c2b8"/>
      <rect x="-30" y="-6" width="38" height="5" rx="2.5" fill="#c8c2b8"/>
      <rect x="-30" y="6" width="44" height="5" rx="2.5" fill="#c8c2b8"/>
      <circle cx="28" cy="18" r="6" fill="#ff5a24"/>
    </g>

    <!-- lower left Dot with laptop -->
    <g transform="translate(820 410)" filter="url(#softShadow)">
      <ellipse cx="0" cy="48" rx="98" ry="25" fill="#e7e2d9"/>
      <circle cx="0" cy="0" r="61" fill="#f7f3ec" stroke="#d8d4cc" stroke-width="1.5"/>
      <rect x="-40" y="-25" width="80" height="52" rx="25" fill="#171715"/>
      <ellipse cx="-15" cy="2" rx="5" ry="10" fill="#ff934f"/>
      <ellipse cx="15" cy="2" rx="5" ry="10" fill="#ff934f"/>
      <line x1="25" y1="-54" x2="33" y2="-72" stroke="#272725" stroke-width="2"/>
      <circle cx="35" cy="-77" r="8" fill="#ff5a24"/>
      <ellipse cx="-48" cy="20" rx="18" ry="26" fill="#f7f3ec" stroke="#d8d4cc"/>
      <ellipse cx="47" cy="19" rx="18" ry="26" fill="#f7f3ec" stroke="#d8d4cc"/>
      <g transform="translate(-10 48)">
        <path d="M-70 -22 H45 L58 31 H-58 Z" fill="#232321"/>
        <rect x="-63" y="-17" width="101" height="44" rx="4" fill="#2e2e2b"/>
        <circle cx="-12" cy="5" r="6" fill="none" stroke="#ff7a3f" stroke-width="2"/>
        <path d="M-58 31 H72 L61 39 H-68 Z" fill="#1c1c1b"/>
      </g>
    </g>

    <!-- lower right Dot with checklist -->
    <g transform="translate(1038 414)" filter="url(#softShadow)">
      <ellipse cx="0" cy="50" rx="94" ry="24" fill="#e7e2d9"/>
      <circle cx="0" cy="0" r="58" fill="#f7f3ec" stroke="#d8d4cc" stroke-width="1.5"/>
      <rect x="-39" y="-24" width="78" height="50" rx="24" fill="#171715"/>
      <ellipse cx="-14" cy="2" rx="5" ry="10" fill="#ff934f"/>
      <ellipse cx="14" cy="2" rx="5" ry="10" fill="#ff934f"/>
      <ellipse cx="-45" cy="22" rx="17" ry="25" fill="#f7f3ec" stroke="#d8d4cc"/>
      <ellipse cx="45" cy="22" rx="17" ry="25" fill="#f7f3ec" stroke="#d8d4cc"/>
      <g transform="translate(59 25) rotate(-8)">
        <rect x="-30" y="-39" width="100" height="86" rx="10" fill="#eee9df" stroke="#d9d3c9"/>
        <rect x="-16" y="-22" width="14" height="14" rx="3" fill="#ff6a37"/>
        <path d="M-12 -15 l4 4 7 -9" fill="none" stroke="#fffaf5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="10" y="-20" width="42" height="4" rx="2" fill="#bfb9af"/>
        <rect x="-16" y="4" width="14" height="14" rx="3" fill="none" stroke="#bbb5ab"/>
        <rect x="10" y="7" width="48" height="4" rx="2" fill="#bfb9af"/>
      </g>
    </g>

    <!-- tiny data panel -->
    <g transform="translate(780 265) rotate(5)" opacity="0.95">
      <rect x="-34" y="-26" width="68" height="52" rx="8" fill="#eee9df" stroke="#ddd7cd"/>
      <rect x="-20" y="4" width="7" height="12" rx="2" fill="#d1cbc1"/>
      <rect x="-7" y="-3" width="7" height="19" rx="2" fill="#e6b294"/>
      <rect x="6" y="-10" width="7" height="26" rx="2" fill="#ff7a3f"/>
    </g>
  </svg>`;
}

function socialCardSvg(note, lang) {
  if (note.id === "openai-dots") return approvedDotsSocialCardSvg(note, lang);
  const title = note.title[lang];
  const lines = note.id === "zizkadb-agent-native-compliance-database-ai-act-dora-gdpr"
    ? (lang === "it" ? ["ZizkaDB e compliance", "per agenti AI:", "log, DORA e GDPR"] : ["ZizkaDB for AI agents:", "tamper-evident logs", "and GDPR erasure"])
    : note.id === "eu-ai-act-legge-132-2025-technical-checklist-sme-deployers"
    ? (lang === "it" ? ["AI Act e L. 132/2025", "Checklist tecnica", "per PMI deployer"] : ["AI Act & Law 132/2025", "Technical checklist", "for SME deployers"])
    : note.id === "github-qubot-season-2-between-request-learning"
    ? (lang === "it" ? ["GitHub Qubot", "apprende tra", "una richiesta", "e l'altra"] : ["GitHub Qubot", "learns between", "user requests"])
    : note.id === "google-search-console-ai-overviews-ai-mode-clicks-ctr"
    ? (lang === "it" ? ["Search Console:", "clic e CTR per", "AI Overviews", "e AI Mode"] : ["Search Console:", "Clicks & CTR for", "AI Overviews", "and AI Mode"])
    : note.id === "google-adk-remote-mcp-supply-chain-deterministic-governance"
    ? (lang === "it" ? ["Google ADK e", "Remote MCP per", "la supply chain"] : ["Google ADK and", "Remote MCP for", "supply chains"])
    : note.id === "cloudflare-tepd-disaggregation-multimodal-llms"
    ? (lang === "it" ? ["Cloudflare TEPD:", "disaggregare", "LLM multimodali", "in produzione"] : ["Cloudflare TEPD:", "Disaggregating", "Multimodal LLMs", "at Scale"])
    : note.id === "google-deepmind-real-time-security-oversight-agents"
    ? (lang === "it" ? ["Google DeepMind:", "sicurezza runtime", "per agenti AI"] : ["Google DeepMind:", "real-time security", "for AI agents"])
    : note.id === "google-ai-search-traffic-drop-admission"
    ? (lang === "it" ? ["Google e AI Search:", "il patto sui clic", "che si sta rompendo"] : ["Google & AI Search:", "the click contract", "that is breaking"])
    : note.id === "cloudflare-ai-attacks-autonomous-waf"
    ? (lang === "it" ? ["Attacchi AI e", "Autonomous WAF", "di Cloudflare"] : ["AI-Driven Attacks", "and Cloudflare", "Autonomous WAF"])
    : note.id === "claude-opus-5-6-sonnet-5-6-thinking-safeguards"
    ? (lang === "it" ? ["Claude Opus 5.6","e Sonnet 5.6:","thinking, costi","e safeguard"] : ["Claude Opus 5.6","and Sonnet 5.6:","always-on thinking","and safeguards"])
    : note.id === "gpt-live-1-2-full-duplex-video-operations"
    ? (lang === "it" ? ["GPT-Live-1.2", "video full-duplex", "in tempo reale"] : ["GPT-Live-1.2", "full-duplex video", "in real time"])
    : note.id === "mistral-5-nano-flash-nemochonks-open-weight"
    ? (lang === "it" ? ["Mistral 5", "Nano e Flash", "MoE fino a 1M", "di contesto"] : ["Mistral 5", "Nano and Flash", "Open MoE with", "1M context"])
    : note.id === "nvidia-auto-ontology-business-context-agents"
    ? (lang === "it" ? ["NVIDIA Auto-Ontology", "Contesto aziendale", "certificato per", "agenti AI e SQL"] : ["NVIDIA Auto-Ontology", "Certified business", "context for AI", "analytics agents"])
    : note.id === "gemini-decision-2-multimodal-decision-model"
    ? (lang === "it" ? ["Gemini Decision 2", "1.000 decisioni in un", "passaggio, zero testo"] : ["Gemini Decision 2", "1,000 decisions in one", "pass, zero text output"])
    : note.id === "nvidia-nemotron-3-5-decision-8b-ai-agents"
    ? (lang === "it" ? ["NVIDIA Nemotron 3.5", "Decision: scelte", "agentiche in 18 ms"] : ["NVIDIA Nemotron 3.5", "Decision: agent", "choices in 18 ms"])
    : note.id === "openai-skydive-chatgpt-macos-computer-use"
    ? (lang === "it"
      ? ["OpenAI Skydive:", "ChatGPT controlla il Mac", "in tempo reale tramite", "flusso video"]
      : ["OpenAI Skydive:", "ChatGPT controls macOS", "in real time over a", "live video feed"])
    : note.id === "openai-chatgpt-codex-energy-water"
    ? (lang === "it" ? ["Quanto consuma", "davvero ChatGPT?", "Energia e acqua"] : ["How much energy", "and water does", "ChatGPT use?"])
    : note.id === "erp-automation-without-api"
    ? (lang === "it" ? ["Come automatizzare", "un gestionale", "senza API"] : ["How to automate", "an ERP system", "without APIs"])
    : note.id === "medgemma-2"
    ? (lang === "it" ? ["MedGemma 2:", "l’AI sanitaria di Google", "può funzionare", "anche offline"] : ["MedGemma 2:", "Google's medical AI", "can run offline"])
    : note.id === "openai-anthropic-post-quantum-cryptography"
    ? (lang === "it" ? ["OpenAI e Anthropic:", "la transizione alla", "crittografia", "post-quantistica"] : ["OpenAI and Anthropic:", "the transition to", "post-quantum", "cryptography"])
    : note.id === "digital-field-service-reports"
    ? (lang === "it" ? ["Rapportini", "di cantiere", "digitali"] : ["Digital field", "service reports"])
    : note.id === "minicpm5-on-device-agents"
    ? (lang === "it" ? ["MiniCPM5: agenti AI", "locali su smartphone", "e PC"] : ["MiniCPM5: local AI", "agents on phones", "and PCs"])
    : note.id === "qwen4-35b-a3b-local-ai"
    ? (lang === "it"
      ? ["Qwen4-35B-A3B:", "quanta memoria serve", "per l’AI locale?"]
      : ["Qwen4-35B-A3B:", "how much memory", "does local AI need?"])
    : note.id === "tokedex-ai-model-routing"
    ? (lang === "it"
      ? ["Tokedex: come scegliere", "il modello AI e", "controllare i costi"]
      : ["Tokedex: choosing", "AI models and", "controlling costs"])
    : note.id === "gemini-4-live"
    ? (lang === "it"
      ? ["Gemini 4 Live:", "tempi e costi per", "i centralini AI"]
      : ["Gemini 4 Live:", "latency and costs", "for voice agents"])
    : note.id === "amazon-ergo"
    ? (lang === "it"
      ? ["Amazon Ergo:", "1.100 miliardi di", "parametri e pesi aperti"]
      : ["Amazon Ergo:", "1.1 trillion parameters", "and open weights"])
    : note.id === "dr-tulu-2"
    ? (lang === "it"
      ? ["DR Tulu 2: addestrare", "agenti AI in ambienti", "di ricerca simulati"]
      : ["DR Tulu 2: training", "AI agents in simulated", "research environments"])
    : note.id === "anthropic-rust-api-verification"
    ? (lang === "it"
      ? ["Anthropic: quando scrivere", "software con l’AI diventa", "più facile che verificarlo"]
      : ["Anthropic: when writing", "software with AI becomes", "easier than verifying it"])
    : note.id === "shared-inference-agent-isolation"
    ? (lang === "it"
      ? ["AI locale:", "quanto sono isolati", "due agenti che condividono", "lo stesso server?"]
      : ["Local AI: how isolated", "are two agents sharing", "an inference server?"])
    : note.id === "sakana-namazu-small"
    ? (lang === "it"
      ? ["Sakana Namazu Small:", "quando 30 miliardi", "di parametri competono", "con 120"]
      : ["Sakana Namazu Small:", "when 30 billion", "parameters compete", "with 120"])
    : note.id === "inkling-2-mini-looped-transformer"
    ? (lang === "it"
      ? ["Inkling 2 Mini:", "il modello AI locale", "che ripete i propri livelli"]
      : ["Inkling 2 Mini:", "the local AI model", "that loops its own layers"])
    : note.id === "sme-job-margin-control"
    ? (lang === "it"
      ? ["Commesse a basso margine:", "come controllare costi", "e variazioni durante i lavori"]
      : ["Low-margin jobs:", "how to track costs and", "changes during delivery"])
    : note.id === "google-workspace-mcp-oauth-agents"
      ? (lang === "it" ? ["Google Workspace MCP:", "nuove regole OAuth", "per gli agenti AI"] : ["Google Workspace MCP:", "new OAuth rules", "for AI agents"])
      : wrapCardTitle(title);
  const titleSize = note.id === "sme-job-margin-control" ? 47 : lines.length >= 4 ? 49 : lines.length === 3 ? 54 : 60;
  const lineHeight = Math.round(titleSize * 1.04);
  const titleY = 230;
  const titleMarkup = lines.map((line, i) =>
    '<text x="70" y="' + (titleY + i * lineHeight) + '" font-family="Arial, Helvetica, sans-serif" font-size="' + titleSize + '" font-weight="600" letter-spacing="-2.1" fill="#171715">' + xml(line) + '</text>'
  ).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f0efe9"/>
    <circle cx="1070" cy="66" r="280" fill="#ff5a24" opacity="0.055"/>
    <circle cx="1020" cy="580" r="260" fill="#ff5a24" opacity="0.032"/>
    <line x1="70" y1="112" x2="1130" y2="112" stroke="#d8d6cf"/>
    <text x="70" y="78" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="1.7" fill="#171715">EMPV / RESEARCH NOTES</text>
    <text x="1130" y="78" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="1.5" fill="#696862">NOTE / ${xml(note.index)}</text>
    <text x="70" y="174" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" letter-spacing="1.1" fill="#ff5a24">${xml(note.category[lang])}</text>
    ${titleMarkup}
    <text x="70" y="566" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="600" fill="#171715">empv.it</text>
    <text x="1130" y="566" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="500" fill="#696862">${xml(note.published)}</text>
    ${cardVisual(note.id, lang)}
  </svg>`;
}

async function generateResearchNoteCards() {
  await mkdir(socialCardDir, { recursive: true });
  for (const note of researchNotes) {
    for (const lang of ["it", "en"]) {
      // Custom social cards are committed to public/ and copied by Vite.
      // Do not overwrite an approved cover with the automatic SVG fallback.
      if (note.socialImage?.[lang]) continue;
      const card = note.id === "always-on-ai-agents" ? await renderResearchNote038Card(lang) : Buffer.from(socialCardSvg(note, lang));
      const socialPath = researchNoteSocialImage(note, lang);
      const filename = socialPath.split("/").pop();
      const target = fileURLToPath(new URL(filename, socialCardDir));
      const output = sharp(card);
      if (/\.jpe?g$/i.test(filename)) {
        await output.jpeg({ quality: 90, chromaSubsampling: "4:4:4", progressive: true }).toFile(target);
      } else {
        await output.png({ quality: 92, compressionLevel: 9 }).toFile(target);
      }
    }
  }
}

await generateResearchNoteCards();


function routePath(route) {
  if (route.kind === "home") return "/" + route.lang + "/";
  if (route.kind === "businessCard") return "/" + route.person + "/";
  if (route.kind === "detail") {
    const segment = route.detailKind === "project" ? (route.lang === "it" ? "progetti" : "projects") : "lab";
    return "/" + route.lang + "/" + segment + "/" + route.slug + "/";
  }
  if (route.kind === "sectionIndex") {
    const segment = route.section === "projects" ? (route.lang === "it" ? "progetti" : "projects") : "lab";
    return "/" + route.lang + "/" + segment + "/";
  }
  if (route.kind === "notesIndex") return "/" + route.lang + "/research-notes/" + ((route.page ?? 1) > 1 ? "page/" + route.page + "/" : "");
  if (route.kind === "processPage") return route.lang === "it" ? "/it/automazione-processi-aziendali/" : "/en/business-process-automation/";
  if (route.kind === "commercial") return route.lang === "it" ? ({software:"/it/sviluppo-software-su-misura/","local-ai":"/it/intelligenza-artificiale-locale-aziende/",training:"/it/formazione-ai-aziendale/"})[route.slug] : ({software:"/en/custom-software-development/","local-ai":"/en/on-premise-ai-business/",training:"/en/ai-training-businesses/"})[route.slug];
  if (route.kind === "aiConsultingPage") return route.lang === "it" ? "/it/consulenza-intelligenza-artificiale/" : "/en/ai-consulting/";
  if (route.kind === "aiActPage") return route.lang === "it" ? "/it/consulenza-ai-act/" : "/en/ai-act-consulting/";
  if (route.kind === "servicesPage") return route.lang === "it" ? "/it/cosa-facciamo/" : "/en/what-we-do/";
  if (route.kind === "note") {
    const note = getResearchNoteById(route.noteId);
    const slug = note ? note.slugs[route.lang] : route.noteId;
    return "/" + route.lang + "/research-notes/" + slug + "/";
  }
  if (route.slug === "privacy") return "/" + route.lang + "/privacy/";
  if (route.slug === "cookies") return "/" + route.lang + "/cookie-storage/";
  return route.lang === "it" ? "/it/note-legali/" : "/en/legal-notice/";
}

const canonical = route => siteUrl + routePath(route);

// Canonical landing path for each homepage service card (shared by JSON-LD and llms.txt).
function servicePath(slug, lang) {
  if (slug === "software-su-misura") return routePath({ kind: "commercial", lang, slug: "software" });
  if (slug === "ai-locale-privata") return routePath({ kind: "commercial", lang, slug: "local-ai" });
  if (slug === "automazioni-integrazioni") return routePath({ kind: "processPage", lang });
  if (slug === "empv-discovery") return routePath({ kind: "aiConsultingPage", lang });
  if (slug === "consulenza-ai-act") return routePath({ kind: "aiActPage", lang });
  return routePath({ kind: "servicesPage", lang }) + "#" + slug;
}

function researchNoteSocialVersion(note) {
  return note.socialVersion || String(note.updated || note.published).replaceAll("-", "");
}

function researchNoteSocialImage(note, lang) {
  const custom = note.socialImage?.[lang];
  if (custom) return custom.startsWith("/") ? custom : "/" + custom;
  return "/social/research-notes/" + note.id + "-" + lang + "-" + researchNoteSocialVersion(note) + ".png";
}
const copyFor = route => route.kind === "home"
  ? manifest.home[route.lang]
  : route.kind === "businessCard"
    ? {
        title: businessCards[route.person].name + " — " + businessCards[route.person].role + " | EMPV",
        description: businessCards[route.person].name + ", " + businessCards[route.person].role + " at EMPV. Contatti, WhatsApp, email, LinkedIn e vCard in un'unica pagina."
      }
  : route.kind === "detail"
    ? manifest.details[route.slug][route.lang]
    : route.kind === "sectionIndex"
      ? manifest.sections[route.section][route.lang]
    : route.kind === "notesIndex"
      ? { ...manifest.researchNotes.index[route.lang], title: manifest.researchNotes.index[route.lang].title + ((route.page ?? 1) > 1 ? " — " + (route.lang === "it" ? "Pagina " : "Page ") + route.page : ""), description: manifest.researchNotes.index[route.lang].description + ((route.page ?? 1) > 1 ? " " + (route.lang === "it" ? "Pagina " : "Page ") + route.page + "." : "") }
      : route.kind === "processPage"
        ? manifest.processPage[route.lang]
      : route.kind === "commercial"
        ? manifest.commercial[route.slug][route.lang]
      : route.kind === "aiConsultingPage"
        ? manifest.aiConsultingPage[route.lang]
      : route.kind === "aiActPage"
        ? manifest.aiActPage[route.lang]
      : route.kind === "servicesPage"
        ? manifest.servicesPage[route.lang]
      : route.kind === "note"
        ? manifest.researchNotes.notes[route.noteId][route.lang]
        : manifest.legal[route.slug][route.lang];

const esc = value => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");


const inlineMarkup = (value, depth = 0) => {
  const source = String(value ?? "");
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|`([^`\n]+)`|\*\*([^*\n]+?)\*\*|\*(?!\s)([^*\n]+?)(?<!\s)\*/g;
  let html = "";
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(source)) !== null) {
    html += esc(source.slice(lastIndex, match.index));
    if (match[1] !== undefined && match[2] !== undefined) {
      html += '<a href="' + esc(match[2]) + '" target="_blank" rel="noreferrer noopener">' + esc(match[1]) + '</a>';
    } else if (match[3] !== undefined) {
      html += '<code>' + esc(match[3]) + '</code>';
    } else if (match[4] !== undefined) {
      html += '<strong>' + (depth < 2 ? inlineMarkup(match[4], depth + 1) : esc(match[4])) + '</strong>';
    } else if (match[5] !== undefined) {
      html += '<em>' + (depth < 2 ? inlineMarkup(match[5], depth + 1) : esc(match[5])) + '</em>';
    }
    lastIndex = pattern.lastIndex;
  }

  return html + esc(source.slice(lastIndex));
};

const jsonForHtml = value => JSON.stringify(value).replaceAll("<", "\\u003c");
const withBase = path => (basePath + path).replace(/\/+/g, "/") || "/";
const hrefFor = route => withBase(routePath(route));


function processContextMarkup(lang, source) {
  const isIt = lang === "it";
  const label = isIt ? "Un passo in più" : "A broader view";
  const lead = source === "quote-project"
    ? (isIt ? "Raccogliere i dati per un preventivo è solo una parte del percorso: servono anche verifiche, passaggi e responsabilità chiari." : "Collecting quote details is only one part of the workflow: review steps, handoffs and responsibilities must also be clear.")
    : source === "project"
      ? (isIt ? "La continuità tra sopralluogo, ufficio e produzione è un esempio di un problema più ampio." : "Continuity between fieldwork, office and workshop is one example of a broader workflow problem.")
      : (isIt ? "Quando questo passaggio coinvolge più strumenti e persone, il singolo automatismo non basta sempre." : "When this step involves multiple tools and people, a single automation is not always enough.");
  const anchor = isIt ? "Come affrontiamo l'automazione dei processi aziendali" : "How we approach business process automation";
  return '<aside class="process-context-link section-pad" aria-label="' + esc(label) + '"><span class="section-code">EMPV / ' + esc(label) + '</span><p>' + esc(lead) + ' <a href="' + esc(hrefFor({ kind: "processPage", lang })) + '">' + esc(anchor) + ' →</a></p></aside>';
}

function adaptAssets(html, path) {
  const depth = path.split("/").filter(Boolean).length;
  if (!depth) return html;
  const prefix = "../".repeat(depth);
  return html
    .replaceAll('src="./assets/', 'src="' + prefix + 'assets/')
    .replaceAll('href="./assets/', 'href="' + prefix + 'assets/');
}

// Static/no-JavaScript view: same footer structure, on the site's existing background.
function footerMarkup(lang) {
  const isIt = lang === "it";
  const home = hrefFor({kind:"home",lang});
  const legal = slug => hrefFor({kind:"legal",lang,slug});
  const emailIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const chatIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>';
  return [
    '<footer class="empv-glass-footer"><div class="empv-glass-panel"><div class="empv-glass-content">',
    '<div class="empv-glass-grid"><div class="empv-glass-identity">',
    '<a class="empv-glass-logo" href="', esc(home), '">EMPV</a>',
    '<p class="empv-glass-tagline">Systems · Products · AI · Research</p>',
    '<p class="empv-glass-manifesto">', esc(isIt ? "La tua azienda. Prima mappata. Poi evoluta." : "Your company. First mapped. Then evolved."), '</p>',
    '<div class="empv-glass-socials" aria-label="', esc(isIt ? "Social e contatti EMPV" : "EMPV social and contacts"), '">',
    '<a href="https://www.linkedin.com/company/emp26/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn EMPV"><span class="empv-glass-in">in</span></a>',
    '<a href="https://x.com/EMPV26" target="_blank" rel="noopener noreferrer" aria-label="X EMPV"><span class="empv-glass-x">𝕏</span></a>',
    '<a href="https://wa.me/393792438705" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp EMPV">', chatIcon, '</a>',
    '<a href="mailto:hello@empv.it" aria-label="Email EMPV">', emailIcon, '</a></div>',
    '<p class="empv-glass-location">', esc(isIt ? "Bergamo, Italia" : "Bergamo, Italy"), '</p></div>',
    '<nav class="empv-glass-links" aria-label="', esc(isIt ? "Esplora EMPV" : "Explore EMPV"), '">',
    '<h2>', isIt ? "Esplora" : "Explore", '</h2>',
    '<a href="', esc(home), '#people">', isIt ? "Chi siamo" : "Team", '</a>',
    '<a href="', esc(hrefFor({kind:"sectionIndex",lang,section:"projects"})), '">', isIt ? "Progetti" : "Projects", '</a>',
    '<a href="', esc(hrefFor({kind:"sectionIndex",lang,section:"lab"})), '">AI Lab</a>',
    '<a href="', esc(hrefFor({kind:"notesIndex",lang})), '">Research Notes</a></nav>',
    '<nav class="empv-glass-links" aria-label="', esc(isIt ? "Informazioni legali" : "Legal information"), '">',
    '<h2>', isIt ? "Legale" : "Legal", '</h2>',
    '<a href="', esc(legal("privacy")), '">Privacy policy</a>',
    '<a href="', esc(legal("cookies")), '">', isIt ? "Informativa cookie" : "Cookie policy", '</a>',
    '<a href="', esc(legal("legal")), '">', isIt ? "Note legali" : "Legal notice", '</a>',
    '<button type="button">', isIt ? "Impostazioni cookie" : "Cookie settings", '</button></nav>',
    '<div class="empv-glass-links empv-glass-contact"><h2>', isIt ? "Contatti" : "Contact", '</h2>',
    '<a href="mailto:hello@empv.it">hello@empv.it</a>',
    '<a href="https://wa.me/393792438705">WhatsApp</a>',
    '<a href="https://www.linkedin.com/company/emp26/">LinkedIn</a>',
    '<a href="https://x.com/EMPV26">X / @EMPV26</a></div></div>',
    '<div class="empv-glass-bottom"><div><span>P.IVA 04942220163</span><span>© 2026 EMPV</span></div>',
    '<strong>', isIt ? "Bergamo, Italia" : "Bergamo, Italy", '</strong></div>',
    '</div></div></footer>'
  ].join("");
}


// Prerendered equivalent of ProjectGlassCard: same layout/links before hydration.
function glassCardMarkup(item, lang, kind, headingLevel = 3) {
  const lab = kind === "lab";
  const service = kind === "service";
  const icon =
    item.slug === "psicologia-operations" || item.slug === "vertical-operations" || item.slug === "software-su-misura" ? "calendar" :
    item.slug === "pet-resort-operations" || item.slug === "local-ai" || item.slug === "ai-per-le-aziende" || item.slug === "ai-locale-privata" ? "grid" :
    item.slug === "richieste-preventivi" || item.slug === "opportunity-engine" || item.slug === "automazioni-integrazioni" ? "arrows" : "nodes";

  const shapes = {
    calendar: '<rect x="5" y="7" width="22" height="20" rx="3"/><path d="M10 4v6M22 4v6M5 14h22M11 19h5M11 23h10"/>',
    grid: '<rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="5" width="9" height="9" rx="2"/><rect x="5" y="18" width="9" height="9" rx="2"/><path d="M19 21h7M22.5 17.5v7"/>',
    arrows: '<path d="M4 9h18l-5-5M22 9l-5 5M28 22H10l5-5M10 22l5 5"/>',
    nodes: '<path d="M7 8.5 16 6l9 9-10 11-9-9z"/><circle cx="7" cy="8.5" r="2.5"/><circle cx="16" cy="6" r="2.5"/><circle cx="25" cy="15" r="2.5"/><circle cx="15" cy="26" r="2.5"/><circle cx="6" cy="17" r="2.5"/>'
  };
  const href = service
    ? (item.slug === "software-su-misura" ? hrefFor({kind:"commercial",lang,slug:"software"}) : item.slug === "ai-locale-privata" ? hrefFor({kind:"commercial",lang,slug:"local-ai"}) : item.slug === "automazioni-integrazioni" ? hrefFor({kind:"processPage",lang}) : item.slug === "empv-discovery" ? hrefFor({kind:"aiConsultingPage",lang}) : item.slug === "consulenza-ai-act" ? hrefFor({ kind: "aiActPage", lang }) : hrefFor({ kind: "servicesPage", lang }) + "#" + item.slug)
    : hrefFor({ kind: "detail", lang, detailKind: lab ? "lab" : "project", slug: item.slug });
  const label = service
    ? (lang === "it" ? "Scopri il servizio" : "Explore the service")
    : (lang === "it" ? "Apri il dettaglio" : "Open details");
  const svgArrow = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const center = service ? [
    '<p class="empv-card-question">', esc(item.description), '</p>',
    '<div class="empv-card-meta"><div><small>', esc(item.whenLabel),
    '</small><p>', esc(item.when), '</p></div><div><small>', esc(item.whatLabel),
    '</small><p>', esc(item.what), '</p></div></div>'
  ].join("") : lab ? [
    '<p class="empv-card-question">', esc(item.question), '</p>',
    '<div class="empv-card-meta"><div><small>', lang === "it" ? "Stato del repo" : "Repository state",
    '</small><p>', esc(item.state), '</p></div><div><small>',
    lang === "it" ? "Focus corrente" : "Current focus",
    '</small><p>', esc(item.focus), '</p></div></div>'
  ].join("") : [
    '<p class="empv-card-description">', esc(item.description), '</p>',
    '<div class="empv-card-tags">', item.meta.map(tag => '<span>' + esc(tag) + '</span>').join(""), '</div>'
  ].join("");

  return [
    '<div class="empv-card-entry"><a class="empv-glass-card empv-glass-card--', service ? "lab" : kind,
    '" href="', esc(href), '" aria-label="', esc(item.name + " — " + label), '">',
    '<div class="empv-card-top"><span class="empv-card-type">', esc(item.index), ' / ', esc(item.kind), '</span>',
    '<span class="empv-card-disc"><svg class="empv-card-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">',
    shapes[icon], '</svg></span></div>',
    '<h' + headingLevel + ' class="empv-card-title">', esc(item.name), '</h' + headingLevel + '>',
    center,
    '<div class="empv-card-action"><span>',
    service ? (lang === "it" ? "Scopri il servizio" : "Explore the service") :
      lab ? (lang === "it" ? "Esplora la ricerca" : "Explore research") :
      (lang === "it" ? "Scopri il progetto" : "View project"),
    '</span>', svgArrow, '</div></a></div>'
  ].join("");
}

function homeMarkup(lang) {
  const c = copy[lang];
  const it = lang === "it";
  const contactLabel = it ? "Profilo e contatti" : "Profile and contact";
  const projectLabel = it ? "Cosa abbiamo costruito" : "What we built";
  const questionLabel = it ? "Cosa stiamo testando" : "What we are testing";
  const repoLabel = it ? "Stato del repo" : "Repository state";
  const focusLabel = it ? "Focus corrente" : "Current focus";
  const contactSubject = it
    ? "EMPV — Parliamo di un processo aziendale"
    : "EMPV — Let's discuss a business process";

  // Keep the crawler/no-JavaScript content visually aligned with the actual React UI.
  // This source is replaced by React when JavaScript runs; do not modify the Hero.
  const teamCard = (name, role, description, person, portrait, variant) => [
    '<article class="person team-person person--', variant, '">',
    '<div class="team-card-surface">',
    '<div class="team-card-content">',
    '<div class="team-portrait">',
    '<img src="', esc(withBase("/team/" + portrait)), '" alt="', esc(name + " — " + role + ", EMPV"), '" width="170" height="170" loading="lazy" decoding="async">',
    '</div>',
    '<h3 class="team-name">', esc(name), '</h3>',
    '<p class="team-role">', esc(role), '</p>',
    '<p class="team-description">', esc(description), '</p>',
    '</div>',
    '<a class="team-profile-action" href="', esc(hrefFor({kind:"businessCard",lang:"it",person})), '">',
    '<span>', esc(contactLabel), '</span><span aria-hidden="true">↗</span>',
    '</a></div></article>'
  ].join("");

  const serviceItems = services[lang].map(item => glassCardMarkup(item, lang, "service")).join("");

  const faqItems = faqItemsMarkup(faqs[lang]);

  return [
    '<div class="site-shell" data-prerendered="true">',
    '<header class="topbar topbar-home"><a class="wordmark wordmark-pill" href="#top" aria-label="EMPV home">EMPV</a><nav class="desktop-nav" aria-label="Primary navigation">',
    '<a href="#people"><span>', esc(c.nav.people), '</span></a>',
    '<a href="#services"><span>', esc(c.nav.services), '</span></a>',
    '<a href="', esc(hrefFor({ kind: "sectionIndex", lang, section: "projects" })), '"><span>', esc(c.nav.work), '</span></a>',
    '<a href="', esc(hrefFor({ kind: "sectionIndex", lang, section: "lab" })), '"><span>', esc(c.nav.labs), '</span></a>',
    '<a href="#faq"><span>', esc(c.nav.faq), '</span></a>',
    '<a href="', esc(hrefFor({ kind: "notesIndex", lang })), '"><span>', esc(c.nav.notes), '</span></a>',
    '</nav><div class="topbar-actions"><nav class="empv-mode-switch" aria-label="', it ? "Modalità sito" : "Site mode", '"><a href="', esc(hrefFor({kind:"home",lang})), '" aria-current="page">Human</a><a href="', esc(withBase("/agent/"+lang+"/")), '">Agent</a></nav></div></header>',
    '<main>',
    '<section class="hero" id="top"><div class="hero-inner">',
    '<div class="eyebrow" aria-hidden="true">&nbsp;</div>',
    '<h1><span>', esc(c.heroTitleA), '</span> <span class="outline">', esc(c.heroTitleB), '</span></h1>',
    '<div class="hero-bottom"><p>', esc(c.heroBody), '</p></div>',
    '</div></section>',
    '<section class="people section-pad" id="people"><div class="section-head people-head"><div><div class="eyebrow">', esc(c.peopleLabel), '</div><h2>', esc(c.peopleTitle), '</h2></div></div>',
    '<div class="people-grid">',
    teamCard("Enrico Peruffo",c.enricoRole,c.enricoText,"enrico","enrico-peruffo.webp","a"),
    teamCard("Michele Valleri",c.micheleRole,c.micheleText,"michele","michele-valleri.avif","b"),
    '</div></section>',
    '<section class="labs section-pad" id="services"><div class="section-head labs-head"><div><div class="eyebrow">', esc(c.servicesLabel), '</div><h2>', esc(c.servicesTitle), '</h2></div><p>', esc(c.servicesIntro), '</p></div>',
    '<div class="lab-list empv-card-grid">', serviceItems, '</div></section>',
    '<section class="contact-prompt section-pad">',
    '<div class="contact-prompt-main"><div><div class="eyebrow">EMPV / ', it ? "PARLIAMONE" : "LET'S TALK", '</div>',
    '<h2>', it ? "Da quale processo partiamo?" : "Which process should we start with?", '</h2></div>',
    '<p>', it ? "Raccontaci come lavorate oggi e cosa vorreste migliorare. Valutiamo insieme se e come intervenire." :
    "Tell us how your team works today and what you would like to improve. We'll assess together whether and how we can help.", '</p></div>',
    '<div class="contact-prompt-actions">',
    '<a class="contact-action contact-action-primary" href="mailto:hello@empv.it?subject=', encodeURIComponent(contactSubject), '">',
    '<span class="contact-action-label">', it ? "Raccontaci il processo" : "Tell us about the process", '</span>',
    '<span class="contact-action-icon" aria-hidden="true">↗</span></a>',
    '<a class="contact-action contact-action-secondary" href="https://wa.me/393792438705">',
    '<span class="contact-action-label">', it ? "Scrivici su WhatsApp" : "Message us on WhatsApp", '</span>',
    '<span class="contact-action-icon" aria-hidden="true">↗</span></a></div></section>',
    '<section class="technology-network section-pad" id="technologies" aria-labelledby="technologies-title">', networkMarkup(lang), '</section>',
    '<section class="faq section-pad" id="faq"><div class="faq-layout"><div class="faq-intro"><div class="eyebrow">', esc(c.faqLabel), '</div><h2>', esc(c.faqTitle), '</h2><p>', esc(c.faqIntro), '</p></div>',
    '<div class="faq-list">', faqItems, '</div></div></section>',
    '</main>',
    footerMarkup(lang),
    '</div>'
  ].join("");
}

function detailMarkup(route) {
  const detail = getDetail(route.lang, route.slug);
  if (!detail) return "";
  const isIt = route.lang === "it";
  const homeHref = hrefFor({ kind: "home", lang: route.lang });
  const backHref = hrefFor({
    kind: "sectionIndex",
    lang: route.lang,
    section: detail.type === "project" ? "projects" : "lab"
  });
  const backLabel = detail.type === "project"
    ? (isIt ? "Torna ai progetti" : "Back to projects")
    : "AI Lab";
  const alternateLang = isIt ? "en" : "it";
  const alternateHref = hrefFor({
    kind: "detail",
    lang: alternateLang,
    detailKind: detail.type,
    slug: route.slug
  });
  const mainTitle = detail.type === "project" ? (detail.problemTitle || detail.title) : detail.title;
  const statusLabel = detail.type === "project"
    ? (isIt ? "Cosa abbiamo cambiato" : "What we changed")
    : detail.statusLabel;
  const statusText = detail.type === "project"
    ? (detail.solutionTitle || detail.status)
    : detail.status;

  const comparison = detail.comparison
    ? '<section class="detail-comparison section-pad"><article><div class="eyebrow">' +
      esc(detail.comparison.leftLabel) + '</div><h2>' + esc(detail.comparison.leftTitle) +
      '</h2><p>' + esc(detail.comparison.leftBody) +
      '</p></article><div class="detail-transition" aria-hidden="true">↗</div>' +
      '<article><div class="eyebrow">' + esc(detail.comparison.rightLabel) +
      '</div><h2>' + esc(detail.comparison.rightTitle) + '</h2><p>' +
      esc(detail.comparison.rightBody) + '</p></article></section>'
    : "";

  const blocks = detail.blocks.map(block =>
    '<article class="detail-block"><div class="eyebrow">' + esc(block.label) +
    '</div><div class="detail-block-main"><h2>' + esc(block.title) + '</h2><p>' +
    esc(block.body) + '</p>' +
    (block.bullets ? '<ul>' + block.bullets.map(item => '<li>' + esc(item) + '</li>').join("") + '</ul>' : "") +
    '</div></article>'
  ).join("");

  return [
    '<div class="detail-shell" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(homeHref), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(backHref), '">', esc(backLabel), '</a>',
    '<a class="lang-switch" href="', esc(alternateHref), '" hreflang="', alternateLang, '">', alternateLang.toUpperCase(), '</a>',
    '</header>',
    '<main>',
    '<section class="detail-hero"><div class="detail-hero-inner">',
    '<div class="detail-kicker-row"><span class="eyebrow">EMPV / ',
    detail.type === "project" ? (isIt ? "Progetto" : "Project") : "AI Lab",
    '</span><span class="detail-index">', esc(detail.index), '</span></div>',
    '<div class="detail-title-wrap', detail.type === "project" ? " detail-title-project" : "", '"><p class="detail-kicker">', esc(detail.kicker), '</p>',
    detail.type === "project" ? '<p class="detail-project-name">' + esc(detail.title) + '</p>' : "",
    '<h1>', esc(mainTitle), '</h1></div>',
    '<div class="detail-hero-bottom"><p class="detail-lead">', esc(detail.lead),
    '</p><div class="detail-status"><span>', esc(statusLabel), '</span><strong>',
    esc(statusText), '</strong></div></div>',
    '<div class="tags detail-tags">', detail.tags.map(tag => '<span>' + esc(tag) + '</span>').join(""), '</div>',
    '</div></section>',
    comparison,
    '<section class="detail-blocks section-pad">', blocks, '</section>',
    detail.boundary ? '<section class="detail-boundary section-pad"><div class="section-code">EMPV / NOTE</div><p>' + esc(detail.boundary) + '</p></section>' : "",
    (detail.type === "project" && (route.slug === "commesse-posa" || route.slug === "richieste-preventivi")) ? processContextMarkup(route.lang, route.slug === "richieste-preventivi" ? "quote-project" : "project") : "",
    '<section class="detail-end section-pad"><a href="', esc(backHref), '"><span>', esc(backLabel), '</span></a></section>',
    '</main></div>'
  ].join("");
}


function faqItemsMarkup(items) {
  return items.map((item, index) => [
    '<details class="faq-item"><summary>',
    '<span class="faq-index">', String(index + 1).padStart(2,"0"), '</span>',
    '<span class="faq-question">', esc(item.question), '</span>',
    '<span class="faq-toggle" aria-hidden="true">+</span></summary>',
    '<div class="faq-answer"><p>', esc(item.answer),
    item.link ? ' <a href="' + esc(hrefFor(item.link.route) + (item.link.fragment ? "#" + item.link.fragment : "")) + '">' + esc(item.link.label) + '</a>' : "",
    '</p></div></details>'
  ].join("")).join("");
}

function sectionIndexMarkup(route) {
  const lang = route.lang;
  const isProjects = route.section === "projects";
  const title = isProjects
    ? (lang === "it" ? "Progetti costruiti sui processi reali." : "Projects built around real operating processes.")
    : (lang === "it" ? "AI Lab: ipotesi trasformate in sistemi verificabili." : "AI Lab: turning hypotheses into verifiable systems.");
  const intro = isProjects
    ? (lang === "it"
      ? "Una raccolta dei sistemi realizzati da EMPV partendo da flussi di lavoro, strumenti, ruoli e vincoli già presenti nelle organizzazioni."
      : "A collection of systems built by EMPV around existing workflows, tools, roles and operating constraints.")
    : (lang === "it"
      ? "Linee di ricerca e prototipi sviluppati per capire quali idee AI reggono tecnicamente, operativamente e come prodotto."
      : "Research directions and prototypes used to test which AI ideas hold up technically, operationally and as products.");
  const alternateLang = lang === "it" ? "en" : "it";
  const items = isProjects ? selected[lang] : labs[lang];
  const rows = items.map(item => glassCardMarkup(item, lang, isProjects ? "project" : "lab", 2)).join("");

  return [
    '<div class="detail-shell section-index-shell" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(hrefFor({ kind: "home", lang })), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(hrefFor({ kind: "home", lang })), '">',
    lang === "it" ? "Torna alla home" : "Back home",
    '</a>',
    '<a class="lang-switch" href="', esc(hrefFor({ kind: "sectionIndex", lang: alternateLang, section: route.section })), '" hreflang="', alternateLang, '">', alternateLang.toUpperCase(), '</a>',
    '</header><main>',
    '<section class="notes-index-hero"><div class="notes-index-hero-inner">',
    '<div class="eyebrow">EMPV / ', isProjects ? (lang === "it" ? "PROGETTI" : "PROJECTS") : "AI LAB", '</div>',
    '<h1>', esc(title), '</h1><p>', esc(intro), '</p>',
    '</div></section>',
    '<section class="', isProjects ? "work" : "labs", ' section-pad"><div class="', isProjects ? "project-list empv-card-grid" : "lab-list empv-card-grid", '">',
    rows,
    '</div></section>',
    isProjects ? "" : '<section class="faq section-pad" id="lab-faq"><div class="faq-layout"><div class="faq-intro"><div class="eyebrow">EMPV / AI LAB</div><h2>' + (lang === "it" ? "Ricerca e collaborazioni." : "Research and collaborations.") + '</h2></div><div class="faq-list">' + faqItemsMarkup(labFaqs[lang]) + '</div></div></section>',
    '</main>',
    footerMarkup(lang),
    '</div>'
  ].join("");
}


function notesIndexMarkup(lang, page = 1) {
  const count = notesPageCount(researchNotes.length);
  const pageHref = number => esc(hrefFor({ kind: "notesIndex", lang, page: number }));
  const pagination = count <= 1 ? "" : [
    '<nav class="research-notes-pagination" aria-label="', lang === "it" ? "Pagine delle Research Notes" : "Research Notes pages", '">',
    page > 1 ? '<a rel="prev" href="' + pageHref(page - 1) + '">' + (lang === "it" ? "← Precedente" : "← Previous") + "</a>" : "",
    Array.from({ length: count }, (_, i) => i + 1).map(number => '<a href="' + pageHref(number) + '" aria-label="' + (lang === "it" ? "Pagina " : "Page ") + number + '"' + (number === page ? ' aria-current="page"' : "") + ">" + number + "</a>").join(""),
    page < count ? '<a rel="next" href="' + pageHref(page + 1) + '">' + (lang === "it" ? "Successiva →" : "Next →") + "</a>" : "",
    "</nav>"
  ].join("");
  const intro = lang === "it"
    ? "Appunti tecnici e operativi su ciò che costruiamo, testiamo e impariamo: architetture, automazioni, AI locale, integrazioni e decisioni di prodotto."
    : "Technical and operational notes on what we build, test and learn: architectures, automation, local AI, integrations and product decisions.";
  const title = lang === "it"
    ? "Note su sistemi, AI e operazioni."
    : "Notes on systems, AI and operations.";

  // Match the client-side ResearchNotesIndex grid, so the crawler/no-JS
  // version does not briefly render unstyled <article> elements.
  const formatPublished = value => new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value + "T12:00:00Z"));

  const rows = notesPageItems(researchNotes, page).map(note => [
    '<a class="research-note-row" href="', esc(hrefFor({ kind: "note", lang, noteId: note.id })), '">',
    '<span class="research-note-index">NOTE / ', esc(note.index), '</span>',
    '<div class="research-note-main"><span class="research-note-category">', esc(note.category[lang]), '</span>',
    '<h2>', esc(note.title[lang]), '</h2><p>', esc(note.dek[lang]), '</p>',
    '<div class="research-note-meta"><span>', esc(formatPublished(note.published)), '</span>',
    '<span>', esc(note.readingTime[lang]), '</span>',
    note.tags[lang].slice(0, 3).map(tag => '<span>' + esc(tag) + '</span>').join(""),
    '</div></div><span class="research-note-arrow" aria-hidden="true">↗</span></a>',
  ].join("")).join("");

  return [
    '<div class="detail-shell notes-shell" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(hrefFor({ kind: "home", lang })), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(hrefFor({ kind: "home", lang })), '">',
    lang === "it" ? "Torna alla home" : "Back home",
    '</a></header><main>',
    '<section class="notes-index-hero"><div class="notes-index-hero-inner">',
    '<div class="eyebrow">EMPV / RESEARCH NOTES</div><h1>', esc(title), '</h1><p>', esc(intro), '</p>',
    '</div></section><section class="notes-index-list section-pad"><div class="research-note-list">',
    rows,
    '</div>', pagination, '</section></main></div>'
  ].join("");
}


function shareMarkup(route, note) {
  const url = canonical(route);
  const lang = route.lang;
  const title = note.title[lang] + " — EMPV Research Notes";
  const version = researchNoteSocialVersion(note);
  const sharedUrl = url + "?share=" + version;
  const linkedIn = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(sharedUrl);
  const x = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(title) + "&url=" + encodeURIComponent(sharedUrl);
  const whatsapp = "https://wa.me/?text=" + encodeURIComponent(title + " " + sharedUrl);

  return [
    '<div role="group" class="research-note-share-actions" aria-label="', lang === "it" ? "Condividi questa Research Note" : "Share this Research Note", '">',
    '<a class="research-note-share-primary" href="', esc(sharedUrl), '">', lang === "it" ? "Condividi" : "Share", '</a>',
    '<a href="', esc(linkedIn), '" target="_blank" rel="noreferrer noopener">LinkedIn</a>',
    '<a href="', esc(x), '" target="_blank" rel="noreferrer noopener">X</a>',
    '<a href="', esc(whatsapp), '" target="_blank" rel="noreferrer noopener">WhatsApp</a>',
    '<a href="', esc(sharedUrl), '">', lang === "it" ? "Copia link" : "Copy link", '</a>',
    '</div>'
  ].join("");
}

function noteMarkup(route) {
  const note = getResearchNoteById(route.noteId);
  if (!note) return "";
  const lang = route.lang;
  const alternateLang = lang === "it" ? "en" : "it";
  const blocks = note.sections[lang].map(section =>
    '<article class="detail-block research-note-block"><div class="eyebrow">' + esc(section.label) +
    '</div><div class="detail-block-main"><h2>' + esc(section.title) + '</h2><div class="research-note-copy">' +
    section.paragraphs.map(paragraph => '<p>' + inlineMarkup(paragraph) + '</p>').join("") + '</div>' +
    (section.bullets ? '<ul>' + section.bullets.map(item => '<li>' + inlineMarkup(item) + '</li>').join("") + '</ul>' : "") +
    '</div></article>'
  ).join("");

  return [
    '<div class="detail-shell notes-shell" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(hrefFor({ kind: "home", lang })), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(hrefFor({ kind: "notesIndex", lang })), '">Research Notes</a>',
    '<a class="lang-switch" href="', esc(hrefFor({ kind: "note", lang: alternateLang, noteId: note.id })), '" hreflang="', alternateLang, '">', alternateLang.toUpperCase(), '</a>',
    '</header><main>',
    '<section class="detail-hero research-note-hero"><div class="detail-hero-inner">',
    '<div class="detail-kicker-row"><span class="eyebrow">EMPV / RESEARCH NOTES</span><span class="detail-index">NOTE / ', esc(note.index), '</span></div>',
    '<div class="detail-title-wrap detail-title-project research-note-title"><p class="detail-kicker">', esc(note.category[lang]), '</p><h1>', esc(note.title[lang]), '</h1></div>',
    '<div class="detail-hero-bottom"><p class="detail-lead">', inlineMarkup(note.dek[lang]), '</p><div class="detail-status"><span>',
    lang === "it" ? "Pubblicata" : "Published",
    '</span><strong>', esc(note.published), ' · ', esc(note.readingTime[lang]), '</strong></div></div>',
    '<div class="tags detail-tags">', note.tags[lang].map(tag => '<span>' + esc(tag) + '</span>').join(""), '</div>',
    '</div></section>',
    '<section class="detail-blocks section-pad research-note-blocks">', blocks, '</section>',
    '<section class="detail-boundary section-pad research-note-takeaway"><div class="section-code">EMPV / TAKEAWAY</div><p>', inlineMarkup(note.takeaway[lang]), '</p></section>',
    (note.id === "quote-intake" || note.id === "email-to-order" || note.id === "integrate-not-replace") ? processContextMarkup(lang, "note") : "",
    '<section class="research-note-end"><a class="research-note-back" href="', esc(hrefFor({ kind: "notesIndex", lang })), '"><span aria-hidden="true">←</span><span>Research Notes</span></a>',
    shareMarkup(route, note), '</section>',
    '</main></div>'
  ].join("");
}


function processPageMarkup(route) {
  const lang = route.lang;
  const isIt = lang === "it";
  const c = processPageContent[lang];
  const otherLang = isIt ? "en" : "it";
  const notesHref = hrefFor({ kind: "notesIndex", lang });
  const emailSubject = isIt ? "EMPV — Parliamo di un processo aziendale" : "EMPV — Let's discuss a business workflow";
  const emailHref = "mailto:hello@empv.it?subject=" + encodeURIComponent(emailSubject);
  const blocks = c.sections.map(section =>
    '<article class="detail-block research-note-block"><div class="eyebrow">' + esc(section.label) +
    '</div><div class="detail-block-main"><h2>' + esc(section.title) + '</h2><div class="research-note-copy">' +
    section.paragraphs.map(p => '<p>' + esc(p) + '</p>').join("") + '</div>' +
    (section.bullets ? '<ul>' + section.bullets.map(item => '<li>' + esc(item) + '</li>').join("") + '</ul>' : "") +
    '</div></article>'
  ).join("");
  const related = c.resources.map(item => {
    const href = item.kind === "note"
      ? hrefFor({ kind: "note", lang, noteId: item.id })
      : hrefFor({ kind: "detail", lang, detailKind: "project", slug: item.id });
    return '<a class="process-related-item" href="' + esc(href) + '"><span><strong>' + esc(item.title) + '</strong><small>' + esc(item.description) + '</small></span><span aria-hidden="true">↗</span></a>';
  }).join("");
  const whatsappHeroHref =
    "https://wa.me/393792438705?text=" +
    encodeURIComponent(
      isIt
        ? "Buongiorno, vorrei informazioni sull'automazione dei processi aziendali."
        : "Hello, I would like information about business process automation."
    );
  const faqHtml =
    c.faqs && c.faqs.length
      ? '<section class="faq section-pad" id="process-faq" aria-labelledby="process-faq-title">' +
        '<div class="faq-layout"><div class="faq-intro"><div class="eyebrow">EMPV / FAQ</div><h2 id="process-faq-title">' +
        esc(c.faqTitle) +
        "</h2><p>" +
        esc(c.faqIntro) +
        '</p></div><div class="faq-list">' +
        c.faqs
          .map(
            (item, idx) =>
              '<details class="faq-item"><summary><span class="faq-index">' +
              String(idx + 1).padStart(2, "0") +
              '</span><span class="faq-question">' +
              esc(item.question) +
              '</span><span class="faq-toggle" aria-hidden="true">+</span></summary><div class="faq-answer"><p>' +
              esc(item.answer) +
              "</p></div></details>"
          )
          .join("") +
        "</div></div></section>"
      : "";
  return [
    '<div class="detail-shell process-page" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(hrefFor({ kind: "home", lang })), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(notesHref), '">Research Notes</a>',
    '<a class="lang-switch" href="', esc(hrefFor({ kind: "processPage", lang: otherLang })), '" hreflang="', otherLang, '">', otherLang.toUpperCase(), '</a>',
    '</header><main>',
    '<section class="detail-hero process-hero"><div class="detail-hero-inner">',
    '<div class="detail-kicker-row"><span class="eyebrow">EMPV / ', isIt ? "Processi aziendali" : "Business workflows", '</span><span class="detail-index">EMPV / BERGAMO</span></div>',
    '<div class="detail-title-wrap detail-title-project"><p class="detail-kicker">', esc(c.kicker), '</p><h1>', esc(c.title), '</h1></div>',
    '<div class="detail-hero-bottom"><p class="detail-lead">', esc(c.lead), '</p><div class="detail-status"><span>', esc(c.principleLabel),
    '</span><strong>', esc(c.principle), '</strong></div></div>',
    '<div class="tags detail-tags">', c.tags.map(tag => '<span>' + esc(tag) + '</span>').join(""), '</div>',
    '<div class="commercial-hero-actions">',
    '<a class="commercial-hero-pill is-primary" href="#richiedi-contatto"><span>', isIt ? "Prenota call gratuita 30 min" : "Book a free 30-min call", '</span><span class="commercial-hero-pill-icon" aria-hidden="true">↓</span></a>',
    '<a class="commercial-hero-pill" href="', esc(whatsappHeroHref), '" data-contact-placement="process_page_hero"><span>WhatsApp</span><span class="commercial-hero-pill-icon" aria-hidden="true">↗</span></a>',
    '<a class="commercial-hero-pill" href="tel:+393792438705" data-contact-placement="process_page_hero"><span>', isIt ? "Chiama +39 379 243 8705" : "Call +39 379 243 8705", '</span><span class="commercial-hero-pill-icon" aria-hidden="true">☎</span></a>',
    '</div>',
    '<div class="commercial-trust-bar">', isIt ? "Bergamo e Lombardia · Prima call tecnica di 30 min senza impegno · Risposta entro 1 giorno lavorativo" : "Bergamo &amp; Lombardy · Free 30-min technical call · Reply within 1 business day", '</div>',
    '</div></section>',
    '<section class="detail-blocks section-pad research-note-blocks">', blocks, '</section>',
    faqHtml,
    '<section class="process-related section-pad" aria-labelledby="process-related-title"><div class="section-code">EMPV / ', esc(c.relatedLabel),
    '</div><h2 id="process-related-title">', esc(c.relatedTitle), '</h2><p class="process-related-intro">', esc(c.relatedIntro),
    ' <a href="', esc(hrefFor({ kind: "servicesPage", lang })), '">', esc(c.servicesLinkLabel), '</a></p>',
    '<div class="process-related-list">', related, '</div></section>',
    '<section class="process-contact section-pad" id="richiedi-contatto" aria-labelledby="process-contact-title"><div class="section-code">EMPV / ', esc(c.contactLabel),
    '</div><div class="process-contact-main"><h2 id="process-contact-title">', esc(c.contactTitle), '</h2><p>', esc(c.contactBody), '</p>',
    '<div class="process-contact-actions"><a href="', esc(emailHref), '" data-contact-placement="process_page">', esc(c.emailLabel), ' ↗</a>',
    '<a href="https://wa.me/393792438705" data-contact-placement="process_page">', esc(c.whatsappLabel), ' ↗</a>',
    '<a href="tel:+393792438705" data-contact-placement="process_page">', isIt ? "Chiamaci" : "Call us", ' ↗</a></div></div></section>',
    '<section class="detail-end section-pad"><a href="', esc(notesHref), '">', esc(c.backLabel), '</a></section>',
    '</main>', footerMarkup(lang), '</div>'
  ].join("");
}

function servicesPageMarkup(route) {
  const lang = route.lang;
  const isIt = lang === "it";
  const otherLang = isIt ? "en" : "it";
  const c = servicesPageCopy[lang];
  const homeHref = hrefFor({ kind: "home", lang });
  const processHref = hrefFor({ kind: "processPage", lang });
  const emailSubject = isIt ? "EMPV — Parliamo di un processo aziendale" : "EMPV — Let's discuss a business process";
  const emailHref = "mailto:hello@empv.it?subject=" + encodeURIComponent(emailSubject);
  const evidence = selected[lang].map(project => [
    '<a class="process-related-item" href="',
    esc(hrefFor({ kind: "detail", lang, detailKind: "project", slug: project.slug })),
    '"><span><strong>', esc(project.name), '</strong><small>',
    esc(project.description),
    '</small></span><span aria-hidden="true">↗</span></a>'
  ].join("")).join("");
  const sections = services[lang].map(item => [
    '<article id="', esc(item.slug), '" class="detail-block" aria-labelledby="service-', esc(item.slug), '">',
    '<div class="eyebrow">', esc(item.index), ' / ', esc(item.kind), '</div>',
    '<div class="detail-block-main"><h2 id="service-', esc(item.slug), '">', esc(item.name), '</h2>',
    '<p>', esc(item.description), '</p><ul>',
    '<li><strong>', esc(item.whenLabel), ':</strong> ', esc(item.when), '</li>',
    '<li><strong>', esc(item.whatLabel), ':</strong> ', esc(item.what), '</li>',
    '</ul>', item.slug === 'software-su-misura' ? '<p><a href="' + esc(hrefFor({kind:"commercial",lang,slug:"software"})) + '">' + (lang==="it"?"Approfondisci lo sviluppo software":"Explore software development") + ' ↗</a></p>' : '', item.slug === 'ai-locale-privata' ? '<p><a href="' + esc(hrefFor({kind:"commercial",lang,slug:"local-ai"})) + '">' + (lang==="it"?"Approfondisci l’AI locale":"Explore on-premise AI") + ' ↗</a></p>' : '', item.slug === 'ai-per-le-aziende' ? '<p><a href="' + esc(hrefFor({kind:"commercial",lang,slug:"training"})) + '">' + (lang==="it"?"Formazione AI aziendale":"AI training for businesses") + ' ↗</a></p>' : '', item.slug === 'empv-discovery' ? '<p><a href="' + esc(hrefFor({kind:"aiConsultingPage",lang})) + '">' + esc(aiConsultingContent[lang].learn) + ' ↗</a></p>' : '', item.slug === 'consulenza-ai-act' ? '<p><a href="' + esc(hrefFor({ kind: 'aiActPage', lang })) + '">' + esc(aiActContent[lang].learn) + ' ↗</a></p>' : '', '</div></article>'
  ].join("")).join("");

  return [
    '<div class="detail-shell services-page" data-prerendered="true">',
    '<header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(homeHref), '" aria-label="EMPV home">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(homeHref + "#services"), '">', esc(c.backLabel), '</a>',
    '<a class="lang-switch" href="', esc(hrefFor({ kind: "servicesPage", lang: otherLang })), '" hreflang="', otherLang, '">', otherLang.toUpperCase(), '</a>',
    '</header><main>',
    '<section class="notes-index-hero"><div class="notes-index-hero-inner">',
    '<div class="eyebrow">', esc(c.kicker), '</div><h1>', esc(c.title), '</h1><p>', esc(c.intro),
    '</p></div></section>',
    '<section class="detail-blocks section-pad" aria-label="', isIt ? "Servizi EMPV" : "EMPV services", '">',
    sections, '</section>',
    '<section class="process-related section-pad" aria-labelledby="services-evidence-title">',
    '<div class="section-code">EMPV / ', esc(c.evidenceLabel), '</div>',
    '<h2 id="services-evidence-title">', esc(c.evidenceTitle), '</h2>',
    '<p class="process-related-intro">', esc(c.evidenceIntro), '</p>',
    '<div class="process-related-list">', evidence, '</div></section>',
    '<section class="process-related section-pad" aria-labelledby="services-related-title">',
    '<div class="section-code">EMPV / ', esc(c.relatedLabel), '</div>',
    '<h2 id="services-related-title">', esc(c.relatedTitle), '</h2>',
    '<p class="process-related-intro">', esc(c.relatedText), '</p>',
    '<div class="process-related-list"><a class="process-related-item" href="', esc(processHref), '">',
    '<span><strong>', esc(c.relatedLink), '</strong></span><span aria-hidden="true">↗</span></a></div></section>',
    '<section class="process-contact section-pad" aria-labelledby="services-contact-title">',
    '<div class="section-code">EMPV / ', esc(c.contactLabel), '</div>',
    '<div class="process-contact-main"><h2 id="services-contact-title">', esc(c.contactTitle), '</h2>',
    '<p>', esc(c.contactText), '</p><div class="process-contact-actions">',
    '<a href="', esc(emailHref), '" data-contact-placement="services_page">', esc(c.emailLabel), ' ↗</a>',
    '<a href="https://wa.me/393792438705" data-contact-placement="services_page">', esc(c.whatsappLabel), ' ↗</a>',
    '</div></div></section>',
    '</main>', footerMarkup(lang), '</div>'
  ].join("");
}

function businessCardMarkup(route) {
  const card = businessCards[route.person];
  const asset = path => withBase("/" + (path.startsWith("/") ? path.slice(1) : path));
  return [
    '<div class="business-card-shell business-card-shell--', esc(route.person), '" data-prerendered="true">',
    '<header class="business-card-topbar"><a class="business-card-brand" href="', esc(withBase("/it/")), '">EMPV</a><span>Digital business card</span></header>',
    '<main class="business-card-layout"><article class="business-card-panel">',
    '<div class="business-card-photo-wrap"><img class="business-card-photo" src="', esc(asset(card.photo)), '" alt="', esc(card.name), '" /></div>',
    '<div class="business-card-identity"><span class="business-card-kicker">EMPV / CONTACT</span><h1>', esc(card.name), '</h1><p class="business-card-role">', esc(card.role), '</p><p class="business-card-description">', esc(card.description), '</p></div>',
    '<div class="business-card-actions">',
    '<a class="business-card-action business-card-action--primary" href="', esc(asset(card.vcard)), '"><span>Salva contatto</span></a>',
    '<a class="business-card-action" href="', esc(card.whatsapp), '"><span>WhatsApp</span></a>',
    '<a class="business-card-action" href="mailto:', esc(card.email), '"><span>', esc(card.email), '</span></a>',
    '<a class="business-card-action" href="', esc(card.linkedin), '"><span>LinkedIn</span></a>',
    '<a class="business-card-action" href="', esc(card.x), '"><span>X / @EMPV26</span></a>',
    '<a class="business-card-action" href="', esc(card.website), '"><span>Visita EMPV</span></a>',
    '</div>',
    '<div class="business-card-footer"><div><span>EMPV</span><strong>Systems · Products · AI · Research</strong></div><a href="', esc(card.website), '">empv.it</a></div>',
    '</article><aside class="business-card-qr-panel"><div class="business-card-qr-frame"><img src="', esc(asset(card.qr)), '" alt="QR code per ', esc(card.name), '" /></div><div><span>QR personale</span><p>Scansiona per aprire questa e-card su un altro dispositivo.</p></div><small>', esc(card.url.replace("https://", "")), '</small></aside>',
    '</main></div>'
  ].join("");
}

function legalMarkup(route) {
  const pageCopy = copyFor(route);
  return '<div class="detail-shell" data-prerendered="true"><main class="detail-not-found"><div class="eyebrow">EMPV</div><h1>' +
    esc(pageCopy.title.replace(/\s*\|\s*EMPV$/, "")) + '</h1><p>' +
    esc(pageCopy.description) + '</p></main></div>';
}


function aiActPageMarkup(route) {
 const lang = route.lang;
 const other = lang === "it" ? "en" : "it";
 const c = aiActContent[lang];
 return ['<div class="detail-shell services-page" data-prerendered="true"><header class="topbar detail-topbar">',
 '<a class="wordmark" href="', esc(hrefFor({kind:"home",lang})), '" aria-label="EMPV home">EMPV</a>',
 '<a class="detail-nav-back" href="', esc(hrefFor({kind:"servicesPage",lang})+"#consulenza-ai-act"), '">', esc(c.back), '</a>',
 '<a class="lang-switch" href="', esc(hrefFor({kind:"aiActPage",lang:other})), '" hreflang="',other,'">',other.toUpperCase(),'</a></header>',
 '<main class="empv-consultation">',consultationMarkup("act",lang,basePath,c.faq),'</main>',footerMarkup(lang),'</div>'].join("");
}
function aiConsultingPageMarkup(route) {
 const lang = route.lang;
 const other = lang === "it" ? "en" : "it";
 const c = aiConsultingContent[lang];
 return ['<div class="detail-shell services-page" data-prerendered="true"><header class="topbar detail-topbar">',
 '<a class="wordmark" href="', esc(hrefFor({kind:"home",lang})), '" aria-label="EMPV home">EMPV</a>',
 '<a class="detail-nav-back" href="', esc(hrefFor({kind:"servicesPage",lang})+"#empv-discovery"), '">', esc(c.back), '</a>',
 '<a class="lang-switch" href="', esc(hrefFor({kind:"aiConsultingPage",lang:other})), '" hreflang="',other,'">',other.toUpperCase(),'</a></header>',
 '<main class="empv-consultation">',consultationMarkup("ai",lang,basePath,c.faq),'</main>',footerMarkup(lang),'</div>'].join("");
}
function commercialPageMarkup(route) {
  const { lang, slug } = route;
  const c = commercialCopy[lang][slug];
  const other = lang === "it" ? "en" : "it";
  const related = (target, label) =>
    '<a class="process-related-item" href="' + esc(hrefFor(target)) + '"><span><strong>' + esc(label) + '</strong></span> ↗</a>';
  const relatedFromItem = (item) => {
    if (item.kind === "processPage") return related({ kind: "processPage", lang }, item.label);
    if (item.kind === "aiConsultingPage") return related({ kind: "aiConsultingPage", lang }, item.label);
    if (item.kind === "aiActPage") return related({ kind: "aiActPage", lang }, item.label);
    if (item.kind === "commercial" && item.slug) return related({ kind: "commercial", lang, slug: item.slug }, item.label);
    if (item.kind === "detail" && item.detailKind && item.slug) {
      return related({ kind: "detail", lang, detailKind: item.detailKind, slug: item.slug }, item.label);
    }
    if (item.kind === "note" && item.noteId) return related({ kind: "note", lang, noteId: item.noteId }, item.label);
    return "";
  };
  const blocksHtml = c.sections
    .map((x, i) => {
      const bulletsHtml =
        x.bullets && x.bullets.length
          ? "<ul>" + x.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>"
          : "";
      return (
        '<article class="detail-block"><div class="eyebrow">' +
        String(i + 1).padStart(2, "0") +
        '</div><div class="detail-block-main"><h2>' +
        esc(x.title) +
        "</h2><p>" +
        esc(x.text) +
        "</p>" +
        bulletsHtml +
        "</div></article>"
      );
    })
    .join("");
  const faqHtml =
    c.faqs && c.faqs.length
      ? '<section class="faq section-pad" id="commercial-faq" aria-labelledby="commercial-faq-title">' +
        '<div class="faq-layout"><div class="faq-intro"><div class="eyebrow">EMPV / FAQ</div><h2 id="commercial-faq-title">' +
        esc(c.faqTitle) +
        "</h2><p>" +
        esc(c.faqIntro) +
        '</p></div><div class="faq-list">' +
        c.faqs
          .map(
            (item, idx) =>
              '<details class="faq-item"><summary><span class="faq-index">' +
              String(idx + 1).padStart(2, "0") +
              '</span><span class="faq-question">' +
              esc(item.question) +
              '</span><span class="faq-toggle" aria-hidden="true">+</span></summary><div class="faq-answer"><p>' +
              esc(item.answer) +
              "</p></div></details>"
          )
          .join("") +
        "</div></div></section>"
      : "";
  const isIt = lang === "it";
  const extraRelated = (c.relatedLinks || []).map(relatedFromItem).join("");
  const commServiceLabel = isIt
    ? { software: "Sviluppo software su misura", "local-ai": "AI locale e on-premise", training: "Formazione AI aziendale" }[slug]
    : { software: "Custom software development", "local-ai": "On-premise AI for businesses", training: "Corporate AI training" }[slug];
  const commWaHero =
    "https://wa.me/393792438705?text=" +
    encodeURIComponent(
      isIt
        ? "Buongiorno, vorrei informazioni su " + commServiceLabel + "."
        : "Hello, I would like information about " + commServiceLabel + "."
    );
  return [
    '<div class="detail-shell services-page" data-prerendered="true"><header class="topbar detail-topbar">',
    '<a class="wordmark" href="', esc(hrefFor({ kind: "home", lang })), '">EMPV</a>',
    '<a class="detail-nav-back" href="', esc(hrefFor({ kind: "servicesPage", lang })), '">', isIt ? "Cosa facciamo" : "What we do", '</a>',
    '<a class="lang-switch" href="', esc(hrefFor({ kind: "commercial", lang: other, slug })), '" hreflang="', other, '">', other.toUpperCase(), '</a></header><main>',
    '<section class="notes-index-hero"><div class="notes-index-hero-inner"><div class="eyebrow">EMPV / ', slug === "software" ? "SOFTWARE" : slug === "training" ? "AI TRAINING" : "LOCAL AI", '</div><h1>', esc(c.title), '</h1><p>', esc(c.intro), '</p>',
    '<div class="commercial-hero-actions">',
    '<a class="commercial-hero-pill is-primary" href="#richiedi-contatto"><span>', isIt ? "Prenota call gratuita 30 min" : "Book a free 30-min call", '</span><span class="commercial-hero-pill-icon" aria-hidden="true">↓</span></a>',
    '<a class="commercial-hero-pill" href="', esc(commWaHero), '" data-contact-placement="commercial_', esc(slug), '_hero"><span>WhatsApp</span><span class="commercial-hero-pill-icon" aria-hidden="true">↗</span></a>',
    '<a class="commercial-hero-pill" href="tel:+393792438705" data-contact-placement="commercial_', esc(slug), '_hero"><span>', isIt ? "Chiama +39 379 243 8705" : "Call +39 379 243 8705", '</span><span class="commercial-hero-pill-icon" aria-hidden="true">☎</span></a>',
    '</div>',
    '<div class="commercial-trust-bar">', isIt ? "Bergamo e Lombardia · Prima call tecnica di 30 min senza impegno · Risposta entro 1 giorno lavorativo" : "Bergamo &amp; Lombardy · Free 30-min technical call · Reply within 1 business day", '</div>',
    '</div></section>',
    '<section class="detail-blocks section-pad">', blocksHtml, '</section>',
    faqHtml,
    '<section class="process-related section-pad"><div class="process-related-list">',
    related({ kind: "processPage", lang }, c.related),
    related({ kind: "aiConsultingPage", lang }, isIt ? "Consulenza AI per aziende" : "AI consulting for businesses"),
    extraRelated,
    '</div></section>',
    '<section class="process-contact section-pad" id="richiedi-contatto"><div class="process-contact-main"><h2>', esc(c.cta), '</h2><div class="process-contact-actions"><a data-contact-placement="commercial_page" href="mailto:hello@empv.it?subject=', esc(encodeURIComponent(isIt ? "EMPV — Richiesta consulenza" : "EMPV — Consultation request")), '">', isIt ? "Scrivici" : "Email us", ' ↗</a><a data-contact-placement="commercial_page" href="https://wa.me/393792438705">WhatsApp ↗</a><a data-contact-placement="commercial_page" href="tel:+393792438705">', isIt ? "Chiamaci" : "Call us", ' ↗</a></div></div></section></main>',
    footerMarkup(lang),
    '</div>'
  ].join("");
}

function staticMarkup(route) {
  if (route.kind === "home") return homeMarkup(route.lang);
  if (route.kind === "businessCard") return businessCardMarkup(route);
  if (route.kind === "detail") return detailMarkup(route);
  if (route.kind === "sectionIndex") return sectionIndexMarkup(route);
  if (route.kind === "notesIndex") return notesIndexMarkup(route.lang, route.page);
  if (route.kind === "processPage") return processPageMarkup(route);
  if (route.kind === "servicesPage") return servicesPageMarkup(route);
  if (route.kind === "commercial") return commercialPageMarkup(route);
  if (route.kind === "aiConsultingPage") return aiConsultingPageMarkup(route);
  if (route.kind === "aiActPage") return aiActPageMarkup(route);
  if (route.kind === "note") return noteMarkup(route);
  return legalMarkup(route);
}

function structuredData(route) {
  const pageCopy = copyFor(route);
  const url = canonical(route);
  const orgId = siteUrl + "/#organization";
  const websiteId = siteUrl + "/#website";
  const enricoId = siteUrl + "/#enrico-peruffo";
  const micheleId = siteUrl + "/#michele-valleri";

  const graph = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: "EMPV",
      url: siteUrl,
      email: "hello@empv.it",
      telephone: "+39 379 243 8705",
      logo: {
        "@type": "ImageObject",
        "@id": siteUrl + "/#logo",
        url: siteUrl + "/empv-logo-192.png",
        contentUrl: siteUrl + "/empv-logo-192.png",
        width: 192,
        height: 192
      },
      image: { "@id": siteUrl + "/#logo" },
      sameAs: ["https://www.linkedin.com/company/emp26/", "https://x.com/EMPV26", "https://github.com/empv26"],
      address: { "@type": "PostalAddress", addressLocality: "Bergamo", addressRegion: "BG", addressCountry: "IT" },
      vatID: "IT04942220163",
      areaServed: [
        { "@type": "City", name: "Bergamo" },
        { "@type": "AdministrativeArea", name: "Lombardia" },
        { "@type": "Country", name: "Italia" }
      ],
      knowsAbout: [
        ...services[route.lang].map(service => service.name),
        route.lang === "it" ? "Formazione AI aziendale" : "Corporate AI training"
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: route.lang === "it" ? "informazioni commerciali" : "sales",
        email: "hello@empv.it",
        telephone: "+39 379 243 8705",
        availableLanguage: ["Italian", "English"]
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: route.lang === "it" ? "Servizi EMPV" : "EMPV services",
        itemListElement: [
          ...services[route.lang].map(service => ({
            "@type": "Offer",
            name: service.name,
            url: siteUrl + servicePath(service.slug, route.lang)
          })),
          {
            "@type": "Offer",
            name: route.lang === "it" ? "Formazione AI aziendale" : "Corporate AI training",
            url: siteUrl + routePath({ kind: "commercial", lang: route.lang, slug: "training" })
          }
        ]
      },
      member: [{ "@id": enricoId }, { "@id": micheleId }]
    },
    {
      "@type": "Person",
      "@id": enricoId,
      name: "Enrico Peruffo",
      url: siteUrl + "/enrico/",
      sameAs: [businessCards.enrico.linkedin],
      jobTitle: copy[route.lang].enricoRole,
      worksFor: { "@id": orgId },
      memberOf: { "@id": orgId }
    },
    {
      "@type": "Person",
      "@id": micheleId,
      name: "Michele Valleri",
      url: siteUrl + "/michele/",
      sameAs: [businessCards.michele.linkedin],
      jobTitle: copy[route.lang].micheleRole,
      worksFor: { "@id": orgId },
      memberOf: { "@id": orgId }
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "EMPV",
      url: siteUrl,
      inLanguage: ["it", "en"],
      publisher: { "@id": orgId }
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: pageCopy.title,
      description: pageCopy.description,
      inLanguage: route.lang,
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId }
    }
  ];

  if (route.kind === "businessCard") {
    const card = businessCards[route.person];
    const personId = route.person === "enrico" ? enricoId : micheleId;
    graph.push({
      "@type": "ProfilePage",
      "@id": url + "#profile",
      url,
      name: pageCopy.title,
      description: pageCopy.description,
      inLanguage: route.lang,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": websiteId }
    });
    graph.push({
      "@type": "ContactPoint",
      "@id": url + "#contact",
      contactType: "business",
      email: card.email,
      telephone: card.phone,
      url: card.url
    });
  }

  if (route.kind === "home") {
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: faqs[route.lang].map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer }
      }))
    });
  }

  if (route.kind === "detail") {
    const detail = getDetail(route.lang, route.slug);
    if (detail) {
      graph.push({
        "@type": "CreativeWork",
        "@id": url + "#work",
        name: detail.title,
        description: pageCopy.description,
        url,
        inLanguage: route.lang,
        creator: { "@id": orgId },
        keywords: detail.tags,
        isPartOf: { "@id": websiteId }
      });
      const parentSection = detail.type === "project" ? "projects" : "lab";
      const parentName = detail.type === "project"
        ? (route.lang === "it" ? "Progetti" : "Projects")
        : "AI Lab";
      graph.push({
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "EMPV",
            item: canonical({ kind: "home", lang: route.lang })
          },
          {
            "@type": "ListItem",
            position: 2,
            name: parentName,
            item: canonical({ kind: "sectionIndex", lang: route.lang, section: parentSection })
          },
          {
            "@type": "ListItem",
            position: 3,
            name: detail.title,
            item: url
          }
        ]
      });
    }
  }

  if (route.kind === "sectionIndex") {
    const items = route.section === "projects" ? selected[route.lang] : labs[route.lang];
    const detailKind = route.section === "projects" ? "project" : "lab";
    graph.push({
      "@type": "CollectionPage",
      "@id": url + "#collection",
      name: pageCopy.title,
      description: pageCopy.description,
      url,
      inLanguage: route.lang,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebPage",
            "@id": canonical({ kind: "detail", lang: route.lang, detailKind, slug: item.slug }) + "#webpage",
            name: item.name,
            url: canonical({ kind: "detail", lang: route.lang, detailKind, slug: item.slug })
          }
        }))
      }
    });
  }

  const serviceAreaServed = [
    { "@type": "City", name: "Bergamo" },
    { "@type": "AdministrativeArea", name: "Lombardia" },
    { "@type": "Country", name: "Italia" }
  ];
  const pushBreadcrumb = (items) => {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: items.map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: entry.name,
        item: entry.item
      }))
    });
  };
  const extractVisibleFaqItems = (htmlStr) => {
    const decode = (s) => s
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();
    return [...htmlStr.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/gi)]
      .map(m => ({ question: decode(m[1]), answer: decode(m[2]) }))
      .filter(item => item.question && item.answer);
  };
  const servicesHubLabel = route.lang === "it" ? "Cosa facciamo" : "What we do";
  const servicesHubUrl = canonical({ kind: "servicesPage", lang: route.lang });
  const homeUrl = canonical({ kind: "home", lang: route.lang });

  if (route.kind === "commercial") {
    const serviceNames = {
      it: { software: "Sviluppo software su misura", "local-ai": "Intelligenza artificiale locale per aziende", training: "Formazione AI aziendale" },
      en: { software: "Custom software development", "local-ai": "On-premise AI for businesses", training: "AI training for businesses" }
    };
    const serviceName = serviceNames[route.lang][route.slug];
    graph.push({ "@type": "Service", "@id": url + "#service", name: serviceName, description: pageCopy.description, serviceType: serviceName, url, provider: { "@id": orgId }, areaServed: serviceAreaServed });
    const commFaqs = commercialCopy[route.lang]?.[route.slug]?.faqs || [];
    if (commFaqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: commFaqs.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      });
    }
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: servicesHubLabel, item: servicesHubUrl },
      { name: serviceName, item: url }
    ]);
  }
  if (route.kind === "processPage") {
    const serviceName = route.lang === "it" ? "Automazione processi aziendali" : "Business process automation";
    graph.push({ "@type": "Service", "@id": url + "#service", name: serviceName, description: pageCopy.description, serviceType: serviceName, url, provider: { "@id": orgId }, areaServed: serviceAreaServed });
    const procFaqs = processPageContent[route.lang]?.faqs || [];
    if (procFaqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: procFaqs.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      });
    }
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: servicesHubLabel, item: servicesHubUrl },
      { name: serviceName, item: url }
    ]);
  }
  if (route.kind === "aiConsultingPage") {
    const c = aiConsultingContent[route.lang];
    graph.push({ "@type": "Service", "@id": url + "#service", name: c.title, description: pageCopy.description, serviceType: "AI consulting", url, provider: { "@id": orgId }, areaServed: serviceAreaServed });
    const visibleFaqs = extractVisibleFaqItems(consultationMarkup("ai", route.lang, basePath, c.faq));
    if (visibleFaqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: visibleFaqs.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      });
    }
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: servicesHubLabel, item: servicesHubUrl },
      { name: c.title, item: url }
    ]);
  }

  if (route.kind === "aiActPage") {
    const c = aiActContent[route.lang];
    graph.push({ "@type": "Service", "@id": url + "#service", name: c.title, description: pageCopy.description, serviceType: "AI Act consulting", url, provider: { "@id": orgId }, areaServed: serviceAreaServed });
    const visibleFaqs = extractVisibleFaqItems(consultationMarkup("act", route.lang, basePath, c.faq));
    if (visibleFaqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: visibleFaqs.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      });
    }
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: servicesHubLabel, item: servicesHubUrl },
      { name: c.title, item: url }
    ]);
  }

  if (route.kind === "servicesPage") {
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: servicesHubLabel, item: url }
    ]);
    graph.push({
      "@type": "CollectionPage",
      "@id": url + "#services",
      name: pageCopy.title,
      description: pageCopy.description,
      url,
      inLanguage: route.lang,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services[route.lang].map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": url + "#" + service.slug,
            name: service.name,
            description: service.description,
            serviceType: service.kind,
            provider: { "@id": orgId }
          }
        }))
      }
    });
  }

  if (route.kind === "notesIndex") {
    pushBreadcrumb([
      { name: "EMPV", item: homeUrl },
      { name: "Research Notes", item: canonical({ kind: "notesIndex", lang: route.lang, page: 1 }) }
    ]);
    graph.push({
      "@type": "CollectionPage",
      "@id": url + "#collection",
      name: pageCopy.title,
      description: pageCopy.description,
      url,
      inLanguage: route.lang,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: notesPageItems(researchNotes, route.page).map((note, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebPage",
            "@id": canonical({ kind: "note", lang: route.lang, noteId: note.id }) + "#webpage",
            name: note.title[route.lang],
            url: canonical({ kind: "note", lang: route.lang, noteId: note.id })
          }
        }))
      }
    });
  }

  if (route.kind === "note") {
    const note = getResearchNoteById(route.noteId);
    if (note) {
      graph.push({
        "@type": "Article",
        "@id": url + "#article",
        headline: note.title[route.lang],
        description: note.dek[route.lang],
        datePublished: note.published,
        dateModified: note.updated || note.published,
        inLanguage: route.lang,
        keywords: note.tags[route.lang],
        image: {
          "@type": "ImageObject",
          url: siteUrl + researchNoteSocialImage(note, route.lang),
          width: 1200,
          height: 630
        },
        mainEntityOfPage: { "@id": url + "#webpage" },
        author: [{ "@id": enricoId }, { "@id": micheleId }],
        publisher: { "@id": orgId }
      });
      pushBreadcrumb([
        { name: "EMPV", item: homeUrl },
        { name: "Research Notes", item: canonical({ kind: "notesIndex", lang: route.lang, page: 1 }) },
        { name: note.title[route.lang], item: url }
      ]);
    }
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

// Default 1200x630 social card for indexable pages without a dedicated image
// (homepage, services, commercial landings, projects, AI Lab, archives).
// Research Notes and business cards keep their own approved images.
const defaultSocialVersion = "20261211";
const defaultSocialImagePath = lang => "/social/empv-default-" + lang + "-" + defaultSocialVersion + ".png";
const defaultSocialHeadline = lang => manifest.home[lang].title.replace(/^EMPV\s+—\s+/, "");

async function writeDefaultSocialCards() {
  const dir = new URL("../dist/social/", import.meta.url);
  await mkdir(dir, { recursive: true });
  for (const lang of ["it", "en"]) {
    const lines = wrapCardTitle(defaultSocialHeadline(lang), 24, 3);
    const servicesLine = services[lang].map(item => item.name).slice(1, 5).join("  ·  ");
    const svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
      '<rect width="1200" height="630" fill="#ecebe5"/>',
      '<rect x="72" y="72" width="56" height="6" fill="#ff5a24"/>',
      '<text x="72" y="150" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="700" letter-spacing="6" fill="#1f1f1c">EMPV</text>',
      lines.map((line, i) => '<text x="72" y="' + (270 + i * 74) + '" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="700" fill="#1f1f1c">' + xml(line) + '</text>').join(""),
      '<path d="M72 500 H1128" stroke="#c9c7bf" stroke-width="2"/>',
      '<text x="72" y="545" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#55534c">' + xml(servicesLine) + '</text>',
      '<text x="72" y="585" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#1f1f1c">Bergamo  ·  empv.it</text>',
      '</svg>'
    ].join("");
    await writeFile(
      new URL("empv-default-" + lang + "-" + defaultSocialVersion + ".png", dir),
      await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
    );
  }
}

function inject(html, route) {
  const pageCopy = copyFor(route);
  const url = canonical(route);
  const it = canonical({ ...route, lang: "it" });
  const en = canonical({ ...route, lang: "en" });
  const robots = route.kind === "legal" ? "noindex,follow" : "index,follow,max-image-preview:large";
  const card = route.kind === "businessCard" ? businessCards[route.person] : null;
  const note = route.kind === "note" ? getResearchNoteById(route.noteId) : null;
  const shareBase = siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
  const shareImage = card
    ? shareBase + "/" + card.photo
    : note
      ? shareBase + researchNoteSocialImage(note, route.lang)
      : shareBase + defaultSocialImagePath(route.lang);
  const shareImageType = shareImage?.toLowerCase().endsWith(".jpg") || shareImage?.toLowerCase().endsWith(".jpeg")
    ? "image/jpeg"
    : "image/png";
  const shareImageAlt = card
    ? card.name
    : note
      ? note.title[route.lang]
      : "EMPV — " + defaultSocialHeadline(route.lang);

  html = html
    .replace(/\s*<meta name="robots"[^>]*>/g, "")
    .replace(/\s*<link rel="canonical"[^>]*>/g, "")
    .replace(/\s*<link rel="alternate"[^>]*>/g, "")
    .replace(/\s*<meta property="og:[^>]*>/g, "")
    .replace(/\s*<meta name="twitter:[^>]*>/g, "")
    .replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, "");

  html = html.replace(/<html lang="[^"]*">/, '<html lang="' + route.lang + '">');
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(pageCopy.title) + '</title>');
  html = html.replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(pageCopy.description) + '" />');

  const headParts = [
    '    <meta name="robots" content="' + robots + '" />',
    '    <link rel="canonical" href="' + url + '" />'
  ];
  if (route.kind !== "businessCard") {
    headParts.push(
      '    <link rel="alternate" hreflang="it" href="' + it + '" />',
      '    <link rel="alternate" hreflang="en" href="' + en + '" />',
      '    <link rel="alternate" hreflang="x-default" href="' + it + '" />'
    );
  }
  headParts.push(
    '    <link rel="describedby" href="' + siteUrl + '/llms.txt" type="text/markdown" />',
    '    <link rel="alternate" type="application/rss+xml" title="EMPV Research Notes (' + route.lang.toUpperCase() + ')" href="' + siteUrl + '/' + route.lang + '/feed.xml" />',
    '    <meta property="og:title" content="' + esc(pageCopy.title) + '" />',
    '    <meta property="og:description" content="' + esc(pageCopy.description) + '" />',
    '    <meta property="og:type" content="' + (route.kind === "businessCard" ? "profile" : route.kind === "detail" || route.kind === "note" ? "article" : "website") + '" />',
    '    <meta property="og:url" content="' + url + '" />',
    '    <meta property="og:site_name" content="EMPV" />',
    '    <meta property="og:locale" content="' + (route.lang === "it" ? "it_IT" : "en_GB") + '" />'
  );
  if (shareImage) {
    headParts.push(
      '    <meta property="og:image" content="' + shareImage + '" />',
      '    <meta property="og:image:url" content="' + shareImage + '" />',
      '    <meta property="og:image:secure_url" content="' + shareImage + '" />',
      '    <meta property="og:image:type" content="' + shareImageType + '" />',
      '    <meta property="og:image:width" content="1200" />',
      '    <meta property="og:image:height" content="630" />',
      '    <meta property="og:image:alt" content="' + esc(shareImageAlt) + '" />'
    );
  }
  headParts.push(
    '    <meta name="twitter:card" content="' + (shareImage ? "summary_large_image" : "summary") + '" />',
    '    <meta name="twitter:site" content="@EMPV26" />',
    '    <meta name="twitter:title" content="' + esc(pageCopy.title) + '" />',
    '    <meta name="twitter:description" content="' + esc(pageCopy.description) + '" />'
  );
  if (shareImage) {
    headParts.push(
      '    <meta name="twitter:image" content="' + shareImage + '" />',
      '    <meta name="twitter:image:alt" content="' + esc(shareImageAlt) + '" />'
    );
  }
  headParts.push(
    '    <script type="application/ld+json">' + jsonForHtml(structuredData(route)) + '</script>',
    '  </head>'
  );
  const head = headParts.join("\n");

  html = html.replace("</head>", head);
  html = html.replace('<div id="root"></div>', '<div id="root">' + staticMarkup(route) + '</div>');
  return adaptAssets(html, routePath(route));
}

const routes = [
  { kind: "home", lang: "it" },
  { kind: "home", lang: "en" },
  { kind: "businessCard", lang: "it", person: "enrico" },
  { kind: "businessCard", lang: "it", person: "michele" }
];
for (const lang of ["it", "en"]) {
  routes.push({ kind: "sectionIndex", lang, section: "projects" });
  routes.push({ kind: "sectionIndex", lang, section: "lab" });
  for (let page = 1; page <= notesPageCount(researchNotes.length); page++) routes.push({ kind: "notesIndex", lang, page });
  routes.push({ kind: "processPage", lang });
  routes.push({ kind: "servicesPage", lang });
  routes.push({ kind: "aiActPage", lang });
  routes.push({ kind: "aiConsultingPage", lang });
  for (const slug of ["software","local-ai","training"]) routes.push({kind:"commercial",lang,slug});
}
for (const note of researchNotes) {
  for (const lang of ["it", "en"]) routes.push({ kind: "note", lang, noteId: note.id });
}
for (const [slug, item] of Object.entries(manifest.details)) {
  for (const lang of ["it", "en"]) routes.push({ kind: "detail", lang, detailKind: item.type, slug });
}
for (const slug of ["privacy", "cookies", "legal"]) {
  for (const lang of ["it", "en"]) routes.push({ kind: "legal", lang, slug });
}

await writeDefaultSocialCards();

for (const route of routes) {
  const path = routePath(route);
  const dir = join(fileURLToPath(new URL("../dist/", import.meta.url)), path.replace(/^\//, ""));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), inject(template, route), "utf8");
}

// GitHub Pages has no repository-configurable HTTP 301 redirect. Keep the
// existing SPA fallback for 404 responses, but replace the root homepage copy
// with an instant redirect to the canonical /it/ (or /en/ for ?lang=en).
// Google treats a 0-second meta refresh as permanent; a server-side 301
// remains preferable if the hosting configuration supports it in the future.
const fallback404Html = inject(template, { kind: "home", lang: "it" })
  .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex,follow" />')
  .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "");
await writeFile(new URL("../dist/404.html", import.meta.url), fallback404Html, "utf8");

const rootVerificationTag = template.match(/<meta name="google-site-verification"[^>]*>/)?.[0];
if (!rootVerificationTag) throw new Error("Root redirect would drop Google site verification.");

const legacyRootTargets = {};
for (const lang of ["it", "en"]) {
  legacyRootTargets[lang + ":home:1"] = withBase(routePath({ kind: "home", lang }));
  legacyRootTargets[lang + ":notes:1"] = withBase(routePath({ kind: "notesIndex", lang }));
  for (const [slug, item] of Object.entries(manifest.details)) {
    legacyRootTargets[lang + ":" + (item.type === "project" ? "project" : "lab") + ":" + slug] =
      withBase(routePath({ kind: "detail", lang, detailKind: item.type, slug }));
  }
  for (const note of researchNotes) {
    legacyRootTargets[lang + ":note:" + note.id] =
      withBase(routePath({ kind: "note", lang, noteId: note.id }));
  }
  for (const slug of ["privacy", "cookies", "legal"]) {
    legacyRootTargets[lang + ":legal:" + slug] =
      withBase(routePath({ kind: "legal", lang, slug }));
  }
}

const rootDestination = withBase("/it/");
const rootRedirectHtml = [
  '<!doctype html><html lang="it"><head>',
  '<meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  rootVerificationTag,
  '<link rel="canonical" href="' + esc(canonical({ kind: "home", lang: "it" })) + '">',
  '<title>EMPV — Vai alla homepage italiana</title>',
  '<script>',
  '(() => {',
  'const targets = ' + JSON.stringify(legacyRootTargets).replaceAll("<", "\\u003c") + ';',
  'const params = new URLSearchParams(location.search);',
  'const lang = params.get("lang") === "en" ? "en" : "it";',
  'let target = targets[lang + ":home:1"];',
  'for (const key of ["project", "lab", "note", "notes", "legal"]) {',
  '  const value = params.get(key);',
  '  if (value && targets[lang + ":" + key + ":" + value]) {',
  '    target = targets[lang + ":" + key + ":" + value];',
  '    break;',
  '  }',
  '}',
  'params.delete("lang");',
  'for (const key of ["project", "lab", "note", "notes", "legal"]) params.delete(key);',
  'const query = params.toString();',
  'location.replace(target + (query ? "?" + query : "") + location.hash);',
  '})();',
  '</script>',
  '<meta http-equiv="refresh" content="0; url=' + esc(rootDestination) + '">',
  '</head><body>',
  '<main><p>EMPV: reindirizzamento alla <a href="' + esc(rootDestination) +
    '">homepage italiana</a>.</p></main>',
  '</body></html>'
].join("\n");
await writeFile(new URL("../dist/index.html", import.meta.url), rootRedirectHtml, "utf8");

// Static canonical redirects for observed 404 URLs receiving real traffic
// (e.g. /it/michele -> /michele/, /acaademy -> /it/formazione-ai-aziendale/).
const aliasRedirects = [
  { from: "it/michele", to: { kind: "businessCard", lang: "it", person: "michele" }, title: "Michele Valleri — EMPV" },
  { from: "en/michele", to: { kind: "businessCard", lang: "it", person: "michele" }, title: "Michele Valleri — EMPV" },
  { from: "it/enrico", to: { kind: "businessCard", lang: "it", person: "enrico" }, title: "Enrico Peruffo — EMPV" },
  { from: "en/enrico", to: { kind: "businessCard", lang: "it", person: "enrico" }, title: "Enrico Peruffo — EMPV" },
  { from: "acaademy", to: { kind: "commercial", lang: "it", slug: "training" }, title: "Formazione AI Aziendale — EMPV" },
  { from: "en/local-ai-for-businesses", to: { kind: "commercial", lang: "en", slug: "local-ai" }, title: "On-Premise AI & Local LLMs — EMPV" },
  { from: "en/corporate-ai-training", to: { kind: "commercial", lang: "en", slug: "training" }, title: "Corporate AI Training — EMPV" },
];
for (const entry of aliasRedirects) {
  const destPath = withBase(routePath(entry.to));
  const destCanonical = canonical(entry.to);
  const redirectDir = join(fileURLToPath(new URL("../dist/", import.meta.url)), entry.from);
  await mkdir(redirectDir, { recursive: true });
  const redirectHtml = [
    '<!doctype html><html lang="it"><head>',
    '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '<meta name="robots" content="noindex,follow">',
    '<link rel="canonical" href="' + esc(destCanonical) + '">',
    '<title>' + esc(entry.title) + '</title>',
    '<script>location.replace(' + JSON.stringify(destPath) + ' + location.search + location.hash);</script>',
    '<meta http-equiv="refresh" content="0; url=' + esc(destPath) + '">',
    '</head><body><main><p>Reindirizzamento a <a href="' + esc(destPath) + '">' + esc(entry.title) + '</a>.</p></main></body></html>'
  ].join("\n");
  await writeFile(join(redirectDir, "index.html"), redirectHtml, "utf8");
}

const indexable = routes.filter(route => route.kind !== "legal");

const latestResearchNoteDate = researchNotes
  .map(note => note.updated || note.published)
  .filter(Boolean)
  .sort()
  .at(-1);

const repoRootDir = fileURLToPath(new URL("..", import.meta.url));
const gitLastmodCache = new Map();
function gitLastmod(files) {
  const key = files.join("|");
  if (gitLastmodCache.has(key)) return gitLastmodCache.get(key);
  let date = null;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], {
      cwd: repoRootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) date = out;
  } catch {
    date = null;
  }
  gitLastmodCache.set(key, date);
  return date;
}

function maxIsoDate(...dates) {
  return dates.filter(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().at(-1) || null;
}

const manifestSectionLastmod = new Map();
(() => {
  const extractSections = (obj) => ({
    home: JSON.stringify(obj?.home ?? null),
    servicesPage: JSON.stringify(obj?.servicesPage ?? null),
    processPage: JSON.stringify(obj?.processPage ?? null),
    aiConsultingPage: JSON.stringify(obj?.aiConsultingPage ?? null),
    aiActPage: JSON.stringify(obj?.aiActPage ?? null),
    "commercial:software": JSON.stringify(obj?.commercial?.software ?? null),
    "commercial:local-ai": JSON.stringify(obj?.commercial?.["local-ai"] ?? null),
    "commercial:training": JSON.stringify(obj?.commercial?.training ?? null),
    "sectionIndex:projects": JSON.stringify(obj?.sections?.projects ?? null),
    "sectionIndex:lab": JSON.stringify(obj?.sections?.lab ?? null),
  });
  try {
    const logOut = execFileSync("git", ["log", "-n", "40", "--format=%H|%cs", "--", "src/seo-manifest.json"], {
      cwd: repoRootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    const commits = logOut
      .split(/\r?\n/)
      .map(line => line.split("|"))
      .filter(([sha, date]) => sha && /^\d{4}-\d{2}-\d{2}$/.test(date));
    if (!commits.length) return;
    const current = extractSections(manifest);
    const pending = new Set(Object.keys(current));
    let lastCheckedDate = commits[0][1];
    for (const [sha, date] of commits) {
      if (!pending.size) break;
      let parsed = null;
      try {
        const raw = execFileSync("git", ["show", `${sha}:src/seo-manifest.json`], {
          cwd: repoRootDir,
          encoding: "utf8",
          stdio: ["ignore", "pipe", "ignore"]
        });
        parsed = JSON.parse(raw);
      } catch {
        continue;
      }
      const snap = extractSections(parsed);
      for (const key of [...pending]) {
        if (snap[key] !== current[key]) {
          manifestSectionLastmod.set(key, lastCheckedDate);
          pending.delete(key);
        }
      }
      lastCheckedDate = date;
    }
    for (const key of pending) {
      manifestSectionLastmod.set(key, lastCheckedDate);
    }
  } catch {
    // Graceful fallback if git history is unavailable.
  }
})();

function contentLastmod(route) {
  if (route.kind === "note") {
    const note = getResearchNoteById(route.noteId);
    return note?.updated || note?.published || latestResearchNoteDate;
  }
  if (route.kind === "notesIndex") return latestResearchNoteDate || gitLastmod(["src/researchNotesContent.ts"]);
  if (route.kind === "home") return maxIsoDate(gitLastmod(["src/homeContent.ts", "src/servicesContent.ts"]), manifestSectionLastmod.get("home"));
  if (route.kind === "servicesPage") return maxIsoDate(gitLastmod(["src/servicesContent.ts"]), manifestSectionLastmod.get("servicesPage"));
  if (route.kind === "processPage") return maxIsoDate(gitLastmod(["src/processPageContent.ts", "src/processPage.tsx"]), manifestSectionLastmod.get("processPage"));
  if (route.kind === "aiConsultingPage") return maxIsoDate(gitLastmod(["src/aiConsultingContent.ts", "src/consultationMarkup.ts"]), manifestSectionLastmod.get("aiConsultingPage"));
  if (route.kind === "aiActPage") return maxIsoDate(gitLastmod(["src/aiActContent.ts", "src/consultationMarkup.ts"]), manifestSectionLastmod.get("aiActPage"));
  if (route.kind === "commercial") return maxIsoDate(gitLastmod(["src/commercialContent.ts", "src/CommercialPage.tsx"]), manifestSectionLastmod.get("commercial:" + route.slug));
  if (route.kind === "businessCard") return gitLastmod(["src/businessCardData.ts"]);
  if (route.kind === "sectionIndex") return maxIsoDate(gitLastmod(["src/homeContent.ts", "src/detailContent.ts"]), manifestSectionLastmod.get("sectionIndex:" + route.section));
  return gitLastmod(["src/detailContent.ts", "src/homeContent.ts"]);
}

// Use the same source dates for the catalog and sitemap. An export without Git
// history leaves unknown document dates null instead of dating them as news.
await writeAgentExport({
  siteUrl,
  output: new URL("../dist/", import.meta.url),
  pages: indexable.map(route => {
    const meta = copyFor(route);
    return {
      path: routePath(route), url: canonical(route), lang: route.lang,
      type: route.kind === "detail" ? route.detailKind : route.kind,
      title: meta.title, description: meta.description,
      updated: contentLastmod(route),
      markup: staticMarkup(route)
    };
  })
});

const sitemapFallback = latestResearchNoteDate || new Date().toISOString().slice(0, 10);
const presentationLastmod = gitLastmod(["public/presentazione/index.html"]) || sitemapFallback;

const urls = indexable.map(route => {
  const loc = canonical(route);
  const lastmod = contentLastmod(route) || sitemapFallback;
  const lastmodLine = lastmod ? '    <lastmod>' + xml(lastmod) + '</lastmod>\n' : '';
  if (route.kind === "businessCard") {
    return '  <url>\n    <loc>' + loc + '</loc>\n' + lastmodLine + '  </url>';
  }
  const it = canonical({ ...route, lang: "it" });
  const en = canonical({ ...route, lang: "en" });
  return '  <url>\n    <loc>' + loc + '</loc>\n' +
    lastmodLine +
    '    <xhtml:link rel="alternate" hreflang="it" href="' + it + '" />\n' +
    '    <xhtml:link rel="alternate" hreflang="en" href="' + en + '" />\n' +
    '    <xhtml:link rel="alternate" hreflang="x-default" href="' + it + '" />\n  </url>';
}).join("\n");

await writeFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls + '\n  <url>\n    <loc>' + siteUrl + '/presentazione/</loc>\n    <lastmod>' + xml(presentationLastmod) + '</lastmod>\n  </url>\n</urlset>\n',
  "utf8"
);

await writeFile(
  new URL("../dist/robots.txt", import.meta.url),
  [
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: Claude-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    "Sitemap: " + siteUrl + "/sitemap.xml",
    ""
  ].join("\n"),
  "utf8"
);

function buildLlmsDocument({ includeAllNotes }) {
  const lines = [
    "# EMPV",
    "",
    "> EMPV is the bilingual software, automation and applied AI studio of Enrico Peruffo and Michele Valleri in Bergamo, Italy (P.IVA IT04942220163). EMPV maps real business workflows and builds custom software, ERP/CRM integrations, applied AI, private on-premise AI and EU AI Act readiness support.",
    "",
    "EMPV operates from Bergamo across Lombardy and Italy (remote and on-site). The public site separates commercial services, delivered projects, AI Lab prototypes and evidence-led Research Notes.",
    "",
    "## Primary",
    "",
    "- [EMPV — Italiano](" + siteUrl + "/it/): Progetti, team, servizi EMPV e FAQ in italiano.",
    "- [EMPV — English](" + siteUrl + "/en/): Projects, team, EMPV services and FAQ in English.",
    "- [Progetti — Italiano](" + siteUrl + "/it/progetti/): Indice dei progetti EMPV.",
    "- [Projects — English](" + siteUrl + "/en/projects/): EMPV project index.",
    "- [AI Lab — Italiano](" + siteUrl + "/it/lab/): Indice delle linee di ricerca e dei prototipi AI.",
    "- [AI Lab — English](" + siteUrl + "/en/lab/): AI research and prototype index.",
    "- [Research Notes — Italiano](" + siteUrl + "/it/research-notes/): Archivio completo delle note tecniche in italiano.",
    "- [Research Notes — English](" + siteUrl + "/en/research-notes/): Full archive of technical notes in English.",
    "",
    "## Services and processes",
    ""
  ];

  for (const lang of ["it", "en"]) {
    lines.push("- [" + manifest.servicesPage[lang].title + "](" + siteUrl + routePath({ kind: "servicesPage", lang }) + "): " + manifest.servicesPage[lang].description);
    for (const service of services[lang]) {
      lines.push("- [" + service.name + " — " + lang.toUpperCase() + "](" + siteUrl + servicePath(service.slug, lang) + "): " + service.description);
    }
    lines.push("- [" + manifest.commercial.training[lang].title + "](" + siteUrl + routePath({ kind: "commercial", lang, slug: "training" }) + "): " + manifest.commercial.training[lang].description);
  }

  lines.push("", "## Projects", "");
  for (const project of selected.it) {
    lines.push("- [" + project.name + "](" + siteUrl + "/it/progetti/" + project.slug + "/): " + project.description);
  }
  for (const project of selected.en) {
    lines.push("- [" + project.name + "](" + siteUrl + "/en/projects/" + project.slug + "/): " + project.description);
  }

  lines.push("", "## AI Lab", "");
  for (const lab of labs.it) {
    lines.push("- [" + lab.name + " — IT](" + siteUrl + "/it/lab/" + lab.slug + "/): " + lab.description);
  }
  for (const lab of labs.en) {
    lines.push("- [" + lab.name + " — EN](" + siteUrl + "/en/lab/" + lab.slug + "/): " + lab.description);
  }

  const notesForDoc = includeAllNotes ? researchNotes : researchNotes.slice(0, 10);
  lines.push("", includeAllNotes ? "## Research Notes (Full Archive)" : "## Latest Research Notes", "");
  for (const note of notesForDoc) {
    lines.push("- [" + note.title.it + " — IT](" + siteUrl + routePath({ kind: "note", lang: "it", noteId: note.id }) + "): " + note.dek.it);
    lines.push("- [" + note.title.en + " — EN](" + siteUrl + routePath({ kind: "note", lang: "en", noteId: note.id }) + "): " + note.dek.en);
  }

  lines.push(
    "",
    "## People",
    "",
    "- [Enrico Peruffo — AI Systems & Architecture](" + siteUrl + "/enrico/): digital business card and contact details.",
    "- [Michele Valleri — AI Product & Process Design](" + siteUrl + "/michele/): digital business card and contact details.",
    "",
    "## Contact",
    "",
    "- [LinkedIn](https://www.linkedin.com/company/emp26/): EMPV company profile.",
    "- [X](https://x.com/EMPV26): EMPV profile on X.",
    "- [GitHub](https://github.com/empv26): Official EMPV GitHub organization.",
    "- Email: hello@empv.it",
    "- WhatsApp: +39 379 243 8705",
    "",
    "## Discovery",
    "",
    "- [Full LLM index (llms-full.txt)](" + siteUrl + "/llms-full.txt): Complete bilingual index including all Research Notes.",
    "- [Agent content index](" + siteUrl + "/agent/index.json): Public page catalog with Markdown and JSON representations.",
    "- [Public MCP server (read-only)](https://mcp.empv.it/mcp): Remote Streamable HTTP MCP endpoint serving only the public EMPV catalog and authorized documents via six read-only tools (`get_company`, `get_services`, `search_projects`, `search_research`, `search_public_content`, `get_document`). Requires manual client configuration; AI assistants do not automatically discover or use it.",
    "- [RSS Feed — Italiano](" + siteUrl + "/it/feed.xml): Feed RSS delle Research Notes in italiano.",
    "- [RSS Feed — English](" + siteUrl + "/en/feed.xml): RSS feed of Research Notes in English.",
    "- [Sitemap](" + siteUrl + "/sitemap.xml): Indexable localized pages.",
    "- [Robots](" + siteUrl + "/robots.txt): Crawler access rules.",
    ""
  );
  return lines.join("\n");
}

function buildRssFeed(lang) {
  const isIt = lang === "it";
  const feedUrl = siteUrl + "/" + lang + "/feed.xml";
  const channelLink = siteUrl + routePath({ kind: "notesIndex", lang });
  const channelTitle = isIt ? "EMPV — Research Notes (IT)" : "EMPV — Research Notes (EN)";
  const channelDesc = copyFor({ kind: "notesIndex", lang, page: 1 }).description;
  const lastBuild = new Date((latestResearchNoteDate || new Date().toISOString().slice(0, 10)) + "T09:00:00Z").toUTCString();
  const items = researchNotes.map(note => {
    const link = siteUrl + routePath({ kind: "note", lang, noteId: note.id });
    const pubDate = new Date((note.updated || note.published) + "T09:00:00Z").toUTCString();
    return [
      "    <item>",
      "      <title>" + xml(note.title[lang]) + "</title>",
      "      <link>" + xml(link) + "</link>",
      "      <guid isPermaLink=\"true\">" + xml(link) + "</guid>",
      "      <pubDate>" + xml(pubDate) + "</pubDate>",
      "      <category>" + xml(note.category[lang]) + "</category>",
      "      <description>" + xml(note.dek[lang]) + "</description>",
      "    </item>"
    ].join("\n");
  }).join("\n");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>" + xml(channelTitle) + "</title>",
    "    <link>" + xml(channelLink) + "</link>",
    '    <atom:link href="' + xml(feedUrl) + '" rel="self" type="application/rss+xml" />',
    "    <description>" + xml(channelDesc) + "</description>",
    "    <language>" + (isIt ? "it-IT" : "en-GB") + "</language>",
    "    <lastBuildDate>" + xml(lastBuild) + "</lastBuildDate>",
    items,
    "  </channel>",
    "</rss>",
    ""
  ].join("\n");
}

await writeFile(
  new URL("../dist/favicon-96x96.png", import.meta.url),
  Buffer.from(faviconPngBase64, "base64")
);

// Reuse the approved EMPV favicon artwork; export a larger, crawlable logo only
// for Organization structured data. The site's visible favicon remains unchanged.
await writeFile(
  new URL("../dist/empv-logo-192.png", import.meta.url),
  await sharp(Buffer.from(faviconPngBase64, "base64"))
    .resize(192, 192, { kernel: "lanczos3" })
    .png()
    .toBuffer()
);

await writeFile(
  new URL("../dist/llms.txt", import.meta.url),
  buildLlmsDocument({ includeAllNotes: false }),
  "utf8"
);

await writeFile(
  new URL("../dist/llms-full.txt", import.meta.url),
  buildLlmsDocument({ includeAllNotes: true }),
  "utf8"
);

for (const lang of ["it", "en"]) {
  const feedDir = join(fileURLToPath(new URL("../dist/", import.meta.url)), lang);
  await mkdir(feedDir, { recursive: true });
  await writeFile(join(feedDir, "feed.xml"), buildRssFeed(lang), "utf8");
}

await writeAgentMode({ basePath, siteUrl, output: new URL("../dist/", import.meta.url) });

console.log("SEO/GEO build: generated " + routes.length + " localized routes with static HTML, JSON-LD, llms.txt, llms-full.txt and RSS feeds");
