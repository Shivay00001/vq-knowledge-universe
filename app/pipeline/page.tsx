"use client";

import Link from "next/link";
import { useState } from "react";
import { pipelineBanner, pipelineSteps } from "@/data/frameworks";
import { volumes, getVolume } from "@/data/volumes";
import { useProgress } from "@/lib/progress";
import { Sheet } from "@/components/Sheet";
import { PageHeader, ProgressPips } from "@/components/ui";

export default function PipelinePage() {
  const { progress, createRun, removeRun } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [picker, setPicker] = useState(false);
  const [volumeId, setVolumeId] = useState(progress.currentVolumeId);
  const [chapter, setChapter] = useState(1);
  const [copied, setCopied] = useState<string | null>(null);

  const volume = getVolume(volumeId) ?? volumes[0];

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
      <PageHeader eyebrow="The machine" title="Pipeline" />

      <section className="mx-5 border-l-2 border-gold pl-4">
        <p className="text-[14px] leading-relaxed text-parchment">{pipelineBanner}</p>
      </section>

      <div className="mt-6 flex items-center justify-between border-y border-line px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Chapter pipeline</span>
        <button
          type="button"
          onClick={() => setPicker(true)}
          className="min-h-[44px] border border-gold/60 px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-gold"
        >
          Run a chapter
        </button>
      </div>

      <ol className="relative px-5">
        <span aria-hidden="true" className="absolute left-[38px] top-2 bottom-2 w-px bg-line" />
        {pipelineSteps.map((s, i) => {
          const expanded = open === s.id;
          return (
            <li key={s.id} className="relative">
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : s.id)}
                aria-expanded={expanded}
                className="flex min-h-[56px] w-full items-center gap-4 text-left"
              >
                <span className="z-10 flex h-7 w-7 shrink-0 items-center justify-center border border-line bg-ink font-mono text-[10px] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 border-b border-line py-4 font-serif text-[16px] leading-tight text-parchment">
                  {s.title}
                </span>
                <span aria-hidden="true" className="font-mono text-[11px] text-faint">
                  {expanded ? "−" : "+"}
                </span>
              </button>
              {expanded && (
                <div className="pb-4 pl-11 pr-1">
                  <p className="text-[13.5px] leading-relaxed text-muted">{s.instruction}</p>
                  <button
                    type="button"
                    onClick={() => copy(s.id, s.prompt)}
                    className="mt-3 min-h-[44px] border border-line px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-parchment"
                  >
                    {copied === s.id ? "Copied" : "Copy prompt"}
                  </button>
                  <p className="mt-2 text-[12px] leading-relaxed text-faint">{s.prompt}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <section className="mt-6 border-t border-line">
        <h2 className="px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          Active runs · {progress.runs.length}
        </h2>
        {progress.runs.length === 0 ? (
          <p className="px-5 py-6 font-serif text-[16px] italic leading-relaxed text-muted">
            No runs yet. Pick a volume and a chapter to begin.
          </p>
        ) : (
          <ul>
            {progress.runs.map((run) => {
              const v = getVolume(run.volumeId);
              return (
                <li key={run.id} className="flex items-center gap-3 border-t border-line px-5 py-3">
                  <Link href={`/pipeline/${run.volumeId}/${run.chapter}`} className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center">
                    <div className="truncate text-[14.5px] text-parchment">
                      {v ? `Vol. ${v.number} · ` : ""}
                      {v?.chapters[run.chapter - 1] ?? `Chapter ${run.chapter}`}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <ProgressPips done={run.steps.length} total={9} />
                      <span className="font-mono text-[9.5px] text-faint">{run.steps.length}/9</span>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeRun(run.id)}
                    aria-label="Remove run"
                    className="flex h-11 w-11 items-center justify-center font-mono text-[11px] text-faint"
                  >
                    ✕
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <Sheet open={picker} onClose={() => setPicker(false)} title="Run a chapter">
        <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Volume</label>
        <select
          value={volumeId}
          onChange={(e) => {
            setVolumeId(e.target.value);
            setChapter(1);
          }}
          className="mt-2 h-11 w-full border border-line bg-ink px-2 text-[14px] text-parchment"
        >
          {volumes.map((v) => (
            <option key={v.id} value={v.id}>
              {String(v.number).padStart(3, "0")} — {v.title}
            </option>
          ))}
        </select>

        <label className="mt-4 block font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Chapter</label>
        <select
          value={chapter}
          onChange={(e) => setChapter(Number(e.target.value))}
          className="mt-2 h-11 w-full border border-line bg-ink px-2 text-[14px] text-parchment"
        >
          {volume.chapters.map((c, i) => (
            <option key={`${volume.id}-${i}`} value={i + 1}>
              {String(i + 1).padStart(2, "0")} — {c}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            createRun(volume.id, chapter);
            setPicker(false);
          }}
          className="mt-6 flex min-h-[48px] w-full items-center justify-center border border-gold bg-gold/10 font-mono text-[11px] uppercase tracking-[0.12em] text-gold"
        >
          Create run with 9 stages
        </button>
      </Sheet>
    </main>
  );
}
