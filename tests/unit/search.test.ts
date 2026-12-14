import { describe, expect, it } from "vitest";
import { matchIndex, searchAll, totalHits, type Hit } from "@/lib/search";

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
