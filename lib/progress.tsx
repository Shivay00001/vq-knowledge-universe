"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultProgress,
  loadProgress,
  saveProgress,
  setLastNoteIn,
  setNoteIn,
  touchStreak,
  type Progress,
  type StorageLike,
  type VolumeStatus,
} from "./progress-core";
import { dayKey } from "./dates";

// The pure logic lives in progress-core.ts; these re-exports keep callers unchanged.
export {
  STORAGE_KEY,
  chapterKey,
  chaptersDone,
  liveStreak,
  nextChapter,
  readNote,
  todayPages,
} from "./progress-core";
export type { LastNote, Progress, QueueItem, Run, VolumeStatus } from "./progress-core";

type Ctx = {
  progress: Progress;
  hydrated: boolean;
  ready: boolean;
  update: (fn: (p: Progress) => Progress) => void;
  setStatus: (volumeId: string, status: VolumeStatus) => void;
  toggleChapterStep: (volumeId: string, chapter: number, stepId: string) => void;
  toggleRunStep: (runId: string, stepId: string) => void;
  addPages: (n: number) => void;
  setPagesToday: (n: number) => void;
  createRun: (volumeId: string, chapter: number) => string;
  removeRun: (runId: string) => void;
  addToQueue: (label: string, path: string) => void;
  removeFromQueue: (id: string) => void;
  setCurrentVolume: (volumeId: string) => void;
  setStartDate: (date: string) => void;
  togglePhase: (id: string) => void;
  setNote: (nodeId: string, text: string) => void;
  setLastNote: (node: { id: string }) => void;
  reset: () => void;
};

const ProgressContext = createContext<Ctx | null>(null);

const newDefault = () => defaultProgress();
const touch = (streak: Progress["streak"]) => touchStreak(streak);
const dayStamp = () => dayKey();

const browserStorage = (): StorageLike | null => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Lazy default from the same factory the tests use.
  const [progress, setProgress] = useState<Progress>(() => newDefault());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = loadProgress(browserStorage());
    if (stored) setProgress(stored);
    setReady(true);
  }, []);

  // Write at once, not on a timer: a reload right after an action must keep it.
  useEffect(() => {
    if (!ready) return;
    saveProgress(browserStorage(), progress);
  }, [progress, ready]);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((p) => fn(p));
  }, []);

  const setLastNote = useCallback(
    (node: { id: string }) => update((p) => setLastNoteIn(p, node)),
    [update],
  );

  const value = useMemo<Ctx>(
    () => ({
      progress,
      hydrated: ready,
      ready,
      update,
      setStatus: (volumeId, status) =>
        update((p) => ({ ...p, volumeStatus: { ...p.volumeStatus, [volumeId]: status } })),
      toggleChapterStep: (volumeId, chapter, stepId) =>
        update((p) => {
          const key = `${volumeId}:${chapter}`;
          const done = p.chapterSteps[key] ?? [];
          const next = done.includes(stepId) ? done.filter((s) => s !== stepId) : [...done, stepId];
          return {
            ...p,
            chapterSteps: { ...p.chapterSteps, [key]: next },
            streak: touch(p.streak),
          };
        }),
      toggleRunStep: (runId, stepId) =>
        update((p) => ({
          ...p,
          streak: touch(p.streak),
          runs: p.runs.map((r) =>
            r.id === runId
              ? {
                  ...r,
                  steps: r.steps.includes(stepId)
                    ? r.steps.filter((s) => s !== stepId)
                    : [...r.steps, stepId],
                }
              : r,
          ),
        })),
      addPages: (n) =>
        update((p) => {
          const today = dayStamp();
          const next = Math.max(0, (p.pagesByDay[today] ?? 0) + n);
          return {
            ...p,
            pagesByDay: { ...p.pagesByDay, [today]: next },
            streak: touch(p.streak),
          };
        }),
      setPagesToday: (n) =>
        update((p) => ({
          ...p,
          pagesByDay: { ...p.pagesByDay, [dayStamp()]: Math.max(0, n) },
        })),
      createRun: (volumeId, chapter) => {
        const id = `run-${volumeId}-${chapter}-${Date.now().toString(36)}`;
        update((p) => ({
          ...p,
          runs: [
            { id, volumeId, chapter, steps: [], createdAt: new Date().toISOString() },
            ...p.runs.filter((r) => !(r.volumeId === volumeId && r.chapter === chapter)),
          ],
        }));
        return id;
      },
      removeRun: (runId) => update((p) => ({ ...p, runs: p.runs.filter((r) => r.id !== runId) })),
      addToQueue: (label, path) =>
        update((p) =>
          p.queue.some((q) => q.label === label && q.path === path)
            ? p
            : {
                ...p,
                queue: [{ id: `q-${Date.now().toString(36)}`, label, path }, ...p.queue].slice(0, 12),
              },
        ),
      removeFromQueue: (id) => update((p) => ({ ...p, queue: p.queue.filter((q) => q.id !== id) })),
      setCurrentVolume: (volumeId) =>
        update((p) => ({
          ...p,
          currentVolumeId: volumeId,
          volumeStatus: {
            ...p.volumeStatus,
            [volumeId]: p.volumeStatus[volumeId] === "none" ? "researching" : p.volumeStatus[volumeId],
          },
        })),
      setStartDate: (date) => update((p) => ({ ...p, startDate: date })),
      togglePhase: (id) =>
        update((p) => ({ ...p, phaseDone: { ...p.phaseDone, [id]: !p.phaseDone[id] } })),
      setNote: (nodeId, text) => update((p) => setNoteIn(p, nodeId, text)),
      setLastNote,
      reset: () => setProgress(newDefault()),
    }),
    [progress, ready, update, setLastNote],
  );

  if (!ready) {
    return <div className="min-h-screen bg-ink" aria-busy="true" />;
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
