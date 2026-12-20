// Pure progress logic: no React, no window. The provider and the tests both use it.
import { volumes } from "@/data/volumes";
import { findNode } from "./tree";
import { addDays, dayKey } from "./dates";

export const STORAGE_KEY = "ku.v1";

export type VolumeStatus = "none" | "researching" | "drafting" | "done";

export type Run = {
  id: string;
  volumeId: string;
  chapter: number;
  steps: string[];
  createdAt: string;
};

export type QueueItem = { id: string; label: string; path: string };

/** The last note the reader opened. Small, derived from the real tree. */
export type LastNote = {
  id: string;
  categoryId: string;
  name: string;
  path: string;
  openedAt: string;
};

export type Progress = {
  version: 1;
  startDate: string;
  currentVolumeId: string;
  volumeStatus: Record<string, VolumeStatus>;
  chapterSteps: Record<string, string[]>;
  pagesByDay: Record<string, number>;
  streak: { lastDay: string; count: number };
  runs: Run[];
  queue: QueueItem[];
  phaseDone: Record<string, boolean>;
  notes: Record<string, string>;
  lastNote: LastNote | null;
};

/** The two calls the browser storage object must offer. Easy to fake in a test. */
export type StorageLike = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

export const chapterKey = (volumeId: string, chapter: number) => `${volumeId}:${chapter}`;

export function defaultProgress(): Progress {
  const today = dayKey();
  return {
    version: 1,
    startDate: today,
    currentVolumeId: "v1",
    volumeStatus: { v1: "researching" },
    chapterSteps: {},
    pagesByDay: {},
    streak: { lastDay: "", count: 0 },
    runs: [],
    queue: [],
    phaseDone: {},
    notes: {},
    lastNote: null,
  };
}

/** One touch per local day. Same day twice changes nothing. */
export function touchStreak(streak: Progress["streak"], today = dayKey()): Progress["streak"] {
  if (streak.lastDay === today) return streak;
  const continues = streak.lastDay === addDays(today, -1);
  return { lastDay: today, count: continues ? streak.count + 1 : 1 };
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

/** Any stored value that is not a version 1 object becomes null, never a throw. */
export function migrate(raw: unknown): Progress | null {
  if (!isRecord(raw)) return null;
  if (raw.version !== 1) return null;
  const base = defaultProgress();
  const notes: Record<string, string> = {};
  if (isRecord(raw.notes)) {
    for (const [id, text] of Object.entries(raw.notes)) {
      if (typeof text === "string" && text.trim()) notes[id] = text;
    }
  }
  return {
    ...base,
    startDate: typeof raw.startDate === "string" ? raw.startDate : base.startDate,
    currentVolumeId: typeof raw.currentVolumeId === "string" ? raw.currentVolumeId : base.currentVolumeId,
    volumeStatus: { ...base.volumeStatus, ...(isRecord(raw.volumeStatus) ? (raw.volumeStatus as Progress["volumeStatus"]) : {}) },
    chapterSteps: isRecord(raw.chapterSteps) ? (raw.chapterSteps as Progress["chapterSteps"]) : {},
    pagesByDay: isRecord(raw.pagesByDay) ? (raw.pagesByDay as Progress["pagesByDay"]) : {},
    streak: isRecord(raw.streak) && typeof raw.streak.count === "number"
      ? { lastDay: String(raw.streak.lastDay ?? ""), count: raw.streak.count }
      : base.streak,
    runs: Array.isArray(raw.runs) ? (raw.runs as Run[]) : [],
    queue: Array.isArray(raw.queue) ? (raw.queue as QueueItem[]) : [],
    phaseDone: isRecord(raw.phaseDone) ? (raw.phaseDone as Progress["phaseDone"]) : {},
    notes,
    lastNote: sanitizeLastNote(raw.lastNote),
  };
}

/**
 * Keep only a real branch or sub-field id. Name, path and domain come from the
 * tree, not from storage, so a tampered or stale record cannot inject text.
 */
export function sanitizeLastNote(raw: unknown): LastNote | null {
  if (!isRecord(raw) || typeof raw.id !== "string") return null;
  const node = findNode(raw.id);
  if (!node) return null;
  return {
    id: node.id,
    categoryId: node.categoryId,
    name: node.name,
    path: node.path,
    openedAt: typeof raw.openedAt === "string" ? raw.openedAt.slice(0, 40) : "",
  };
}

/** Record the last opened note. An unknown id leaves progress unchanged. */
export function setLastNoteIn(
  progress: Progress,
  node: { id: string },
  openedAt = new Date().toISOString(),
): Progress {
  const lastNote = sanitizeLastNote({ id: node.id, openedAt });
  if (!lastNote) return progress;
  return { ...progress, lastNote };
}

/** Missing, corrupt or blocked storage returns null. It never throws. */
export function loadProgress(storage: StorageLike | null | undefined): Progress | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return migrate(JSON.parse(raw));
  } catch {
    return null;
  }
}

/** Quota or private mode returns false. The session still works in memory. */
export function saveProgress(storage: StorageLike | null | undefined, progress: Progress): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function readNote(notes: Record<string, string>, id: string): string {
  return notes[id] ?? "";
}

/** Set or clear one personal note. Empty text removes the key. */
export function setNoteIn(progress: Progress, id: string, text: string): Progress {
  const clean = text.replace(/\r\n/g, "\n").trim();
  const notes = { ...progress.notes };
  if (clean) notes[id] = clean;
  else delete notes[id];
  return { ...progress, notes };
}

/** Incoming notes win; an empty incoming value clears the key. */
export function mergeNotes(
  base: Record<string, string>,
  incoming: Record<string, string>,
): Record<string, string> {
  const next = { ...base };
  for (const [id, text] of Object.entries(incoming)) {
    const clean = text.trim();
    if (clean) next[id] = clean;
    else delete next[id];
  }
  return next;
}

/** Lowest chapter of the current volume that is not finished (all 12 micro steps). */
export function nextChapter(progress: Progress) {
  const volume = volumes.find((v) => v.id === progress.currentVolumeId) ?? volumes[0];
  for (let i = 1; i <= volume.chapters.length; i += 1) {
    const done = progress.chapterSteps[chapterKey(volume.id, i)] ?? [];
    if (done.length < 12) return { volume, chapter: i, stepsDone: done.length };
  }
  return { volume, chapter: 1, stepsDone: 12 };
}

export function chaptersDone(progress: Progress, volumeId: string, total: number) {
  let n = 0;
  for (let i = 1; i <= total; i += 1) {
    if ((progress.chapterSteps[chapterKey(volumeId, i)] ?? []).length === 12) n += 1;
  }
  return n;
}

export function todayPages(progress: Progress, today = dayKey()) {
  return progress.pagesByDay[today] ?? 0;
}

/** A streak is live only if the last written day is today or yesterday. */
export function liveStreak(progress: Progress, today = dayKey()) {
  const { lastDay, count } = progress.streak;
  if (!lastDay) return 0;
  if (lastDay === today || lastDay === addDays(today, -1)) return count;
  return 0;
}
