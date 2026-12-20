import { categories, futureDomainList, countMicro } from "@/data/categories";
import { volumes, groupName } from "@/data/volumes";
import { chapterHref, noteHref } from "./flow";

export type HitKind = "domain" | "branch" | "micro" | "volume" | "chapter";
export type MatchField = "name" | "path" | "note";

export type Hit = {
  id: string;
  kind: HitKind;
  label: string;
  path: string;
  href: string;
  chapter?: number;
  categoryId?: string;
  nodeId?: string;
  hasNote?: boolean;
  note?: string;
};

/** A hit plus the field that made it match, so the UI can say why. */
export type MatchedHit = Hit & { matched: MatchField };

export const searchIndex: Hit[] = (() => {
  const hits: Hit[] = [];
  for (const c of categories) {
    hits.push({
      id: `domain-${c.id}`,
      kind: "domain",
      label: `${c.letter} · ${c.name}`,
      path: "Domain",
      href: `/u/${c.id}`,
      categoryId: c.id,
    });
    for (const s of c.subjects) {
      for (const br of s.branches) {
        hits.push({
          id: `branch-${br.id}`,
          kind: "branch",
          label: br.name,
          path: `${c.letter} · ${s.name}`,
          href: noteHref(c.id, br.id),
          categoryId: c.id,
          nodeId: br.id,
          hasNote: !!br.note,
          note: br.note?.text,
        });
        for (const m of br.micro) {
          hits.push({
            id: `micro-${m.id}`,
            kind: "micro",
            label: m.name,
            path: `${s.name} · ${br.name}`,
            href: noteHref(c.id, m.id),
            categoryId: c.id,
            nodeId: m.id,
            hasNote: !!m.note,
            note: m.note?.text,
          });
        }
      }
    }
  }
  for (const d of futureDomainList) {
    hits.push({
      id: `future-${d.name}`,
      kind: "domain",
      label: d.name,
      path: "Future domain · unshelved",
      href: "/u/future",
    });
  }
  for (const v of volumes) {
    hits.push({
      id: `vol-${v.id}`,
      kind: "volume",
      label: `Vol. ${String(v.number).padStart(3, "0")} — ${v.title}`,
      path: groupName(v.group),
      href: `/v/${v.id}`,
    });
    v.chapters.forEach((ch, i) => {
      hits.push({
        id: `ch-${v.id}-${i + 1}`,
        kind: "chapter",
        label: ch,
        path: `Volume ${v.number} · Chapter ${i + 1}`,
        href: chapterHref(v.id, i + 1),
        chapter: i + 1,
      });
    });
  }
  return hits;
})();

export const indexCounts = {
  branches: categories.reduce((n, c) => n + c.subjects.reduce((m, s) => m + s.branches.length, 0), 0),
  micro: categories.reduce((n, c) => n + countMicro(c), 0),
  chapters: volumes.reduce((n, v) => n + v.chapters.length, 0),
  volumes: volumes.length,
  domains: categories.length,
  future: futureDomainList.length,
};

/** Which field matched: name first, then path, then the Hindi note text. */
export function matchField(hit: Hit, query: string): MatchField | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  if (hit.label.toLowerCase().includes(q)) return "name";
  if (hit.path.toLowerCase().includes(q)) return "path";
  if (hit.note && hit.note.toLowerCase().includes(q)) return "note";
  return null;
}

/** Pure matcher, so the index shape can be tested without the app. */
export function matchIndex(index: Hit[], query: string, limit = 24): Record<HitKind, MatchedHit[]> {
  const q = query.trim().toLowerCase();
  const empty: Record<HitKind, MatchedHit[]> = { domain: [], branch: [], micro: [], volume: [], chapter: [] };
  if (q.length < 1) return empty;
  for (const hit of index) {
    const matched = matchField(hit, q);
    if (!matched) continue;
    const bucket = empty[hit.kind];
    if (bucket.length < limit) bucket.push({ ...hit, matched });
  }
  return empty;
}

export function searchAll(query: string, limit = 24): Record<HitKind, MatchedHit[]> {
  return matchIndex(searchIndex, query, limit);
}

export function totalHits(groups: Record<HitKind, Hit[]>) {
  return Object.values(groups).reduce((n, g) => n + g.length, 0);
}
