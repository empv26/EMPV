declare module "virtual:research-notes-index" {
  export type ResearchNoteIndexEntry = {
    id: string;
    slugs: { it: string; en: string };
  };
  export const researchNoteIndex: ResearchNoteIndexEntry[];
  export const researchNoteCount: number;
  export function hasResearchNoteId(id: string): boolean;
  export function getResearchNoteSlugById(id: string, lang: "it" | "en"): string | undefined;
  export function getResearchNoteIdBySlug(lang: "it" | "en", slug: string): string | undefined;
}
