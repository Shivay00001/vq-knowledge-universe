import Link from "next/link";
import { chapterBlueprint, macroSteps, microSteps, timelinePhases } from "@/data/frameworks";
import { volumes, totalChapters } from "@/data/volumes";
import { PageHeader, SectionHeader } from "@/components/ui";

const sections = [
  {
    href: "/plan/blueprint",
    title: "Blueprint",
    meta: `${macroSteps.length} macro · ${microSteps.length} micro · ${chapterBlueprint.length} chapter parts`,
    body: "The writing frameworks, step by step, with a copyable prompt for each block.",
  },
  {
    href: "/plan/timeline",
    title: "Timeline",
    meta: `${timelinePhases.length} phases · 3–5 years`,
    body: "Dates computed from your start date. Phase sizes follow the real durations.",
  },
  {
    href: "/plan/settings",
    title: "Settings",
    meta: "start date · reset",
    body: "Change the start date or clear local progress.",
  },
];

export default function PlanPage() {
  return (
    <main className="anim-page">
      <PageHeader eyebrow="The long run" title="Plan" subtitle="A 40-volume project needs a clock, not motivation." />

      <div className="px-5">
        <SectionHeader>Contents</SectionHeader>
      </div>
      <ul className="mt-2">
        {sections.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="flex min-h-[64px] flex-col justify-center border-b border-line px-5 py-3">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-[18px] text-parchment">{s.title}</span>
                <span aria-hidden="true" className="font-mono text-[11px] text-faint">
                  →
                </span>
              </span>
              <span className="mt-[2px] font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint">{s.meta}</span>
              <span className="mt-1 text-[13px] leading-snug text-muted">{s.body}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="px-5 py-7">
        <p className="text-[13px] leading-relaxed text-faint">
          {volumes.length} volumes · {totalChapters} chapters · {macroSteps.length + microSteps.length + chapterBlueprint.length} framework
          steps. Nothing here is uploaded anywhere; every tick stays on this device.
        </p>
      </div>
    </main>
  );
}
