import Link from "next/link";
import type { ReactNode } from "react";

export type StatusKey = "none" | "researching" | "drafting" | "done";

export const statusLabels: Record<StatusKey, string> = {
  none: "not started",
  researching: "researching",
  drafting: "drafting",
  done: "done",
};

const statusColour: Record<StatusKey, string> = {
  none: "text-faint border-line",
  researching: "text-[#c08a3e] border-[#c08a3e]/40",
  drafting: "text-[#4f7fbf] border-[#4f7fbf]/40",
  done: "text-[#5f8f6a] border-[#5f8f6a]/40",
};

export function Pill({
  children,
  tone = "none",
  className = "",
}: {
  children: ReactNode;
  tone?: StatusKey;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.08em] ${statusColour[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatCell({
  value,
  label,
  divider = true,
}: {
  value: ReactNode;
  label: string;
  divider?: boolean;
}) {
  return (
    <div className={`flex-1 px-3 py-3 ${divider ? "border-r border-line last:border-r-0" : ""}`}>
      <div className="font-mono text-[15px] leading-none text-parchment">{value}</div>
      <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">{label}</div>
    </div>
  );
}

export function StatStrip({ children }: { children: ReactNode }) {
  return <div className="flex border-y border-line">{children}</div>;
}

export function SectionHeader({
  children,
  right,
  className = "",
}: {
  children: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${className}`}>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">{children}</h2>
      {right}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  back,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
}) {
  return (
    <header className="px-5 pt-8 pb-5">
      {back && (
        <Link
          href={back.href}
          className="mb-5 inline-flex h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-faint hover:text-parchment"
        >
          <span aria-hidden="true">←</span> {back.label}
        </Link>
      )}
      {eyebrow && <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">{eyebrow}</div>}
      <h1 className="mt-2 font-serif text-[30px] font-semibold leading-[1.1] text-parchment">{title}</h1>
      {subtitle && <p className="mt-2 font-serif text-[16px] italic leading-snug text-muted">{subtitle}</p>}
    </header>
  );
}

export function Row({
  href,
  onClick,
  children,
  className = "",
  ariaLabel,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const base = `flex w-full items-center gap-3 border-b border-line px-5 text-left ${className}`;
  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={`${base} min-h-[56px] hover:bg-ink-2/60`}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={`${base} min-h-[56px] hover:bg-ink-2/60`}>
      {children}
    </button>
  );
}

export function CheckRow({
  checked,
  onToggle,
  title,
  index,
  note,
  last,
}: {
  checked: boolean;
  onToggle: () => void;
  title: string;
  index: number | string;
  note?: string;
  last?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`flex w-full items-start gap-3 px-5 py-3 text-left ${last ? "" : "border-b border-line"} ${
        checked ? "bg-ink-2/30" : ""
      }`}
      style={{ minHeight: 48 }}
    >
      <span
        className={`mt-[2px] flex h-[18px] w-[18px] shrink-0 items-center justify-center border ${
          checked ? "border-gold text-gold" : "border-faint text-transparent"
        }`}
        aria-hidden="true"
      >
        <span className="font-mono text-[11px] leading-none">✓</span>
      </span>
      <span className="flex-1">
        <span className="flex items-baseline gap-2">
          <span className="font-mono text-[10px] text-faint">{String(index).padStart(2, "0")}</span>
          <span className={`text-[15px] leading-snug ${checked ? "text-faint line-through" : "text-parchment"}`}>
            {title}
          </span>
        </span>
        {note && <span className="mt-1 block text-[12.5px] leading-snug text-faint">{note}</span>}
      </span>
    </button>
  );
}

export function ProgressPips({
  done,
  total = 12,
  live = false,
  className = "",
}: {
  done: number;
  total?: number;
  live?: boolean;
  className?: string;
}) {
  const full = done >= total;
  return (
    <span className={`flex items-center gap-[3px] ${className}`} aria-label={`${done} of ${total} steps`}>
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < done;
        return (
          <span
            key={i}
            className="block h-[6px] w-[4px] transition-colors duration-150"
            style={{
              backgroundColor: filled ? (full ? "#c9a227" : "#9aa4bd") : "#243052",
              transitionDelay: live && full ? `${i * 40}ms` : undefined,
            }}
          />
        );
      })}
    </span>
  );
}

export function HairlineList({ children }: { children: ReactNode }) {
  return <div className="border-t border-line">{children}</div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="px-5 py-8 font-serif text-[17px] italic leading-relaxed text-muted">{children}</p>;
}

export function Bar({ value, total }: { value: number; total: number }) {
  const pct = total ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <div className="h-[3px] w-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}
