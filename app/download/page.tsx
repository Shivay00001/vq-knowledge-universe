"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui";

type Artifact = {
  id: string;
  title: string;
  file: string;
  platform: string;
  bytes: number;
  sha256: string;
  hosted: boolean;
  note?: string;
};

const fmt = (n: number) => {
  if (!n) return "—";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
};

const LIVE = "https://knowledge-universe-t1jtyz.freebuff.site";

export default function DownloadPage() {
  const [items, setItems] = useState<Artifact[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let alive = true;
    fetch("/downloads/manifest.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("no manifest"))))
      .then((data: Artifact[]) => {
        if (!alive) return;
        setItems(Array.isArray(data) ? data : []);
        setState("ready");
      })
      .catch(() => {
        if (alive) setState("error");
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <main className="anim-page">
      <PageHeader
        back={{ href: "/", label: "Universe" }}
        eyebrow="Take it with you"
        title="Download"
        subtitle="Install the book, or take the build files. Everything runs offline after the first open."
      />

      <section className="border-y border-line px-5 py-4">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-gold">Install the app</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
          Open <span className="text-parchment">{LIVE}</span> in Chrome or Edge on Android or desktop. Use
          “Install app” or “Add to Home screen”. The app shell and opened pages stay available offline.
        </p>
        <a
          href={LIVE}
          className="mt-3 inline-flex min-h-[44px] items-center border border-gold px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-gold"
        >
          Open the live app →
        </a>
      </section>

      <section className="px-5 py-4">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">Build files</h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-faint">
          Each file is checked with SHA-256. APK files are signed. If a file is not hosted, it is larger than the
          25 MB hosting limit and is listed for the build record only.
        </p>
      </section>

      {state === "loading" && (
        <p className="px-5 py-6 font-mono text-[11px] text-faint">Reading the artifact list…</p>
      )}
      {state === "error" && (
        <p className="px-5 py-6 text-[13px] leading-relaxed text-muted" data-testid="download-error">
          The artifact list is not reachable right now. The live app and the install steps above still work.
        </p>
      )}
      {state === "ready" && items.length === 0 && (
        <p className="px-5 py-6 text-[13px] text-muted">No build files are listed yet.</p>
      )}

      <ul data-testid="download-list">
        {items.map((a) => (
          <li key={a.id} className="border-t border-line px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-serif text-[17px] leading-tight text-parchment">{a.title}</h3>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                  {a.platform} · {fmt(a.bytes)}
                  {a.hosted ? "" : " · not hosted"}
                </p>
              </div>
              {a.hosted ? (
                <a
                  href={`/downloads/${a.file}`}
                  download
                  className="flex min-h-[44px] min-w-[88px] shrink-0 items-center justify-center border border-gold px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-gold"
                >
                  Download
                </a>
              ) : (
                <span className="flex min-h-[44px] items-center font-mono text-[9px] uppercase tracking-[0.06em] text-faint">
                  Build only
                </span>
              )}
            </div>
            <p className="mt-2 break-all font-mono text-[9.5px] leading-relaxed text-faint">
              SHA-256 {a.sha256 || "—"}
            </p>
            {a.note && <p className="mt-2 text-[12.5px] leading-snug text-muted">{a.note}</p>}
          </li>
        ))}
      </ul>

      <section className="mt-4 border-t border-line px-5 py-4">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">Install steps</h2>
        <ol className="mt-2 space-y-2 text-[13px] leading-snug text-muted">
          <li>
            <span className="text-parchment">PWA:</span> open the live app, then Install app / Add to Home screen.
          </li>
          <li>
            <span className="text-parchment">Android APK:</span> allow installs from your browser, open the APK, tap
            Install. Package id <span className="font-mono text-[11px]">site.freebuff.knowledgeuniverse</span>.
          </li>
          <li>
            <span className="text-parchment">Chrome/Edge extension:</span> unzip, open{" "}
            <span className="font-mono text-[11px]">chrome://extensions</span>, turn on Developer mode, choose Load
            unpacked, pick the unzipped folder.
          </li>
          <li>
            <span className="text-parchment">Windows portable:</span> unzip and run{" "}
            <span className="font-mono text-[11px]">Knowledge Universe.exe</span>. The app serves its files locally on
            127.0.0.1, so it works offline.
          </li>
        </ol>
        <p className="mt-4 text-[12px] leading-relaxed text-faint">
          Android release builds use a private keystore. Keep the keystore and its passwords safe: an update to the APK
          must be signed with the same key.
        </p>
      </section>

      <p className="px-5 pb-8 pt-2">
        <Link href="/" className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-gold">
          ← Back to the universe
        </Link>
      </p>
    </main>
  );
}
