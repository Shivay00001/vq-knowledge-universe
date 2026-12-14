import { describe, expect, it } from "vitest";
import { findNode, findNodes, getCategoryById, nodesUnder, treeIndex } from "@/lib/tree";
import { totals } from "@/data/categories";

describe("tree lookup", () => {
  it("finds a branch by its id", () => {
    const node = findNode("a-cosmology-big-bang-theory");
    expect(node?.kind).toBe("branch");
    expect(node?.name).toBe("Big Bang Theory");
    expect(node?.categoryId).toBe("a");
  });

  it("finds a sub-field by its id", () => {
    const node = findNode("j-philosophy-eastern-philosophy-vedanta");
    expect(node?.kind).toBe("micro");
    expect(node?.name).toBe("Vedanta");
    expect(node?.path).toContain("Eastern Philosophy");
  });

  it("returns undefined for an unknown id", () => {
    expect(findNode("no-such-node")).toBeUndefined();
  });

  it("finds branches by a partial name", () => {
    const hits = findNodes("monsoon");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((n) => n.name.toLowerCase().includes("monsoon"))).toBe(true);
  });

  it("ignores case in name lookup", () => {
    expect(findNodes("MONSOON").map((n) => n.id)).toEqual(findNodes("monsoon").map((n) => n.id));
  });

  it("returns an empty list for a blank query", () => {
    expect(findNodes("   ")).toEqual([]);
  });

  it("respects the result limit", () => {
    expect(findNodes("theory", 3)).toHaveLength(3);
  });

  it("keeps every node under its own domain", () => {
    expect(nodesUnder("a").every((n) => n.categoryId === "a")).toBe(true);
    expect(nodesUnder("p").length).toBeGreaterThan(0);
  });

  it("gives every node a unique id", () => {
    const ids = treeIndex.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("indexes every subject, branch and sub-field exactly once", () => {
    expect(treeIndex.length).toBe(totals.subjects + totals.branches + totals.micro);
  });

  it("gets a domain by id and finds no fake domain", () => {
    expect(getCategoryById("f")?.letter).toBe("F");
    expect(getCategoryById("z")).toBeUndefined();
  });
});
