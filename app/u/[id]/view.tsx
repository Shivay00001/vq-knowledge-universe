"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/data/categories";
import { useProgress } from "@/lib/progress";
import { Sheet, SheetAction } from "@/components/Sheet";
import { PageHeader } from "@/components/ui";

type Picked = { id: string; name: string; path: string; note?: { text: string; lang: "hi" } };

export function CategoryView({
  category,
  volume,
}: {
  category: Category;
  volume?: { id: string; number: number; title: string };
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(category.subjects.slice(0, 2).map((s) => [s.id, true])),
  );
  const [picked, setPicked] = useState<Picked | null>(null);
  const [copied, setCopied] = useState(false);
  const [queued, setQueued] = useState(false);
  const [draft, setDraft] = useState("");
  const [savedNote, setSavedNote] = useState(false);
  const { addToQueue, progress, setNote } = useProgress();

  const openNode = (node: Picked) => {
    setPicked(node);
    setDraft(progress.notes[node.id] ?? "");
    setCopied(false);
    setQueued(false);
    setSavedNote(false);
  };

  const query = picked
    ? `"${picked.name}" — ${picked.path}. Find peer-reviewed sources with title, authors, year and DOI. Mark anything you cannot confirm as unverified.`
    : "";

  const copy = async () => {
    if (!picked) return;
    try {
      await navigator.clipboard.writeText(query);
      setCopied(true);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = query;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        setCopied(false);
      }
      document.body.removeChild(ta);
    }
  };

  return (
    <main className="anim-page">
      <div className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm">
        <div className="flex items-center gap-3 px-5 py-3">
          <Link href="/" className="font-mono text-[11px] text-faint" aria-label="Back to Universe">
            ←
          </Link>
          <span className="flex h-8 w-8 items-center justify-center border border-gold/50 font-mono text-[13px] text-gold">
            {category.letter}
          </span>
          <div className="flex-1">
            <h1 className="font-serif text-[20px] font-semibold leading-tight text-parchment">{category.name}</h1>
            <p className="mt-[1px] text-[12px] leading-tight text-muted">{category.blurb}</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-4 pb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          {category.subjects.length} subjects · {category.subjects.reduce((n, s) => n + s.branches.length, 0)} branches
        </p>
      </div>

      <div className="pb-4">
        {category.subjects.map((subject) => {
          const isOpen = !!open[subject.id];
          const microCount = subject.branches.reduce((n, b) => n + b.micro.length, 0);
          return (
            <section key={subject.id} className="border-t border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => ({ ...o, [subject.id]: !o[subject.id] }))}
                className="flex min-h-[56px] w-full items-center gap-3 px-5 py-3 text-left"
              >
                <span className="flex-1 font-serif text-[16px] font-semibold leading-tight text-parchment">
                  {subject.name}
                </span>
                <span className="font-mono text-[10px] text-faint">
                  {subject.branches.length}
                  {microCount ? ` · ${microCount}` : ""}
                </span>
                <span aria-hidden="true" className="w-3 font-mono text-[12px] text-faint">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="border-l border-line ml-5 pb-4 pl-5">
                  {subject.branches.map((branch) => (
                    <div key={branch.id} className="mt-2 first:mt-0">
                      <button
                        type="button"
                        onClick={() =>
                          openNode({
                            id: branch.id,
                            name: branch.name,
                            path: `${category.name} · ${subject.name}`,
                            note: branch.note,
                          })
                        }
                        className="min-h-[32px] text-left text-[15px] leading-snug text-parchment/90"
                      >
                        {branch.name}
                      </button>
                      {branch.note && (
                        <p
                          lang={branch.note.lang}
                          className="note-hi mt-1 border-l border-gold/30 pl-3 pr-4 text-muted"
                        >
                          {branch.note.text}
                        </p>
                      )}
                      {branch.micro.length > 0 && (
                        <ul className="mt-1 ml-1 border-l border-line pl-4">
                          {branch.micro.map((m) => (
                            <li key={m.id}>
                              <button
                                type="button"
                                onClick={() => openNode({ id: m.id, name: m.name, path: m.path, note: m.note })}
                                className="min-h-[32px] py-[3px] text-left text-[13px] leading-snug text-muted"
                              >
                                {m.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <p className="border-t border-line px-5 py-5 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
        {volume ? (
          <>
            This domain maps to{" "}
            <Link href={`/v/${volume.id}`} className="text-gold">
              Volume {volume.number}: {volume.title}
            </Link>
          </>
        ) : (
          "Not yet mapped to a volume"
        )}
      </p>

      <Sheet open={!!picked} onClose={() => setPicked(null)} title={picked?.name}>
        <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-faint">{picked?.path}</p>
        {picked?.note && (
          <div className="mt-4 border-l-2 border-gold/40 pl-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint">Hindi note</p>
            <p lang={picked.note.lang} className="note-hi mt-1 text-parchment/95">
              {picked.note.text}
            </p>
          </div>
        )}
        <div className="mt-4 border-t border-line pt-4">
          <label
            htmlFor="node-note"
            className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint"
          >
            Your note
          </label>
          <textarea
            id="node-note"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setSavedNote(false);
            }}
            rows={3}
            placeholder="One line to remember this branch."
            className="mt-2 w-full resize-none border border-line bg-ink-2/40 p-2 text-[14px] leading-snug text-parchment placeholder:text-faint focus:border-gold/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              if (!picked) return;
              setNote(picked.id, draft);
              setSavedNote(true);
            }}
            className="mt-2 flex min-h-[40px] w-full items-center justify-between border border-line px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-parchment active:bg-ink-2"
          >
            <span>{savedNote ? "Note saved" : "Save note"}</span>
            <span aria-hidden="true" className="text-gold">
              {savedNote ? "✓" : "↓"}
            </span>
          </button>
        </div>

        <div className="mt-4">
          <SheetAction
            onClick={() => {
              if (picked) addToQueue(picked.name, picked.path);
              setQueued(true);
            }}
          >
            <span>{queued ? "Added to today's queue" : "Add to today's queue"}</span>
            <span aria-hidden="true" className="font-mono text-[11px] text-gold">
              {queued ? "✓" : "+"}
            </span>
          </SheetAction>
          <SheetAction onClick={copy}>
            <span>{copied ? "Copied" : "Copy as research query"}</span>
            <span aria-hidden="true" className="font-mono text-[11px] text-faint">
              →
            </span>
          </SheetAction>
        </div>
      </Sheet>
    </main>
  );
}

export function FutureView({ domains }: { domains: { name: string; purpose: string }[] }) {
  return (
    <main className="anim-page">
      <PageHeader
        back={{ href: "/", label: "Universe" }}
        eyebrow="Unshelved"
        title="Future domains"
        subtitle="35 fields the project will need. None has a volume yet."
      />
      <div className="px-5 pb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{domains.length} domains</p>
      </div>
      <ol>
        {domains.map((d, i) => (
          <li key={d.name} className="flex gap-3 border-t border-line px-5 py-3">
            <span className="mt-[3px] w-6 shrink-0 font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div className="font-serif text-[16px] leading-tight text-parchment">{d.name}</div>
              <p className="mt-1 text-[13px] leading-snug text-muted">{d.purpose}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
