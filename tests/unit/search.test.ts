import { describe, expect, it } from "vitest";
import { matchField, matchIndex, searchAll, totalHits, type Hit, type MatchedHit } from "@/lib/search";
import { notes } from "@/data/notes";

describe("search", () => {
  it("finds a branch by a partial name", () => {
    const groups = searchAll("monsoon");
    const found = [...groups.branch, ...groups.micro].map((h) => h.label);
    expect(found).toContain("Monsoon");
  });

  it("ignores case", () => {
    const lower = searchAll("monsoon");
    const upper = searchAll("MONSOON");
    expect(totalHits(upper)).toBe(totalHits(lower));
    expect(upper.branch.map((h) => h.id)).toEqual(lower.branch.map((h) => h.id));
  });

  it("returns empty groups for an empty query", () => {
    const groups = searchAll("  ");
    expect(totalHits(groups)).toBe(0);
    expect(groups.branch).toEqual([]);
  });

  it("returns nothing for a word that is not in the shelf", () => {
    expect(totalHits(searchAll("zzzznotathing"))).toBe(0);
  });

  it("searches chapters and volumes too", () => {
    const groups = searchAll("plate tectonics");
    expect(groups.chapter.length + groups.volume.length).toBeGreaterThan(0);
  });

  it("caps each group at the limit", () => {
    const groups = searchAll("theory", 3);
    expect(groups.branch.length).toBeLessThanOrEqual(3);
    expect(groups.chapter.length).toBeLessThanOrEqual(3);
  });

  it("matches on the path as well as the label", () => {
    const groups = searchAll("Meteorology");
    expect(totalHits(groups)).toBeGreaterThan(0);
  });

  it("works on a small index without touching the app", () => {
    const index: Hit[] = [
      { id: "1", kind: "branch", label: "Quantum Optics", path: "Physics", href: "/u/b" },
      { id: "2", kind: "branch", label: "Optics", path: "Physics", href: "/u/b" },
      { id: "3", kind: "volume", label: "Vol. 002 — Fundamental Physics", path: "Physical Reality", href: "/v/v2" },
    ];
    const groups = matchIndex(index, "optics", 1);
    expect(groups.branch).toHaveLength(1);
    expect(groups.branch[0].label).toBe("Quantum Optics");
    expect(groups.volume).toHaveLength(0);
  });
});

describe("search reasons and deep links", () => {
  const allHits = (query: string): MatchedHit[] => Object.values(searchAll(query, 50)).flat();

  it("says the name matched first, then the path", () => {
    const hit: Hit = { id: "1", kind: "branch", label: "Quantum Optics", path: "Physics · Optics", href: "/u/b" };
    expect(matchField(hit, "quantum")).toBe("name");
    expect(matchField(hit, "physics")).toBe("path");
    expect(matchField(hit, "zzz")).toBeNull();
    expect(matchField(hit, "   ")).toBeNull();
  });

  it("matches the text of a Hindi note and says so", () => {
    const [id, note] = Object.entries(notes)[0];
    const query = note.text.slice(0, 10);
    const found = allHits(query).find((h) => h.nodeId === id);
    expect(found).toBeDefined();
    expect(found?.matched).toBe("note");
    expect(found?.hasNote).toBe(true);
    expect(found?.href).toBe(`/u/${id[0]}?note=${encodeURIComponent(id)}`);
  });

  it("links a branch result to its open note", () => {
    const found = allHits("Big Bang Theory").find((h) => h.nodeId === "a-cosmology-big-bang-theory");
    expect(found?.href).toBe("/u/a?note=a-cosmology-big-bang-theory");
    expect(found?.hasNote).toBe(true);
  });

  it("links a chapter result to its row on the volume page", () => {
    const found = allHits("plate tectonics").find((h) => h.kind === "chapter");
    expect(found?.href).toMatch(/^\/v\/v\d+#ch-\d+$/);
    expect(found?.matched).toBe("name");
  });

  it("tags a path match as a path match", () => {
    const found = allHits("Meteorology").find((h) => h.matched === "path");
    expect(found).toBeDefined();
  });
});
