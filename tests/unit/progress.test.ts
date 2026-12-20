import { describe, expect, it } from "vitest";
import {
  STORAGE_KEY,
  chapterKey,
  chaptersDone,
  defaultProgress,
  liveStreak,
  loadProgress,
  mergeNotes,
  migrate,
  nextChapter,
  readNote,
  sanitizeLastNote,
  saveProgress,
  setLastNoteIn,
  setNoteIn,
  todayPages,
  touchStreak,
  type StorageLike,
} from "@/lib/progress-core";
import { addDays, dayKey } from "@/lib/dates";

function fakeStorage(seed: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...seed };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
}

describe("progress defaults", () => {
  it("starts at version 1 with no notes", () => {
    const p = defaultProgress();
    expect(p.version).toBe(1);
    expect(p.notes).toEqual({});
    expect(p.currentVolumeId).toBe("v1");
  });

  it("formats a chapter key", () => {
    expect(chapterKey("v1", 7)).toBe("v1:7");
  });

  it("touches a streak once per day", () => {
    const today = dayKey();
    const first = touchStreak({ lastDay: "", count: 0 }, today);
    expect(first).toEqual({ lastDay: today, count: 1 });
    expect(touchStreak(first, today)).toEqual(first);
    expect(touchStreak(first, addDays(today, 1))).toEqual({ lastDay: addDays(today, 1), count: 2 });
  });

  it("starts a new streak after a gap", () => {
    const today = dayKey();
    expect(touchStreak({ lastDay: addDays(today, -3), count: 9 }, today).count).toBe(1);
  });
});

describe("storage", () => {
  it("returns null when storage is missing", () => {
    expect(loadProgress(null)).toBeNull();
  });

  it("returns null when nothing is stored", () => {
    expect(loadProgress(fakeStorage())).toBeNull();
  });

  it("returns null for corrupt JSON instead of throwing", () => {
    const store = fakeStorage({ [STORAGE_KEY]: "{not json" });
    expect(() => loadProgress(store)).not.toThrow();
    expect(loadProgress(store)).toBeNull();
  });

  it("returns null for a value of the wrong version", () => {
    const store = fakeStorage({ [STORAGE_KEY]: JSON.stringify({ version: 99, notes: {} }) });
    expect(loadProgress(store)).toBeNull();
  });

  it("returns null when getItem itself throws", () => {
    const store: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {},
    };
    expect(loadProgress(store)).toBeNull();
  });

  it("saves and loads progress", () => {
    const store = fakeStorage();
    const p = setNoteIn(defaultProgress(), "a-cosmology-big-bang-theory", "  read the 1948 paper  ");
    expect(saveProgress(store, p)).toBe(true);
    expect(loadProgress(store)?.notes["a-cosmology-big-bang-theory"]).toBe("read the 1948 paper");
  });

  it("reports a failed write without throwing", () => {
    const store: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(() => saveProgress(store, defaultProgress())).not.toThrow();
    expect(saveProgress(store, defaultProgress())).toBe(false);
  });
});

describe("personal notes", () => {
  it("saves a note and reads it back", () => {
    const p = setNoteIn(defaultProgress(), "a-cosmology-big-bang-theory", "Check the CMB chapter.");
    expect(readNote(p.notes, "a-cosmology-big-bang-theory")).toBe("Check the CMB chapter.");
  });

  it("trims and drops an empty note", () => {
    const p = setNoteIn(defaultProgress(), "x", "   ");
    expect(p.notes).toEqual({});
    expect(readNote(p.notes, "x")).toBe("");
  });

  it("clears an existing note when saved empty", () => {
    const first = setNoteIn(defaultProgress(), "x", "something");
    expect(setNoteIn(first, "x", "").notes).toEqual({});
  });

  it("merges notes with the incoming value winning", () => {
    expect(mergeNotes({ a: "one", b: "two" }, { b: "new", c: "three" })).toEqual({
      a: "one",
      b: "new",
      c: "three",
    });
  });

  it("removes a key when the incoming note is blank", () => {
    expect(mergeNotes({ a: "one" }, { a: "   " })).toEqual({});
  });

  it("drops non-string note values on migrate", () => {
    const raw = { version: 1, notes: { ok: "fine", bad: 42, blank: "  " } };
    expect(migrate(raw)?.notes).toEqual({ ok: "fine" });
  });

  it("rejects a non-object payload", () => {
    expect(migrate("string")).toBeNull();
    expect(migrate(null)).toBeNull();
    expect(migrate([])).toBeNull();
  });
});

describe("continue reading", () => {
  const realId = "a-cosmology-big-bang-theory";

  it("starts with no last note", () => {
    expect(defaultProgress().lastNote).toBeNull();
  });

  it("records a real node with name and path taken from the tree", () => {
    const p = setLastNoteIn(defaultProgress(), { id: realId }, "2026-12-17T10:00:00.000Z");
    expect(p.lastNote).toEqual({
      id: realId,
      categoryId: "a",
      name: "Big Bang Theory",
      path: "Universe & Cosmos · Cosmology",
      openedAt: "2026-12-17T10:00:00.000Z",
    });
  });

  it("ignores a fake id and keeps the old value", () => {
    const first = setLastNoteIn(defaultProgress(), { id: realId });
    expect(setLastNoteIn(first, { id: "not-a-node" })).toBe(first);
    expect(setLastNoteIn(defaultProgress(), { id: "not-a-node" }).lastNote).toBeNull();
  });

  it("does not trust name or path stored in the browser", () => {
    const clean = sanitizeLastNote({
      id: realId,
      categoryId: "z",
      name: "<b>injected</b>",
      path: "fake · path",
      openedAt: "x".repeat(200),
    });
    expect(clean).toEqual({
      id: realId,
      categoryId: "a",
      name: "Big Bang Theory",
      path: "Universe & Cosmos · Cosmology",
      openedAt: "x".repeat(40),
    });
  });

  it("drops a corrupt last note on migrate", () => {
    for (const bad of [42, "note", [], {}, { id: 123 }, { id: "missing-node" }]) {
      const p = migrate({ version: 1, lastNote: bad, notes: { ok: "fine" } });
      expect(p?.lastNote).toBeNull();
      expect(p?.notes).toEqual({ ok: "fine" });
    }
  });

  it("survives a stored record with a wrong notes shape and a valid last note", () => {
    const raw = JSON.stringify({ version: 1, notes: ["bad"], lastNote: { id: realId } });
    const store = fakeStorage({ [STORAGE_KEY]: raw });
    const p = loadProgress(store);
    expect(p?.notes).toEqual({});
    expect(p?.lastNote?.id).toBe(realId);
    expect(p?.lastNote?.categoryId).toBe("a");
  });

  it("keeps the last note through save and load", () => {
    const store = fakeStorage();
    const p = setLastNoteIn(defaultProgress(), { id: realId });
    expect(saveProgress(store, p)).toBe(true);
    expect(loadProgress(store)?.lastNote?.name).toBe("Big Bang Theory");
  });
});

describe("chapter helpers", () => {
  it("points at chapter 1 on a fresh start", () => {
    expect(nextChapter(defaultProgress()).chapter).toBe(1);
  });

  it("skips a chapter whose 12 steps are done", () => {
    const p = defaultProgress();
    p.chapterSteps = { "v1:1": Array.from({ length: 12 }, (_, i) => `s${i}`) };
    expect(nextChapter(p).chapter).toBe(2);
    expect(chaptersDone(p, "v1", 70)).toBe(1);
  });

  it("counts only fully finished chapters", () => {
    const p = defaultProgress();
    p.chapterSteps = { "v1:1": ["a", "b"], "v1:2": Array.from({ length: 12 }, (_, i) => `${i}`) };
    expect(chaptersDone(p, "v1", 70)).toBe(1);
  });

  it("reads today's pages", () => {
    const p = defaultProgress();
    p.pagesByDay[dayKey()] = 4;
    expect(todayPages(p)).toBe(4);
    expect(todayPages(defaultProgress())).toBe(0);
  });

  it("shows a streak only for today or yesterday", () => {
    const today = dayKey();
    const p = defaultProgress();
    p.streak = { lastDay: today, count: 3 };
    expect(liveStreak(p)).toBe(3);
    p.streak = { lastDay: addDays(today, -1), count: 2 };
    expect(liveStreak(p)).toBe(2);
    p.streak = { lastDay: addDays(today, -4), count: 8 };
    expect(liveStreak(p)).toBe(0);
    p.streak = { lastDay: "", count: 0 };
    expect(liveStreak(p)).toBe(0);
  });
});
