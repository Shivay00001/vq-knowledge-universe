// Pure URL and navigation helpers. No React, no browser globals.
// Deep links use query strings and hash anchors so they work on a static export.
import type { Category } from "@/data/categories";

export type NoteTarget = {
  id: string;
  name: string;
  path: string;
  note?: { text: string; lang: "hi" };
};

export type CategoryNodeHit = { subjectId: string; node: NoteTarget };

const LIMIT = 200;

function params(search: string): URLSearchParams {
  const s = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(s.split("#")[0]);
}

/** Link to a domain page with one branch or sub-field note open. */
export function noteHref(categoryId: string, nodeId: string): string {
  return `/u/${encodeURIComponent(categoryId)}?note=${encodeURIComponent(nodeId)}`;
}

/** Domain page, optionally with a note open. */
export function domainHref(categoryId: string, noteId?: string | null): string {
  return noteId ? noteHref(categoryId, noteId) : `/u/${encodeURIComponent(categoryId)}`;
}

/** Volume page, anchored at its overview block. */
export function volumeOverviewHref(volumeId: string): string {
  return `/v/${encodeURIComponent(volumeId)}#overview`;
}

/** Volume page, anchored at one chapter row. */
export function chapterHref(volumeId: string, chapter: number): string {
  return `/v/${encodeURIComponent(volumeId)}#ch-${chapter}`;
}

/** Search page URL for a query. Blank query goes to the plain search page. */
export function searchHref(query: string): string {
  const q = query.trim();
  return q ? `/search?q=${encodeURIComponent(q)}` : "/search";
}

/** Read the note id from a query string. Empty or missing becomes null. */
export function parseNoteParam(search: string): string | null {
  const raw = params(search).get("note");
  const id = raw?.trim();
  return id ? id.slice(0, LIMIT) : null;
}

/** Read the search query from a query string. Always returns a trimmed string. */
export function parseSearchParam(search: string): string {
  return (params(search).get("q") ?? "").trim().slice(0, 120);
}

/** Does this query string hold a note link? */
export function hasNoteParam(search: string): boolean {
  return parseNoteParam(search) !== null;
}

/** Find a branch or sub-field inside one domain by node id. */
export function findCategoryNode(category: Category, nodeId: string): CategoryNodeHit | null {
  for (const subject of category.subjects) {
    for (const branch of subject.branches) {
      if (branch.id === nodeId) {
        return {
          subjectId: subject.id,
          node: {
            id: branch.id,
            name: branch.name,
            path: `${category.name} · ${subject.name}`,
            note: branch.note,
          },
        };
      }
      for (const micro of branch.micro) {
        if (micro.id === nodeId) {
          return {
            subjectId: subject.id,
            node: { id: micro.id, name: micro.name, path: micro.path, note: micro.note },
          };
        }
      }
    }
  }
  return null;
}
