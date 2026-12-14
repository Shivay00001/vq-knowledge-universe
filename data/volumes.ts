import { volumesA } from "./volumes-a";
import { volumesB } from "./volumes-b";
import type { GroupId, VolumePart } from "./types";

export type { GroupId } from "./types";

export type Volume = {
  id: string;
  number: number;
  title: string;
  group: GroupId;
  blurb: string;
  chapters: string[];
  parts: VolumePart[];
};

export const groups: { id: GroupId; name: string }[] = [
  { id: "A", name: "Physical Reality" },
  { id: "B", name: "Life & Biological Systems" },
  { id: "C", name: "Abstract & Logical Systems" },
  { id: "D", name: "Humanity, Society & Culture" },
  { id: "E", name: "Applied Domains" },
  { id: "F", name: "Future Domains" },
];

export const volumes: Volume[] = [...volumesA, ...volumesB]
  .map((v) => {
    const chapters = v.parts ? v.parts.flatMap((p) => p.chapters) : v.chapters;
    return {
      id: `v${v.number}`,
      number: v.number,
      title: v.title,
      group: v.group,
      blurb: v.blurb,
      chapters,
      // Every volume is presented as parts; volumes without explicit parts have one part.
      parts: v.parts ?? [{ title: "Chapters", chapters }],
    };
  })
  .sort((a, b) => a.number - b.number);

export const getVolume = (id: string) => volumes.find((v) => v.id === id);

export const groupName = (id: GroupId) => groups.find((g) => g.id === id)?.name ?? id;

export const volumesInGroup = (id: GroupId) => volumes.filter((v) => v.group === id);

export const chapterIndexToPart = (v: Volume, chapterNumber: number) => {
  let running = 1;
  for (const part of v.parts) {
    if (chapterNumber < running + part.chapters.length) return part;
    running += part.chapters.length;
  }
  return v.parts[v.parts.length - 1];
};

export const totalChapters = volumes.reduce((n, v) => n + v.chapters.length, 0);

// Build-time validation: the shelf must match the brief exactly.
const v1 = volumes[0];
if (volumes.length !== 40) throw new Error(`Shelf must hold 40 volumes, found ${volumes.length}`);
if (!v1 || v1.parts.length !== 12) throw new Error("Volume 1 must have 12 parts");
if (!v1 || v1.chapters.length !== 70) throw new Error("Volume 1 must have 70 chapters");
for (const v of volumes) {
  if (v.number !== 1 && (v.chapters.length < 10 || v.chapters.length > 14)) {
    throw new Error(`Volume ${v.number} must have 10–14 chapters, found ${v.chapters.length}`);
  }
  if (new Set(v.chapters).size !== v.chapters.length) {
    throw new Error(`Volume ${v.number} has duplicate chapter titles`);
  }
}
