"use client";

import Link from "next/link";
import { useState } from "react";
import { microSteps, pipelineSteps } from "@/data/frameworks";
import type { Volume } from "@/data/volumes";
import { groupName } from "@/data/volumes";
import { chapterKey, useProgress } from "@/lib/progress";
import { Bar, CheckRow, PageHeader } from "@/components/ui";

export function RunView({ volume, chapter }: { volume: Volume; chapter: number }) {
  const { progress, createRun, toggleRunStep, toggleChapterStep } = useProgress();
  const run = progress.runs.find((r) => r.volumeId === volume.id && r.chapter === chapter);
  const [copied, setCopied] = useState<string | null>(null);
  const part = volume.parts.find((p) => p.chapters.includes(volume.chapters[chapter - 1]));
  const microDone = progress.chapterSteps[chapterKey(volume.id, chapter)] ?? [];

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <main className="anim-page">
      <PageHeader
        back={{ href: `/v/${volume.id}`, label: `Volume ${volume.number}` }}
        eyebrow={`Volume ${volume.number} · Chapter ${chapter}${part ? ` · ${part.title}` : ""}`}
        title={volume.chapters[chapter - 1]}
        subtitle={groupName(volume.group)}
      />

      {!run ? (
        <div className="border-y border-line px-5 py-5">
          <p className="text-[14px] leading-relaxed text-muted">
            This chapter has no run yet. A run holds the 9 pipeline stages for this chapter.
          </p>
          <button
            type="button"
            onClick={() => createRun(volume.id, chapter)}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center border border-gold bg-gold/10 font-mono text-[11px] uppercase tracking-[0.12em] text-gold"
          >
            Start this run
          </button>
        </div>
      ) : (
        <>
          <section className="border-y border-line px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Pipeline stages</span>
              <span className="font-mono text-[11px] text-parchment">{run.steps.length} / 9</span>
            </div>
            <div className="mt-3">
              <Bar value={run.steps.length} total={pipelineSteps.length} />
            </div>
          </section>

          <p className="border-l-2 border-gold ml-5 mt-5 pl-4 text-[13px] leading-relaxed text-parchment">
            AI writes the structure and the plain-language explanation. You verify every citation. No fake DOIs, ever.
          </p>

          <ol className="mt-4 border-t border-line">
            {pipelineSteps.map((s, i) => (
              <li key={s.id}>
                <CheckRow
                  index={i + 1}
                  title={s.title}
                  note={s.instruction}
                  checked={run.steps.includes(s.id)}
                  onToggle={() => toggleRunStep(run.id, s.id)}
                  last={i === pipelineSteps.length - 1}
                />
                <div className="flex justify-end border-b border-line px-5 pb-2">
                  <button
                    type="button"
                    onClick={() => copy(s.id, s.prompt)}
                    className="min-h-[44px] px-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint"
                  >
                    {copied === s.id ? "Copied" : "Copy prompt"}
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      <section className="mt-6 border-t border-line">
        <h2 className="px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          Micro framework · {microDone.length}/12
        </h2>
        <ul>
          {microSteps.map((s, i) => (
            <li key={s.id} className="border-b border-line last:border-b-0">
              <CheckRow
                index={i + 1}
                title={s.title}
                checked={microDone.includes(s.id)}
                onToggle={() => toggleChapterStep(volume.id, chapter, s.id)}
                last={i === microSteps.length - 1}
              />
            </li>
          ))}
        </ul>
      </section>

      <p className="px-5 py-6">
        <Link
          href="/today"
          className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-gold underline decoration-gold/30 underline-offset-4"
        >
          Back to today
        </Link>
      </p>
    </main>
  );
}
