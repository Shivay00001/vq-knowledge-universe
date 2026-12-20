import Link from "next/link";

const items = [
  { href: "/plan/blueprint", label: "Blueprint" },
  { href: "/plan/timeline", label: "Timeline" },
  { href: "/plan/settings", label: "Settings" },
];

export function PlanNav({ active }: { active: "hub" | "blueprint" | "timeline" | "settings" }) {
  return (
    <nav
      aria-label="Plan sections"
      className="sticky top-0 z-30 border-y border-line bg-ink/95 backdrop-blur-sm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <ul className="flex">
        {items.map((it) => (
          <li key={it.href} className="flex-1">
            <Link
              href={it.href}
              aria-current={active === it.href.split("/")[2] ? "page" : undefined}
              className={`flex min-h-[44px] items-center justify-center border-r border-line font-mono text-[10px] uppercase tracking-[0.1em] last:border-r-0 ${
                active === it.href.split("/")[2] ? "text-gold" : "text-faint"
              }`}
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
