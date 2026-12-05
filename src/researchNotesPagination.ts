export const NOTES_PAGE_SIZE = 10;
export const notesPageCount = (total: number) => Math.max(1, Math.ceil(total / NOTES_PAGE_SIZE));
export const notesPageItems = <T>(items: readonly T[], page = 1): T[] =>
  items.slice((page - 1) * NOTES_PAGE_SIZE, page * NOTES_PAGE_SIZE);
