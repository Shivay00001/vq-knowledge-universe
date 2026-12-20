"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { microSteps } from "@/data/frameworks";
import { groupName } from "@/data/volumes";
import {
  chapterKey,
  liveStreak,
  nextChapter,
  todayPages,
  useProgress,
} from "@/lib/progress";
import { addDays, dayKey, longDate } from "@/lib/dates";
import { CheckRow, PageHeader, ProgressPips } from "@/components/ui";

export default function TodayPage() {
  const { progress, toggleChapterStep, addPages, removeFromQueue } = useProgress();
  const { volume, chapter } = nextChapter(progress);
  const steps = progress.chapterSteps[chapterKey(volume.id, chapter)] ?? [];
  const pages = todayPages(progress);
  const streak = liveStreak(progress);
  const [justFull, setJustFull] = useState(false);
  const wasFull = useRef(steps.length >= 12);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressed = useRef(false);

  const clearHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
  };

  useEffect(() => {
    if (steps.length >= 12 && !wasFull.current) {
      setJustFull(true);
      const t = setTimeout(() => setJustFull(false), 900);
      return () => clearTimeout(t);
    }
    wasFull.current = steps.length >= 12;
  }, [steps.length]);

  const yesterday = progress.pagesByDay[addDays(dayKey(), -1)] ?? 0;
  const part = volume.parts.find((p) => p.chapters.includes(volume.chapters[chapter - 1]));

  return (
    <main className="anim-page">
      <PageHeader eyebrow={longDate(dayKey())} title={volume.chapters[chapter - 1]} />

      <div className="px-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          Volume {volume.number} · Chapter {chapter}
          {part ? ` · Part ${part.title}` : ""}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <Link
            href={`/pipeline/${volume.id}/${chapter}`}
            className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.08em] text-gold underline decoration-gold/30 underline-offset-4"
          >
            {steps.length ? "Open the chapter run" : "Start this chapter"}
          </Link>
          <ProgressPips done={steps.length} live={justFull} />
        </div>
        <p className="mt-1 font-serif text-[13px] italic text-faint">{groupName(volume.group)}</p>
      </div>

      <div className="mt-5 border-t border-line">
        <p className="px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          12-step micro framework
        </p>
        {microSteps.map((s, i) => (
          <CheckRow
            key={s.id}
            index={i + 1}
            title={s.title}
            note={s.instruction}
            checked={steps.includes(s.id)}
            onToggle={() => toggleChapterStep(volume.id, chapter, s.id)}
            last={i === microSteps.length - 1}
          />
        ))}
      </div>

      <section className="mt-6 border-y border-line px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Pages written today</span>
            <div data-testid="pages-today" className="mt-1 font-serif text-[34px] leading-none text-parchment">
              {pages}
            </div>
            <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
              ≈ {pages * 250} words at 250 words a page
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Remove one page"
              onClick={() => addPages(-1)}
              className="flex h-12 w-12 touch-manipulation select-none items-center justify-center border border-line font-mono text-[18px] text-muted active:bg-ink-2"
            >
              −
            </button>
            <button
              type="button"
              aria-label="Add one page, hold to add five"
              data-testid="add-page"
              onClick={() => {
                // A long press already added five pages; the click that follows
                // must not add one more. Any other click adds one.
                if (longPressed.current) {
                  longPressed.current = false;
                  return;
                }
                addPages(1);
              }}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse" && e.button !== 0) return;
                longPressed.current = false;
                clearHold();
                holdTimer.current = setTimeout(() => {
                  holdTimer.current = null;
                  longPressed.current = true;
                  addPages(5);
                }, 500);
              }}
              onPointerUp={clearHold}
              onPointerCancel={() => {
                clearHold();
                longPressed.current = false;
              }}
              onPointerLeave={clearHold}
              onContextMenu={(e) => e.preventDefault()}
              className="flex h-12 w-12 touch-manipulation select-none items-center justify-center border border-line font-mono text-[18px] text-parchment [-webkit-touch-callout:none] active:bg-ink-2"
            >
              +
            </button>
          </div>
        </div>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-faint">Hold + for five pages</p>
      </section>

      <section className="flex items-center justify-between px-5 py-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Streak</span>
          <div className="font-serif text-[22px] leading-tight text-parchment">
            {streak} {streak === 1 ? "day" : "days"}
          </div>
        </div>
        <div className="text-right">
          <span className="block font-mono text-[9px] uppercase tracking-[0.08em] text-faint">Yesterday</span>
          <span className="text-[12.5px] leading-snug text-muted">
            {yesterday
              ? `${yesterday} ${yesterday === 1 ? "page" : "pages"} written`
              : "No pages recorded"}
          </span>
        </div>
      </section>

      {progress.queue.length > 0 && (
        <section className="border-t border-line">
          <p className="px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">Research queue</p>
          <ul>
            {progress.queue.map((q) => (
              <li key={q.id} className="flex items-center gap-3 border-t border-line px-5 py-2">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] text-parchment">{q.label}</div>
                  <div className="truncate font-mono text-[9.5px] tracking-[0.04em] text-faint">{q.path}</div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromQueue(q.id)}
                  aria-label={`Remove ${q.label}`}
                  className="flex h-11 w-11 items-center justify-center font-mono text-[11px] text-faint"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
