import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";

const VIRTUAL_ID = "virtual:research-notes-index";
const RESOLVED_VIRTUAL_ID = "\0" + VIRTUAL_ID;

async function extractResearchNotesIndex(sourcePath) {
  const source = readFileSync(sourcePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const mod = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
  const entries = (mod.researchNotes || []).map((n) => ({
    id: n.id,
    slugs: { it: n.slugs.it, en: n.slugs.en },
  }));
  if (entries.length === 0) {
    throw new Error("researchNotesIndexPlugin: failed to extract entries from " + sourcePath);
  }
  return entries;
}

export function researchNotesIndexPlugin() {
  let notesSourcePath = resolve(process.cwd(), "src/researchNotesContent.ts");

  return {
    name: "empv-research-notes-index",
    configResolved(config) {
      notesSourcePath = resolve(config.root, "src/researchNotesContent.ts");
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },
    async load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;
      if (typeof this.addWatchFile === "function") {
        this.addWatchFile(notesSourcePath);
      }
      const entries = await extractResearchNotesIndex(notesSourcePath);
      return [
        `export const researchNoteIndex = ${JSON.stringify(entries)};`,
        `export const researchNoteCount = ${entries.length};`,
        `const byId = new Map(researchNoteIndex.map((n) => [n.id, n]));`,
        `const byItSlug = new Map(researchNoteIndex.map((n) => [n.slugs.it, n.id]));`,
        `const byEnSlug = new Map(researchNoteIndex.map((n) => [n.slugs.en, n.id]));`,
        `export function hasResearchNoteId(id) { return byId.has(id); }`,
        `export function getResearchNoteSlugById(id, lang) { return byId.get(id)?.slugs?.[lang]; }`,
        `export function getResearchNoteIdBySlug(lang, slug) { return (lang === "en" ? byEnSlug : byItSlug).get(slug); }`,
      ].join("\n");
    },
  };
}
