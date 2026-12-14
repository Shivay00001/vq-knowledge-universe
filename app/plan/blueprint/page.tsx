"use client";

import { useState } from "react";
import { chapterBlueprint, macroSteps, microSteps, type Step } from "@/data/frameworks";
import { PlanNav } from "@/components/PlanNav";
import { PageHeader } from "@/components/ui";

function Block({ title, note, steps, copyId }: { title: string; note: string; steps: Step[]; copyId: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fullPrompt = steps
    .map((s, i) => `${i + 1}. ${s.title}\nInstruction: ${s.instruction}${s.prompt ? `\nPrompt: ${s.prompt}` : ""}`)
    .join("\n\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${fullPrompt}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="mt-6">
      <div className="border-y border-line bg-ink-2/40 px-5 py-3">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-[17px] text-parchment">{title}</h2>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">{copyId}</span>
        </div>
        <p className="mt-1 text-[12.5px] leading-snug text-muted">{note}</p>
      </div>
      <ol>
        {steps.map((s, i) => {
          const open_ = open === s.id;
          return (
            <li key={s.id} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open_}
                onClick={() => setOpen(open_ ? null : s.id)}
                className="flex min-h-[48px] w-full items-center gap-3 px-5 py-2 text-left"
              >
                <span className="w-6 shrink-0 font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[14.5px] text-parchment">{s.title}</span>
                <span aria-hidden="true" className="font-mono text-[11px] text-faint">
                  {open_ ? "−" : "+"}
                </span>
              </button>
              {open_ && (
                <div className="px-5 pb-3 pl-14">
                  <p className="text-[13px] leading-relaxed text-muted">{s.instruction}</p>
                  {s.prompt && <p className="mt-2 font-mono text-[11px] leading-relaxed text-faint">{s.prompt}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="px-5 pt-3">
        <button
          type="button"
          onClick={copy}
          className="min-h-[40px] border border-line px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-parchment"
        >
          {copied ? "Copied" : "Copy full block as a prompt"}
        </button>
      </div>
    </section>
  );
}

export default function BlueprintPage() {
  return (
    <main className="anim-page">
      <PageHeader eyebrow="Plan" title="Blueprint" subtitle="Three frameworks: one book, one chapter, one argument." />
      <PlanNav active="blueprint" />
      <Block
        title="Macro framework"
        note="12 steps for every subject book, in order."
        steps={macroSteps}
        copyId="12 steps"
      />
      <Block
        title="Micro framework"
        note="12 steps for every chapter. This is the daily unit."
        steps={microSteps}
        copyId="12 steps"
      />
      <Block
        title="Chapter blueprint"
        note="14 parts that every chapter must contain."
        steps={chapterBlueprint}
        copyId="14 parts"
      />
      <p className="px-5 py-8 text-[12px] leading-relaxed text-faint">
        Citations are verified before publication. A step is not done because a draft exists; it is done when the
        evidence behind it is checked.
      </p>
    </main>
  );
}
