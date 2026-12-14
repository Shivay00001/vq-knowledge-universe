"use client";

import Link from "next/link";
import { categories, futureDomainList, countBranches, countMicro, totals } from "@/data/categories";
import { volumes } from "@/data/volumes";
import { useProgress, todayPages } from "@/lib/progress";
import { SearchField } from "@/components/SearchField";
import { StatCell, StatStrip } from "@/components/ui";

export default function UniversePage() {
  const { progress } = useProgress();
  const pages = todayPages(progress);
  const doneVolumes = volumes.filter((v) => progress.volumeStatus[v.id] === "done").length;

  return (
    <main className="anim-page">
      <header className="px-5 pt-9 pb-5">
        <h1 className="font-mono text-[11px] uppercase tracking-[0.22em] text-parchment">Knowledge Universe</h1>
        <p className="mt-2 font-serif text-[19px] italic leading-snug text-muted">Impossible Research Book</p>
      </header>

      <StatStrip>
        <StatCell value={totals.domains} label="domains" />
        <StatCell value={(totals.branches + totals.micro).toLocaleString("en-US")} label="branches" />
        <StatCell value={`${doneVolumes} / ${volumes.length}`} label="volumes" />
        <StatCell value={pages} label="pages today" divider={false} />
      </StatStrip>

      <SearchField />

      <div className="px-5 pt-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Domains A–O</h2>
          <span className="font-mono text-[10px] text-faint">{totals.subjects} subjects</span>
        </div>
      </div>

      <ul className="mt-2">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/u/${c.id}`}
              className="flex min-h-[56px] items-center gap-3 border-b border-line px-5 hover:bg-ink-2/60"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-line font-mono text-[12px] text-gold">
                {c.letter}
              </span>
              <span className="flex-1">
                <span className="block font-serif text-[17px] leading-tight text-parchment">{c.name}</span>
                <span className="mt-[2px] block font-mono text-[10px] tracking-[0.06em] text-faint">
                  {countBranches(c)} branches · {countMicro(c)} micro
                </span>
              </span>
              <span aria-hidden="true" className="font-mono text-[12px] text-faint">
                →
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/u/future"
            className="flex min-h-[56px] items-center gap-3 border-b border-line px-5 hover:bg-ink-2/60"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-line font-mono text-[12px] text-faint">
              ·
            </span>
            <span className="flex-1">
              <span className="block font-serif text-[17px] leading-tight text-parchment">Future domains</span>
              <span className="mt-[2px] block font-mono text-[10px] tracking-[0.06em] text-faint">
                {futureDomainList.length} fields not yet shelved
              </span>
            </span>
            <span aria-hidden="true" className="font-mono text-[12px] text-faint">
              →
            </span>
          </Link>
        </li>
      </ul>

      <p className="px-5 pt-6 text-[12.5px] leading-relaxed text-faint">
        {totals.branches} branches and {totals.micro} micro-branches across {totals.subjects} subjects. Counts are
        computed from the shelf data, not typed by hand.
      </p>
    </main>
  );
}
