"use client";

import { useState } from "react";
import { useProgress } from "@/lib/progress";
import { PlanNav } from "@/components/PlanNav";
import { PageHeader } from "@/components/ui";

export default function SettingsPage() {
  const { progress, setStartDate, reset } = useProgress();
  const [confirming, setConfirming] = useState(false);

  return (
    <main className="anim-page">
      <PageHeader eyebrow="Plan" title="Settings" subtitle="Local only. Nothing leaves this device." />
      <PlanNav active="settings" />

      <section className="mt-6 px-5">
        <label htmlFor="start" className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          Start date
        </label>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          All phase dates are computed from this day.
        </p>
        <input
          id="start"
          type="date"
          value={progress.startDate}
          onChange={(e) => e.target.value && setStartDate(e.target.value)}
          className="mt-3 h-12 w-full border border-line bg-ink-2/40 px-3 font-mono text-[14px] text-parchment"
        />
      </section>

      <section className="mt-8 border-t border-line px-5 py-5">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">Reset progress</h2>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          Clears statuses, ticks, pages, runs and the streak on this device. Cannot be undone.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setConfirming(false);
                }}
                className="min-h-[44px] border border-[#c08a3e] px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#c08a3e]"
              >
                Yes, reset everything
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="min-h-[44px] border border-line px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="min-h-[44px] border border-line px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
            >
              Reset progress
            </button>
          )}
        </div>
      </section>

      <section className="border-t border-line px-5 py-5">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">About</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
          Knowledge Universe is the working cockpit for a 40-volume, 105-book research project. It holds the map, the
          shelf, the frameworks and the daily desk. It does not write for you and it does not invent sources: the
          structure and plain-language explanation can be drafted with AI, but every citation is checked by hand.
        </p>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
          Progress is saved in this browser under the key <span className="font-mono text-[12px] text-parchment">ku.v1</span>.
          Clearing site data removes it.
        </p>
      </section>
    </main>
  );
}
