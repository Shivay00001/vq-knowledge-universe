import { describe, expect, it } from "vitest";
import {
  chapterHref,
  domainHref,
  findCategoryNode,
  hasNoteParam,
  noteHref,
  parseNoteParam,
  parseSearchParam,
  searchHref,
  volumeOverviewHref,
} from "@/lib/flow";
import { getCategoryById } from "@/lib/tree";
import { categories } from "@/data/categories";
import { getVolume } from "@/data/volumes";

describe("deep link building", () => {
  it("builds a note link on the domain page", () => {
    expect(noteHref("a", "a-cosmology-big-bang-theory")).toBe(
      "/u/a?note=a-cosmology-big-bang-theory",
    );
  });

  it("encodes ids so a link never breaks", () => {
    expect(noteHref("a", "x y&z")).toBe("/u/a?note=x%20y%26z");
    expect(domainHref("f")).toBe("/u/f");
    expect(domainHref("f", "f-x")).toBe("/u/f?note=f-x");
  });

  it("builds volume overview and chapter anchors", () => {
    expect(volumeOverviewHref("v1")).toBe("/v/v1#overview");
    expect(chapterHref("v1", 7)).toBe("/v/v1#ch-7");
  });

  it("builds a clean search url", () => {
    expect(searchHref("  monsoon  ")).toBe("/search?q=monsoon");
    expect(searchHref("plate tectonics")).toBe("/search?q=plate%20tectonics");
    expect(searchHref("   ")).toBe("/search");
  });
});

describe("deep link parsing", () => {
  it("reads a note id with or without the question mark", () => {
    expect(parseNoteParam("?note=a-cosmology-big-bang-theory")).toBe("a-cosmology-big-bang-theory");
    expect(parseNoteParam("note=f-weather-monsoon")).toBe("f-weather-monsoon");
    expect(parseNoteParam("?q=x&note=1&note=2")).toBe("1");
  });

  it("decodes an encoded note id", () => {
    expect(parseNoteParam("?note=x%20y")).toBe("x y");
  });

  it("returns null for a missing, blank or cut-off note", () => {
    expect(parseNoteParam("")).toBeNull();
    expect(parseNoteParam("?q=monsoon")).toBeNull();
    expect(parseNoteParam("?note=")).toBeNull();
    expect(parseNoteParam("?note=%20%20")).toBeNull();
    expect(parseNoteParam("#note=abc")).toBeNull();
  });

  it("caps a very long note id", () => {
    const long = "a".repeat(500);
    expect(parseNoteParam(`?note=${long}`)).toHaveLength(200);
  });

  it("reads, trims and caps the search query", () => {
    expect(parseSearchParam("?q=%20monsoon%20")).toBe("monsoon");
    expect(parseSearchParam("")).toBe("");
    expect(parseSearchParam(`?q=${"b".repeat(300)}`)).toHaveLength(120);
  });

  it("tells whether a query string holds a note link", () => {
    expect(hasNoteParam("?note=a")).toBe(true);
    expect(hasNoteParam("?q=a")).toBe(false);
  });
});

describe("category node lookup", () => {
  const a = getCategoryById("a")!;

  it("finds a branch and builds its path", () => {
    const hit = findCategoryNode(a, "a-cosmology-big-bang-theory");
    expect(hit?.subjectId).toBe("a-cosmology");
    expect(hit?.node.name).toBe("Big Bang Theory");
    expect(hit?.node.path).toContain("Universe & Cosmos");
  });

  it("finds a sub-field", () => {
    const hit = findCategoryNode(a, "a-history-of-astronomy-ancient-astronomy");
    expect(hit?.node.name).toBe("Ancient Astronomy");
    expect(hit?.node.path).toContain("History of Astronomy");
  });

  it("returns null for a stranger or a node from another domain", () => {
    expect(findCategoryNode(a, "no-such-node")).toBeNull();
    expect(findCategoryNode(a, "b-physics-quantum-mechanics")).toBeNull();
  });
});

describe("domain to volume links", () => {
  it("resolves every mapped domain to a real volume", () => {
    const mapped = categories.filter((c) => c.volumeId);
    expect(mapped.length).toBe(15);
    for (const c of mapped) {
      const volume = getVolume(`v${c.volumeId}`);
      expect(volume, `domain ${c.letter} -> v${c.volumeId}`).toBeDefined();
      expect(volumeOverviewHref(volume!.id)).toBe(`/v/v${c.volumeId}#overview`);
    }
  });
});
