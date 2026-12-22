"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { indexCounts } from "@/lib/search";
import { searchHref } from "@/lib/flow";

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

  // Keep the field in step with back/forward navigation on the search page.
  useEffect(() => {
    setValue(initial);
  }, [initial]);

  useEffect(() => {
    if (!auto) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      router.replace(searchHref(value), { scroll: false });
    }, 120);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, auto, router]);

  return (
    <div
      className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-sm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="px-5 py-2">
        <div className="flex min-h-[48px] items-center gap-2 border border-line bg-ink-2/50 pl-3 pr-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-[14px] w-[14px] shrink-0 text-faint"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5 14 14" strokeLinecap="round" />
          </svg>
          <label htmlFor="ku-search" className="sr-only">
            Search the universe
          </label>
          <input
            id="ku-search"
            type="search"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !auto) router.push(searchHref(value));
            }}
            placeholder={PLACEHOLDER}
            autoComplete="off"
            className="h-11 w-full min-w-0 bg-transparent text-[14px] text-parchment placeholder:text-faint focus:outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={() => setValue("")}
              aria-label="Clear search"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-faint"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-[12px] w-[12px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
