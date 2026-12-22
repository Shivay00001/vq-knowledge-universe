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
  attachment?: boolean;
};

type PlayAsset = {
  id: string;
  file: string;
  label: string;
  bytes: number;
  sha256: string;
  width?: number;
  height?: number;
  url?: string;
};

type PlayFile = {
  id: string;
  file: string;
  label: string;
  bytes: number;
  sha256: string;
  url: string;
  attachment?: boolean;
};

type PlayManifest = {
  appName: string;
  appNameHi: string;
  shortDescription: string;
  shortDescriptionHi: string;
  category: string;
  packageId: string;
  versionName: string;
  versionCode: number;
  privacyPath: string;
  fullDescription: string;
  fullDescriptionHi: string;
  releaseNotes: string;
  icon: PlayAsset | null;
  featureGraphic: PlayAsset | null;
  screenshots: PlayAsset[];
  listingText: PlayAsset | null;
  files: PlayFile[];
};

const fmt = (n: number) => {
  if (!n) return "—";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
};

const LIVE = "https://knowledge-universe-t1jtyz.freebuff.site";

export default function DownloadPage() {
  const [items, setItems] = useState<Artifact[]>([]);
  const [play, setPlay] = useState<PlayManifest | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [playState, setPlayState] = useState<"loading" | "ready" | "error">("loading");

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
    fetch("/downloads/play-store/manifest.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("no Play manifest"))))
      .then((data: PlayManifest) => {
        if (!alive) return;
        setPlay(data);
        setPlayState("ready");
      })
      .catch(() => {
        if (alive) setPlayState("error");
      });
    return () => {
      alive = false;
    };
  }, []);

  const playFiles = play?.files ?? [];
  const apk = playFiles.find((f) => f.id === "apk-play");
  const aab = playFiles.find((f) => f.id === "aab-play");

  return (
    <main className="anim-page">
      <PageHeader
        back={{ href: "/", label: "Universe" }}
        eyebrow="Take it with you"
        title="Download"
        subtitle="Install the book, or take the Play build files. Everything runs offline after the first open."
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

      {playState === "ready" && play && (
        <section className="border-b border-line bg-ink-2/30 px-5 py-5" data-testid="play-store-block">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Google Play build</h2>
              <p className="mt-2 font-serif text-[22px] leading-tight text-parchment">{play.appName}</p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.07em] text-faint">
                {play.packageId} · {play.versionName} ({play.versionCode}) · {play.category}
              </p>
            </div>
            {play.icon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={play.icon.url}
                alt="Knowledge Universe app icon"
                width={64}
                height={64}
                className="shrink-0 border border-line"
              />
            )}
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{play.shortDescription}</p>
          <p className="deva-body mt-1 text-[13px] leading-relaxed text-faint" lang="hi">
            {play.shortDescriptionHi}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {apk && (
              <a
                href={apk.url}
                download
                className="inline-flex min-h-[48px] flex-1 items-center justify-center border border-gold px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-gold"
              >
                Download APK · {fmt(apk.bytes)}
              </a>
            )}
            {aab && (
              <a
                href={aab.url}
                download
                className="inline-flex min-h-[48px] flex-1 items-center justify-center border border-parchment/50 px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-parchment"
              >
                Download AAB · {fmt(aab.bytes)}
              </a>
            )}
          </div>
          <p className="mt-2 text-[12px] leading-snug text-faint">
            The AAB is the upload file for Play Console. The APK is the same signed build for a direct install or a
            test track. Both use the existing release key, so updates keep working.
          </p>

          {play.featureGraphic && (
            <figure className="mt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={play.featureGraphic.url}
                alt="Knowledge Universe feature graphic"
                width={1024}
                height={500}
                className="w-full border border-line"
              />
              <figcaption className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
                Feature graphic · 1024×500
              </figcaption>
            </figure>
          )}

          {play.screenshots.length > 0 && (
            <div className="mt-5">
              <h3 className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                Screenshots · {play.screenshots.length} at 1080×1920
              </h3>
              <ul className="no-scrollbar mt-2 flex snap-x gap-3 overflow-x-auto pb-1">
                {play.screenshots.map((s) => (
                  <li key={s.id} className="w-[132px] shrink-0 snap-start">
                    <a href={s.url} target="_blank" rel="noreferrer" className="block border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.url} alt={s.label} width={132} height={235} className="block h-auto w-full" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-[11px] leading-snug text-faint">
                Tap a screenshot to open the full-size file. The originals sit under{" "}
                <span className="font-mono text-[10px]">/downloads/play-store/</span>.
              </p>
            </div>
          )}

          <details className="mt-5 border-t border-line pt-4">
            <summary className="min-h-[44px] cursor-pointer font-mono text-[10px] uppercase tracking-[0.1em] text-parchment">
              Play listing text (English)
            </summary>
            <p className="mt-2 whitespace-pre-line text-[12.5px] leading-relaxed text-muted">{play.fullDescription}</p>
          </details>
          <details className="mt-2 border-t border-line pt-4">
            <summary className="min-h-[44px] cursor-pointer font-mono text-[10px] uppercase tracking-[0.1em] text-parchment">
              Play listing text (हिंदी)
            </summary>
            <p className="deva-body mt-2 whitespace-pre-line text-[12.5px] leading-relaxed text-muted" lang="hi">
              {play.fullDescriptionHi}
            </p>
          </details>
          <details className="mt-2 border-t border-line pt-4">
            <summary className="min-h-[44px] cursor-pointer font-mono text-[10px] uppercase tracking-[0.1em] text-parchment">
              Release notes
            </summary>
            <p className="mt-2 whitespace-pre-line text-[12.5px] leading-relaxed text-muted">{play.releaseNotes}</p>
          </details>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={play.privacyPath}
              className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-gold"
            >
              Privacy policy / गोपनीयता →
            </Link>
            {play.listingText && (
              <a
                href={play.listingText.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
              >
                Store listing file →
              </a>
            )}
          </div>
        </section>
      )}

      <section className="px-5 py-4">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">All build files</h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-faint">
          Each file is checked with SHA-256. APK and AAB files are signed. If a file is not hosted, it is larger than
          the 25 MB hosting limit and is listed for the build record only.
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
            <span className="text-parchment">Play:</span> install from the Play listing when it is live. Use the AAB
            here to upload the build; use the APK to test it first.
          </li>
          <li>
            <span className="text-parchment">Android APK:</span> allow installs from your browser, open the APK, tap
            Install. Package id <span className="font-mono text-[11px]">site.freebuff.knowledgeuniverse</span>.
          </li>
          <li>
            <span className="text-parchment">PWA:</span> open the live app, then Install app / Add to Home screen.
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
          The Play build uses the existing private keystore. Keep the keystore and its passwords safe: an update must
          be signed with the same key. Read the{" "}
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center text-gold underline decoration-gold/40 underline-offset-2"
          >
            privacy policy
          </Link>
          . There is no account and no data leaves the device.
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
