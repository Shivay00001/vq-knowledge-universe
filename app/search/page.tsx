"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { SearchField } from "@/components/SearchField";
import { Highlight } from "@/components/Highlight";
import { searchAll, totalHits, type HitKind, type MatchField, type MatchedHit } from "@/lib/search";

const groupOrder: { kind: HitKind; title: string }[] = [
  { kind: "domain", title: "Domains" },
  { kind: "branch", title: "Branches" },
  { kind: "micro", title: "Micro-branches" },
  { kind: "volume", title: "Volumes" },
  { kind: "chapter", title: "Chapters" },
];

const kindLabel: Record<HitKind, string> = {
  domain: "Domain",
  branch: "Branch",
  micro: "Sub-field",
  volume: "Volume",
  chapter: "Chapter",
};

const reasonLabel: Record<MatchField, string> = {
  name: "matched in name",
  path: "matched in path",
  note: "matched in Hindi note",
};

function Results({ initial }: { initial: string }) {
  const [query, setQuery] = useState(initial);

  useEffect(() => {
    setQuery(initial);
  }, [initial]);

  const groups = useMemo(() => searchAll(query, 20), [query]);
  const count = totalHits(groups);

  return (
    <>
      <SearchField initial={initial} auto />
      {!query.trim() ? (
        <div className="px-5 py-10">
          <p className="font-serif text-[17px] italic leading-relaxed text-muted">
            Type a word. The search runs over domains, branches, sub-fields, volumes, chapters and the Hindi notes.
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-faint">
            Try “monsoon”, “dopamine” or a Hindi word from a note. Tap a result to open that note.
          </p>
        </div>
      ) : count === 0 ? (
        <div className="px-5 py-10" data-testid="search-empty">
          <p className="font-serif text-[17px] italic leading-relaxed text-muted">
            Nothing under “{query.trim()}”. Try a broader word, or clear the field and start again.
          </p>
        </div>
      ) : (
        <div className="pb-8">
          <p className="px-5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            {count} results for “{query.trim()}”
          </p>
          {groupOrder.map(({ kind, title }) => {
            const hits = groups[kind];
            if (!hits.length) return null;
            return (
              <section key={kind} className="mt-2">
                <h2 className="border-y border-line bg-ink-2/40 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                  {title} <span className="text-line">/</span> {hits.length}
                </h2>
                <ul>
                  {hits.map((hit: MatchedHit) => (
                    <li key={hit.id}>
                      <Link
                        href={hit.href}
                        data-testid="search-hit"
                        data-matched={hit.matched}
                        className="flex min-h-[56px] flex-col justify-center border-b border-line px-5 py-2 hover:bg-ink-2/50"
                      >
                        <span className="break-words text-[15px] leading-snug text-parchment">
                          <Highlight text={hit.label} query={query} />
                        </span>
                        <span className="mt-[2px] break-words font-mono text-[10px] tracking-[0.06em] text-faint">
                          <Highlight text={hit.path} query={query} />
                        </span>
                        {hit.matched === "note" && hit.note && (
                          <span
                            lang="hi"
                            className="note-hi mt-1 line-clamp-2 break-words text-[13.5px] leading-relaxed text-muted"
                          >
                            <Highlight text={hit.note} query={query} />
                          </span>
                        )}
                        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.06em] text-faint">
                          {kindLabel[hit.kind]} · {reasonLabel[hit.matched]}
                          {hit.hasNote ? " · has Hindi note" : ""}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}

function SearchInner() {
  const params = useSearchParams();
  return <Results initial={params.get("q") ?? ""} />;
}

export default function SearchPage() {
  return (
    <main className="anim-page">
      <header className="px-5 pt-8 pb-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Global search</div>
        <h1 className="mt-2 font-serif text-[26px] font-semibold leading-tight">Find the branch</h1>
      </header>
      <Suspense fallback={<div className="px-5 py-8 font-mono text-[11px] text-faint">Searching…</div>}>
        <SearchInner />
      </Suspense>
    </main>
  );
}
