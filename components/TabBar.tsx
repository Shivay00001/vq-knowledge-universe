"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Universe" },
  { href: "/v", label: "Volumes" },
  { href: "/today", label: "Today" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/plan", label: "Plan" },
];

export function TabBar() {
  const pathname = usePathname() || "/";

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 backdrop-blur-sm"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex w-full max-w-page">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" || pathname.startsWith("/u/") || pathname.startsWith("/search") : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-[56px] flex-col items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                  active ? "text-gold" : "text-faint"
                }`}
              >
                {active && <span className="absolute inset-x-5 top-0 h-[2px] bg-gold" aria-hidden="true" />}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
