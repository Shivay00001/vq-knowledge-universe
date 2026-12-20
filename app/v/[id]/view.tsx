"use client";

import Link from "next/link";
import type { Volume } from "@/data/volumes";
import { groupName } from "@/data/volumes";
import { chapterKey, chaptersDone, useProgress, type VolumeStatus } from "@/lib/progress";
import { Bar, Pill, ProgressPips, statusLabels } from "@/components/ui";

const statuses: VolumeStatus[] = ["none", "researching", "drafting", "done"];

export function VolumeView({ volume }: { volume: Volume }) {
  const { progress, setStatus, setCurrentVolume } = useProgress();
  const status = progress.volumeStatus[volume.id] ?? "none";
  const done = chaptersDone(progress, volume.id, volume.chapters.length);
  const isCurrent = progress.currentVolumeId === volume.id;

  let counter = 0;

  return (
    <main className="anim-page">
      <header className="px-5 pt-8 pb-5">
        <div className="flex items-center justify-between">
          <Link href="/v" className="inline-flex h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            <span aria-hidden="true">←</span> Shelf
          </Link>
          <a
            href="#overview"
            className="inline-flex h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-gold"
          >
            Overview <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="mt-1 flex items-baseline gap-3">
          <span className="font-mono text-[13px] text-gold">{String(volume.number).padStart(3, "0")}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            Group {volume.group} · {groupName(volume.group)}
          </span>
        </div>
        <h1 className="mt-2 font-serif text-[28px] font-semibold leading-[1.12]">{volume.title}</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{volume.blurb}</p>
        <div id="overview" className="mt-4 scroll-mt-4 border-l border-gold/30 pl-3 pr-2" data-testid="volume-overview">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">Overview</p>
          <p className="mt-1 text-[14px] leading-relaxed text-parchment/90">{volume.overview.en}</p>
          <p lang="hi" className="note-hi mt-2 text-[14px] leading-relaxed text-parchment/95 px-0 py-0">
            {volume.overview.hi}
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Pill tone={status}>{statusLabels[status]}</Pill>
          {isCurrent ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-gold">current volume</span>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentVolume(volume.id)}
              className="inline-flex min-h-[44px] items-center px-1 font-mono text-[10px] uppercase tracking-[0.08em] text-faint underline decoration-line underline-offset-4 hover:text-parchment"
            >
              Set as current
            </button>
          )}
        </div>
      </header>

      <section className="border-y border-line px-5 py-4">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Build progress</span>
          <span className="font-mono text-[11px] text-parchment">
            {done} / {volume.chapters.length} chapters
          </span>
        </div>
        <div className="mt-3">
          <Bar value={done} total={volume.chapters.length} />
        </div>
        <div className="mt-4 flex flex-wrap gap-1">
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(volume.id, s)}
              aria-pressed={status === s}
              className={`min-h-[44px] border px-3 font-mono text-[9.5px] uppercase tracking-[0.08em] ${
                status === s ? "border-gold text-gold" : "border-line text-faint"
              }`}
            >
              {statusLabels[s]}
            </button>
          ))}
        </div>
      </section>

      <div className="pt-5">
        <p className="px-5 pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          {volume.parts.length > 1 ? `${volume.parts.length} parts · ` : ""}
          {volume.chapters.length} chapters
        </p>

        {volume.parts.map((part) => (
          <section key={part.title}>
            <h2 className="border-y border-line bg-ink-2/40 px-5 py-2 font-serif text-[13px] uppercase tracking-[0.1em] text-muted">
              {part.title}
            </h2>
            <ul>
              {part.chapters.map((title) => {
                counter += 1;
                const n = counter;
                const steps = progress.chapterSteps[chapterKey(volume.id, n)] ?? [];
                return (
                  <li key={`${part.title}-${n}`} id={`ch-${n}`} className="scroll-mt-4">
                    <Link
                      href={`/pipeline/${volume.id}/${n}`}
                      className="flex min-h-[52px] items-center gap-3 border-b border-line px-5 py-2 hover:bg-ink-2/50"
                    >
                      <span className="w-6 shrink-0 font-mono text-[10px] text-faint">{String(n).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1 text-[14.5px] leading-snug text-parchment">{title}</span>
                      <ProgressPips done={steps.length} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
