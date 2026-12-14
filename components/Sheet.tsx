"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const panel = (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/80"
        style={{ animation: "fadeIn 120ms ease-out both" }}
      />
      <div
        className="anim-sheet relative max-h-[85dvh] w-full max-w-page overflow-y-auto border-t border-line bg-ink-2 px-5 pt-5"
        style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-serif text-[22px] leading-tight text-parchment">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 -mr-2 items-center justify-center font-mono text-[11px] uppercase tracking-[0.1em] text-faint"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );

  // Portal to <body>: the page wrapper animates opacity, which makes a stacking
  // context that would otherwise put the tab bar above the sheet.
  return createPortal(panel, document.body);
}

export function SheetAction({
  children,
  onClick,
  href,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
}) {
  const cls =
    "flex min-h-[52px] w-full items-center justify-between border-t border-line px-1 text-left text-[15px] text-parchment hover:text-gold";
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
