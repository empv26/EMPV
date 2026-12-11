import { readFile } from "node:fs/promises";
import sharp from "sharp";

// Scoped to NOTE / 038. Original brand geometry is retained; no network calls at build time.
const marks = [
  { id: "dots", label: "OpenAI Dots", x: 902, y: 138, size: 60 },
  { id: "muse", label: "Meta Muse", x: 700, y: 210, size: 54 },
  { id: "grok", label: "Grok Bot", x: 1090, y: 210, size: 54 },
  { id: "duet", label: "Claude Duet", x: 682, y: 344, size: 54 },
  { id: "gemini", label: "Gemini", x: 1092, y: 344, size: 54 },
  { id: "openclaw", label: "OpenClaw", x: 758, y: 470, size: 60 },
  { id: "hermes", label: "Hermes Agent", x: 1040, y: 470, size: 60 }
];

const titles = {
  it: ["Dots, Muse, Grok Bot e", "Claude Duet: la corsa", "agli agenti AI", "sempre attivi"],
  en: ["Dots, Muse, Grok Bot", "and Claude Duet:", "the race for always-on", "AI agents"]
};
const subtitles = {
  it: ["Assistenti personali, agenti aziendali", "e alternative open source."],
  en: ["Personal assistants, enterprise agents", "and open-source alternatives."]
};

export async function renderResearchNote038Card(lang) {
  if (!Object.hasOwn(titles, lang)) throw new Error("Unsupported Research Note 038 locale");
  const cx = 900, cy = 330;
  const title = titles[lang].map((line, i) => '<text x="48" y="' + (239 + i * 58) + '" font-family="Georgia, Liberation Serif, serif" font-size="48" font-weight="700" letter-spacing="-1.1" fill="#171715">' + line + '</text>').join("");
  const subtitle = subtitles[lang].map((line,i) => '<text x="50" y="' + (475 + i*23) + '" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="#6a6158">' + line + '</text>').join("");
  const links = marks.map(m => {
    const dx=m.x-cx,dy=m.y-cy, len=Math.hypot(dx,dy);
    const x1=cx+dx*74/len,y1=cy+dy*74/len;
    const x2=m.x-dx*48/len,y2=m.y-dy*48/len;
    return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#b09a87" stroke-width="1.25" fill="none"/><circle cx="'+x2+'" cy="'+y2+'" r="3.1" fill="#f47b32"/>';
  }).join("");
  const labels = marks.map(m => '<text x="'+m.x+'" y="'+(m.y+m.size/2+21)+'" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="600" fill="#242424">'+m.label+'</text>').join("");
  const hub = lang === "it" ? ["AGENTI AI", "SEMPRE ATTIVI"] : ["ALWAYS-ON", "AI AGENTS"];
  const date = lang === "it" ? "11 dicembre 2026" : "December 11, 2026";
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#f8f2e9"/><stop offset="1" stop-color="#f0ebe3"/></linearGradient><radialGradient id="halo"><stop stop-color="#ff9b50" stop-opacity=".21"/><stop offset="1" stop-color="#ff9b50" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#paper)"/><circle cx="900" cy="330" r="247" fill="url(#halo)"/>
  <line x1="48" y1="97" x2="1152" y2="97" stroke="#b9afa3" stroke-width="1"/>
  <text x="48" y="65" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="800" fill="#171715">EMPV</text>
  <text x="151" y="65" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#f47b32">/</text>
  <text x="174" y="65" font-family="Arial, Helvetica, sans-serif" font-size="19" letter-spacing="2" fill="#242424">RESEARCH NOTES</text>
  <text x="1152" y="65" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="1.5" fill="#242424">NOTE / 038</text>
  <rect x="48" y="146" width="206" height="31" rx="1" fill="#f8c293"/><text x="60" y="167" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="2.1" fill="#242424">SYSTEMS NOTE</text>
  ${title}${subtitle}
  <circle cx="900" cy="330" r="229" stroke="#e49a65" stroke-width="1.1" stroke-dasharray="2 7" fill="none"/>
  ${links}
  <circle cx="900" cy="330" r="73" fill="#f9eddf" stroke="#fff9f1" stroke-width="2"/>
  <g transform="translate(900 307)" stroke="#252525" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M0 -21 L23 -9 L0 3 L-23 -9 Z"/><path d="M-23 0 L0 12 L23 0 M-23 9 L0 21 L23 9"/></g>
  <text x="900" y="350" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#242424">${hub[0]}</text>
  <text x="900" y="367" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#242424">${hub[1]}</text>
  ${labels}
  <line x1="48" y1="558" x2="1152" y2="558" stroke="#b9afa3"/>
  <text x="48" y="591" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" fill="#171715">empv.it</text>
  <text x="1152" y="591" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#6a6158">${date}</text>
  </svg>`;
  const logos = await Promise.all(marks.map(async m => {
    const original = await readFile(new URL("./research-note-038-assets/" + m.id + ".svg", import.meta.url), "utf8");
    // Make vector dimensions explicit and remove animation for static raster output.
    const normalized = original.replace(/<animate(?:Transform|Motion)?\b[^>]*\/>/g, "").replace(/<svg\b([^>]*)>/, (_match, attrs) => "<svg" + attrs.replace(/\s(?:width|height)="[^"]*"/g,"").replace(/currentColor/g,"#171715") + ' width="' + (m.size*3) + '" height="' + (m.size*3) + '">');
    const input = await sharp(Buffer.from(normalized)).resize(m.size,m.size,{fit:"contain",background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
    return { input, left:Math.round(m.x-m.size/2), top:Math.round(m.y-m.size/2) };
  }));
  const result = await sharp(Buffer.from(bg)).composite(logos).png({compressionLevel:9}).toBuffer();
  const meta = await sharp(result).metadata();
  if (meta.width!==1200 || meta.height!==630) throw new Error("Unexpected Research Note 038 cover dimensions");
  return result;
}
