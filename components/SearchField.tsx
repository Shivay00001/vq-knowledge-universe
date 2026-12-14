"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { indexCounts } from "@/lib/search";

const PLACEHOLDER = `Search ${(indexCounts.branches + indexCounts.micro).toLocaleString("en-US")} branches — 'dopamine'`;

export function SearchField({
  initial = "",
  auto = false,
}: {
  initial?: string;
  auto?: boolean;
}) {
  const [value, setValue] = useState(initial);
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!auto) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const q = value.trim();
      router.replace(q ? `/search?q=${encodeURIComponent(q)}` : "/search", { scroll: false });
    }, 120);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, auto, router]);

  return (
    <div className="sticky top-0 z-30 border-b border-line bg-ink/95 px-5 py-3 backdrop-blur-sm">
      <label className="flex h-11 items-center gap-2 border border-line bg-ink-2/50 px-3">
        <span aria-hidden="true" className="font-mono text-[11px] text-faint">
          ⌕
        </span>
        <span className="sr-only">Search the universe</span>
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !auto) router.push(`/search?q=${encodeURIComponent(value.trim())}`);
          }}
          placeholder={PLACEHOLDER}
          autoComplete="off"
          className="w-full bg-transparent text-[14px] text-parchment placeholder:text-faint focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => setValue("")}
            aria-label="Clear search"
            className="flex h-8 w-8 items-center justify-center font-mono text-[11px] text-faint"
          >
            ✕
          </button>
        )}
      </label>
    </div>
  );
}
