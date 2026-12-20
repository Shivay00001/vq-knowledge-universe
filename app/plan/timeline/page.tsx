"use client";

import { timelinePhases } from "@/data/frameworks";
import { useProgress } from "@/lib/progress";
import { addDays, dayKey, daysBetween, shortDate } from "@/lib/dates";
import { PlanNav } from "@/components/PlanNav";
import { PageHeader } from "@/components/ui";

const ONGOING_DAYS = 120;

export default function TimelinePage() {
  const { progress, togglePhase } = useProgress();
  const start = progress.startDate;

  let running = 0;
  const blocks = timelinePhases.map((p) => {
    const days = p.days ?? ONGOING_DAYS;
    const block = {
      ...p,
      days,
      ongoing: p.days === null,
      from: addDays(start, running),
      to: addDays(start, running + days),
      offset: running,
    };
    running += days;
    return block;
  });
  const totalDays = running;
  const elapsed = daysBetween(start, dayKey());
  const todayPct = Math.min(100, Math.max(0, (elapsed / totalDays) * 100));
  const active = blocks.findLast((b) => b.offset <= elapsed) ?? blocks[0];

  return (
    <main className="anim-page">
      <PageHeader eyebrow="Plan" title="Timeline" subtitle="Dated from your start date, not from a template." />
      <PlanNav active="timeline" />

      <div className="flex items-baseline justify-between px-5 pt-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          Day {Math.max(0, elapsed)} · {shortDate(start)} start
        </span>
        <span className="font-mono text-[10px] text-gold">{totalDays} days planned</span>
      </div>

      <div className="mt-3 overflow-x-auto no-scrollbar pb-1">
        <div className="relative mx-5 min-w-[560px] border-y border-line py-4">
          <div className="flex h-16">
            {blocks.map((b, i) => (
              <div
                key={b.id}
                className="relative shrink-0 overflow-hidden border-l border-line"
                style={{ width: `${(b.days / totalDays) * 100}%`, minWidth: 30 }}
              >
                <div className={`h-full px-1 pt-1 ${i % 2 ? "bg-ink-2/40" : "bg-ink-2/20"}`}>
                  <span className="font-mono text-[9px] text-faint">0{i + 1}</span>
                  <div className="mt-1 whitespace-nowrap font-mono text-[9px] leading-tight text-muted">
                    {b.days}d
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-1" style={{ left: `${todayPct}%` }}>
            <span className="absolute inset-y-0 w-px bg-gold" aria-hidden="true" />
            <span className="absolute -top-3 left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-gold" aria-hidden="true" />
          </div>
        </div>
      </div>

      <p className="px-5 pt-2 font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint">
        Scroll the track sideways · phase 3 overlaps phase 2
      </p>

      <ol className="mt-4 border-t border-line">
        {blocks.map((b, i) => (
          <li key={b.id} className="flex gap-3 border-b border-line px-5 py-3">
            <button
              type="button"
              role="checkbox"
              aria-checked={!!progress.phaseDone[b.id]}
              aria-label={`Mark ${b.name} done`}
              onClick={() => togglePhase(b.id)}
              className="-m-3 flex h-11 w-11 shrink-0 items-center justify-center"
            >
              <span
                className={`flex h-[18px] w-[18px] items-center justify-center border font-mono text-[11px] ${
                  progress.phaseDone[b.id] ? "border-gold text-gold" : "border-faint text-transparent"
                }`}
                aria-hidden="true"
              >
                ✓
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-[16px] leading-tight text-parchment">
                  {i + 1}. {b.name}
                </span>
              </div>
              <div className="mt-[2px] font-mono text-[9.5px] uppercase tracking-[0.05em] text-faint">
                {shortDate(b.from)} — {b.ongoing ? "ongoing" : shortDate(b.to)}
                {b.overlap ? ` · ${b.overlap}` : ""}
              </div>
              <p className="mt-1 text-[13px] leading-snug text-muted">{b.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="px-5 py-6 text-[12.5px] leading-relaxed text-faint">
        {active ? `You are in phase ${blocks.indexOf(active) + 1}. ` : ""}
        This is a 3–5 year ultra-marathon. The plan makes it survivable, not short.
      </p>
    </main>
  );
}
