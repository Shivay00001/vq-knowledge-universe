"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Category } from "@/data/categories";
import { useProgress } from "@/lib/progress";
import { Sheet, SheetAction } from "@/components/Sheet";
import { PageHeader } from "@/components/ui";
import { findCategoryNode, noteHref, parseNoteParam, volumeOverviewHref, type NoteTarget } from "@/lib/flow";

type Picked = NoteTarget;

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
  const { addToQueue, progress, setLastNote, setNote } = useProgress();

  // True when the open note added a history entry on top of the domain page.
  const pushedRef = useRef(false);
  const pickedRef = useRef<Picked | null>(null);
  pickedRef.current = picked;
  const notesRef = useRef(progress.notes);
  notesRef.current = progress.notes;

  const showNote = useCallback((node: Picked) => {
    setPicked(node);
    setDraft(notesRef.current[node.id] ?? "");
    setCopied(false);
    setQueued(false);
    setSavedNote(false);
    setLastNote(node);
  }, [setLastNote]);

  const openNode = (node: Picked) => {
    showNote(node);
    const url = noteHref(category.id, node.id);
    if (pickedRef.current) {
      // Switching notes keeps one history entry for the open sheet.
      window.history.replaceState({ kuNote: node.id }, "", url);
    } else {
      window.history.pushState({ kuNote: node.id }, "", url);
      pushedRef.current = true;
    }
  };

  const closeNode = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false;
      window.history.back();
      return;
    }
    setPicked(null);
    window.history.replaceState(null, "", `/u/${category.id}`);
  }, [category.id]);

  // Open a deep-linked note on load and keep the sheet in step with back/forward.
  useEffect(() => {
    const apply = (noteId: string | null, scroll: boolean) => {
      if (!noteId) {
        setPicked(null);
        return;
      }
      const hit = findCategoryNode(category, noteId);
      if (!hit) {
        setPicked(null);
        return;
      }
      setOpen((o) => ({ ...o, [hit.subjectId]: true }));
      showNote(hit.node);
      if (scroll) {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            document.getElementById(`node-${hit.node.id}`)?.scrollIntoView({ block: "center" });
          }),
        );
      }
    };

    const fromUrl = (scroll: boolean) => apply(parseNoteParam(window.location.search), scroll);
    const onPop = () => {
      const noteId = parseNoteParam(window.location.search);
      if (!noteId) pushedRef.current = false;
      fromUrl(false);
    };

    fromUrl(true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [category, showNote]);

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
      <div
        className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="flex items-center gap-3 px-5 py-2">
          <Link
            href="/"
            className="flex h-11 w-11 shrink-0 items-center justify-center font-mono text-[14px] text-faint"
            aria-label="Back to Universe"
          >
            ←
          </Link>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/50 font-mono text-[13px] text-gold">
            {category.letter}
          </span>
          <div className="min-w-0 flex-1">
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
                <span aria-hidden="true" className="w-3 text-right font-mono text-[12px] text-faint">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="border-l border-line ml-5 pb-4 pl-5">
                  {subject.branches.map((branch) => (
                    <div key={branch.id} className="mt-2 first:mt-0">
                      <button
                        type="button"
                        id={`node-${branch.id}`}
                        data-node-id={branch.id}
                        onClick={() =>
                          openNode({
                            id: branch.id,
                            name: branch.name,
                            path: `${category.name} · ${subject.name}`,
                            note: branch.note,
                          })
                        }
                        className="flex min-h-[44px] w-full scroll-mt-24 items-center py-1 text-left text-[15px] leading-snug text-parchment/90"
                      >
                        {branch.name}
                      </button>
                      {branch.note && (
                        <p
                          lang={branch.note.lang}
                          className="note-hi mt-1 max-w-full border-l border-gold/30 pl-3 pr-2 text-muted"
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
                                id={`node-${m.id}`}
                                data-node-id={m.id}
                                onClick={() => openNode({ id: m.id, name: m.name, path: m.path, note: m.note })}
                                className="flex min-h-[44px] w-full scroll-mt-24 items-center py-1 text-left text-[13px] leading-snug text-muted"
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

      <div className="border-t border-line px-5 py-2">
        {volume ? (
          <Link
            href={volumeOverviewHref(volume.id)}
            data-testid="volume-overview-link"
            className="flex min-h-[44px] items-center justify-between gap-3 py-2 text-[13px] leading-snug text-muted"
          >
            <span>
              This domain maps to <span className="text-gold">Volume {volume.number}: {volume.title}</span>
            </span>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-gold">Overview →</span>
          </Link>
        ) : (
          <p className="flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            Not yet mapped to a volume
          </p>
        )}
      </div>

      <Sheet open={!!picked} onClose={closeNode} title={picked?.name}>
        <p className="break-words font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-faint">
          {picked?.path}
        </p>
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
            className="mt-2 flex min-h-[52px] w-full items-center justify-between border border-line px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-parchment active:bg-ink-2"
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
