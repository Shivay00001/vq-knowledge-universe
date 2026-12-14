import { describe, expect, it } from "vitest";
import { notes, noteFor } from "@/data/notes";
import { categories, notesCount, totals } from "@/data/categories";
import { domainsWithNotes, findNode } from "@/lib/tree";

const DEVANAGARI = /[\u0900-\u097F]/;
const LATIN = /[A-Za-z]/;

describe("Hindi notes", () => {
  it("holds at least 200 notes", () => {
    expect(notesCount).toBeGreaterThanOrEqual(200);
  });

  it("counts every note in the data file", () => {
    expect(notesCount).toBe(Object.keys(notes).length);
  });

  it("points every note at a real node", () => {
    const missing = Object.keys(notes).filter((id) => !findNode(id));
    expect(missing).toEqual([]);
  });

  it("covers all 16 domains", () => {
    expect(domainsWithNotes(notes)).toHaveLength(totals.domains);
  });

  it("writes every note in Devanagari", () => {
    const bad = Object.entries(notes)
      .filter(([, note]) => !DEVANAGARI.test(note.text))
      .map(([id]) => id);
    expect(bad).toEqual([]);
  });

  it("keeps Latin letters out, because the font has no Latin glyphs", () => {
    const bad = Object.entries(notes)
      .filter(([, note]) => LATIN.test(note.text))
      .map(([id]) => id);
    expect(bad).toEqual([]);
  });

  it("keeps every note short", () => {
    const long = Object.entries(notes)
      .filter(([, note]) => note.text.length > 90)
      .map(([id]) => id);
    expect(long).toEqual([]);
  });

  it("never repeats the same text on two nodes", () => {
    const texts = Object.values(notes).map((n) => n.text);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it("returns a note by id and nothing for a stranger", () => {
    const first = Object.keys(notes)[0];
    expect(noteFor(first)?.lang).toBe("hi");
    expect(noteFor("no-such-node")).toBeUndefined();
  });

  it("keeps the branch count above 4,700 leaves", () => {
    expect(totals.branches + totals.micro).toBeGreaterThan(4700);
    expect(categories).toHaveLength(16);
  });
});
