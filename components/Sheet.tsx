"use client";

import { useEffect, useRef, type ReactNode } from "react";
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
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const scrollRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    // Keep the reading place: the reader returns to the same line on close.
    scrollRef.current = window.scrollY;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      const y = scrollRef.current;
      requestAnimationFrame(() => window.scrollTo(0, y));
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  const panel = (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid="note-sheet"
    >
      <button
        type="button"
        aria-label="Close note"
        onClick={() => closeRef.current()}
        className="absolute inset-0 bg-ink/80"
        style={{ animation: "fadeIn 120ms ease-out both" }}
      />
      <div
        className="anim-sheet relative max-h-[85dvh] w-full max-w-page overflow-y-auto overflow-x-hidden border-t border-line bg-ink-2 px-5 pt-5"
        style={{
          paddingTop: "calc(1.25rem + env(safe-area-inset-top))",
          paddingBottom: "calc(2rem + env(safe-area-inset-bottom))",
        }}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="min-w-0 flex-1 break-words font-serif text-[22px] leading-tight text-parchment">{title}</h2>
          <button
            type="button"
            onClick={() => closeRef.current()}
            className="flex h-11 min-w-[44px] -mr-2 shrink-0 items-center justify-center px-2 font-mono text-[11px] uppercase tracking-[0.1em] text-faint"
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
