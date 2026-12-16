import { describe, expect, it } from "vitest";
import { volumes, getVolume, chapterIndexToPart, totalChapters, groupName } from "@/data/volumes";
import { volumeOverviews } from "@/data/volume-overviews";
import { categories, countBranches, countMicro, countNodes, totals } from "@/data/categories";

describe("volumes", () => {
  it("holds 40 volumes numbered in order", () => {
    expect(volumes).toHaveLength(40);
    expect(volumes.map((v) => v.number)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  });

  it("gives volume 1 its 12 parts and 70 chapters", () => {
    const v1 = getVolume("v1");
    expect(v1?.parts).toHaveLength(12);
    expect(v1?.chapters).toHaveLength(70);
  });

  it("keeps every other volume between 10 and 14 chapters", () => {
    for (const v of volumes.slice(1)) {
      expect(v.chapters.length).toBeGreaterThanOrEqual(10);
      expect(v.chapters.length).toBeLessThanOrEqual(14);
    }
  });

  it("looks up a volume by id and rejects a stranger", () => {
    expect(getVolume("v20")?.title).toBe("Computer Science");
    expect(getVolume("v99")).toBeUndefined();
  });

  it("finds the part that holds a chapter", () => {
    const v1 = getVolume("v1")!;
    expect(chapterIndexToPart(v1, 1).title).toBe("Foundations");
    expect(chapterIndexToPart(v1, 70).title).toBe("Future");
  });

  it("names a group and totals the chapters", () => {
    expect(groupName("A")).toBe("Physical Reality");
    expect(totalChapters).toBeGreaterThan(400);
  });
});

describe("volume overviews", () => {
  it("gives all 40 volumes an English and a Hindi overview", () => {
    expect(Object.keys(volumeOverviews)).toHaveLength(40);
    for (const v of volumes) {
      expect(v.overview.en.trim().length, `v${v.number} en`).toBeGreaterThanOrEqual(80);
      expect(v.overview.hi.trim().length, `v${v.number} hi`).toBeGreaterThanOrEqual(80);
    }
  });

  it("writes every Hindi overview in Devanagari with no Latin letters", () => {
    for (const v of volumes) {
      expect(/[\u0900-\u097F]/.test(v.overview.hi), `v${v.number} Devanagari`).toBe(true);
      expect(/[A-Za-z]/.test(v.overview.hi), `v${v.number} Latin`).toBe(false);
    }
  });

  it("keeps every overview a short summary of three to four sentences", () => {
    for (const v of volumes) {
      const enEnds = v.overview.en.match(/[.!?](?:\s|$)/g) ?? [];
      const hiEnds = v.overview.hi.match(/[।!?]/g) ?? [];
      expect(enEnds.length, `v${v.number} en sentences`).toBeGreaterThanOrEqual(3);
      expect(enEnds.length, `v${v.number} en sentences`).toBeLessThanOrEqual(4);
      expect(hiEnds.length, `v${v.number} hi sentences`).toBeGreaterThanOrEqual(3);
      expect(hiEnds.length, `v${v.number} hi sentences`).toBeLessThanOrEqual(4);
    }
  });

  it("never repeats the same overview text", () => {
    const en = volumes.map((v) => v.overview.en);
    const hi = volumes.map((v) => v.overview.hi);
    expect(new Set(en).size).toBe(40);
    expect(new Set(hi).size).toBe(40);
  });
});

describe("counters match the real data", () => {
  it("counts 16 domains and 314 subjects", () => {
    expect(totals.domains).toBe(16);
    expect(totals.subjects).toBe(314);
  });

  it("sums branches from the data, not from a typed number", () => {
    const sum = categories.reduce((n, c) => n + c.subjects.reduce((m, s) => m + s.branches.length, 0), 0);
    expect(totals.branches).toBe(sum);
  });

  it("sums sub-fields from the data", () => {
    const sum = categories.reduce(
      (n, c) => n + c.subjects.reduce((m, s) => m + s.branches.reduce((k, b) => k + b.micro.length, 0), 0),
      0,
    );
    expect(totals.micro).toBe(sum);
  });

  it("counts nodes per domain as subject + branch + sub-field", () => {
    for (const c of categories) {
      expect(countNodes(c)).toBe(c.subjects.length + countBranches(c) + countMicro(c));
    }
  });

  it("keeps every subject and branch named", () => {
    for (const c of categories) {
      for (const s of c.subjects) {
        expect(s.name.trim().length).toBeGreaterThan(1);
        expect(s.branches.length).toBeGreaterThan(0);
        for (const b of s.branches) expect(b.name.trim().length).toBeGreaterThan(1);
      }
    }
  });
});
