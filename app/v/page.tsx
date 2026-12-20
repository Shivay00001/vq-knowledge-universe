"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { groups, volumes, volumesInGroup } from "@/data/volumes";
import { useProgress, chaptersDone, type VolumeStatus } from "@/lib/progress";
import { Pill, statusLabels } from "@/components/ui";

const order: VolumeStatus[] = ["none", "researching", "drafting", "done"];

export default function VolumesPage() {
  const { progress, setStatus } = useProgress();
  const [sort, setSort] = useState<"number" | "status">("number");

  const byGroup = useMemo(() => {
    return groups.map((g) => {
      const list = volumesInGroup(g.id);
      const sorted =
        sort === "number"
          ? list
          : [...list].sort(
              (a, b) =>
                order.indexOf(progress.volumeStatus[a.id] ?? "none") -
                order.indexOf(progress.volumeStatus[b.id] ?? "none"),
            );
      return { ...g, list: sorted, count: list.length };
    });
  }, [sort, progress.volumeStatus]);

  const done = volumes.filter((v) => progress.volumeStatus[v.id] === "done").length;

  return (
    <main className="anim-page">
      <header className="px-5 pt-9 pb-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">The shelf</div>
        <h1 className="mt-2 font-serif text-[30px] font-semibold leading-tight">40 Volumes</h1>
        <p className="mt-1 font-serif text-[15px] italic text-muted">
          {done} done · {volumes.length} total
        </p>
      </header>

      <div className="flex items-center justify-between border-y border-line px-5 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Sort</span>
        <div className="flex gap-1">
          {(["number", "status"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSort(k)}
              aria-pressed={sort === k}
              className={`min-h-[44px] px-3 font-mono text-[10px] uppercase tracking-[0.08em] ${
                sort === k ? "text-gold" : "text-faint"
              }`}
            >
              {k === "number" ? "by number" : "by status"}
            </button>
          ))}
        </div>
      </div>

      {byGroup.map((g) => (
        <section key={g.id}>
          <h2 className="flex items-baseline justify-between border-b border-line bg-ink-2/40 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            <span>
              <span className="text-gold">{g.id}</span> · {g.name}
            </span>
            <span>{g.count}</span>
          </h2>
          <ul>
            {g.list.map((v) => {
              const status = progress.volumeStatus[v.id] ?? "none";
              const current = progress.currentVolumeId === v.id;
              const doneCh = chaptersDone(progress, v.id, v.chapters.length);
              return (
                <li key={v.id} className="border-b border-line">
                  <div
                    className={`flex min-h-[60px] items-center gap-3 px-5 ${
                      current ? "border-l-2 border-l-gold pl-[18px]" : ""
                    }`}
                  >
                    <Link href={`/v/${v.id}`} className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3">
                      <span className="w-9 shrink-0 font-mono text-[12px] text-faint">
                        {String(v.number).padStart(3, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-[16px] leading-tight text-parchment">{v.title}</span>
                        <span className="mt-[1px] block font-mono text-[9.5px] tracking-[0.06em] text-faint">
                          {doneCh}/{v.chapters.length} chapters
                          {current && <span className="text-gold"> · current</span>}
                        </span>
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setStatus(v.id, order[(order.indexOf(status) + 1) % order.length])
                      }
                      aria-label={`Status of ${v.title}: ${statusLabels[status]}. Tap to change.`}
                      className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-end py-2"
                    >
                      <Pill tone={status}>{statusLabels[status]}</Pill>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <p className="px-5 py-6 text-[12px] leading-relaxed text-faint">
        Tap a status to move it: not started → researching → drafting → done. Saved on this device.
      </p>
    </main>
  );
}
