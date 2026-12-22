# Knowledge Universe — design

A mobile-first cockpit for a 40-volume, 105-book research project. The app is a
static Next.js site with no backend and no accounts. All writing progress,
personal notes and the last opened note live in the browser, under one
localStorage key (`ku.v1`). The normal build serves through `next start`;
`npm run build:export` writes a static site to `out/` for static hosting.

## Data model

Four data files hold the shelf. Nothing in the UI types a count by hand.

### Domains, subjects, branches, sub-fields (`data/categories-*.ts`, `data/expand.ts`)

```
Domain (a–p)           16 domains, each with a letter, name, blurb, volume link
  Subject              314 named fields, e.g. "Cosmology"
    Branch             1,167 checkable subject names, e.g. "Big Bang Theory"
      Sub-field        3,586 narrower names, e.g. "CMB Anisotropies"
```

Every node gets a slug id built from its path: `a-cosmology-big-bang-theory`.
`data/categories.ts` merges the original seed with the second pass
(`expand.ts`) and validates the result at module load:

- exactly 16 domains, letters A–P in order;
- every subject has at least one branch;
- every node id is unique across the whole tree;
- every Hindi note key points at a real node;
- every one of the 16 domains carries at least 40 real Hindi notes;
- the whole note shelf numbers at least 640 notes.

The app throws at build time if one of these breaks. A bad id or a thin domain
cannot ship.

### Volumes (`data/volumes-a.ts`, `data/volumes-b.ts`)

```
Volume   40 volumes, number 1–40, title, group A–F, blurb, parts
  Part   Volume 1 has 12 parts; other volumes have one implicit part
    Chapter  Volume 1 has 70 chapters; volumes 2–40 hold 10–14
```

Validation also runs at load: 40 volumes, Volume 1 with 12 parts and 70 unique
chapters, every other volume with 10–14 unique chapters.

Each volume also carries `overview: { en, hi }` from `data/volume-overviews.ts`,
keyed by volume number. An overview is a 3 to 4 line summary written only from
that volume's chapter list: no invented facts, papers or numbers. The volume
page shows the English text and the Hindi text in Noto Serif Devanagari. The
loader fails the build if any of volumes 1–40 has no overview, an English text
under 80 characters, a Hindi text without Devanagari, or a Hindi text with
Latin letters.

### Notes (`data/notes.ts`)

```
Note = { text: string, lang: "hi" }   keyed by node id
```

A Hindi note is optional per node, but the shelf is held to a floor: 640 notes
in total and at least 40 in every domain (A–P), so each domain has real depth.
The notes are short, plain sentences about the field; they invent no citation,
paper, DOI or author. Most sit on real branches, a few on sub-fields. The note is
rendered with `lang="hi"` in Noto Serif Devanagari, self-hosted, so the whole
line — digits included — uses the Devanagari face.

### Personal notes (browser only)

```
Progress.notes: Record<nodeId, string>
```

A personal note is the writer's text, saved in the same `ku.v1` record as the
progress. `lib/progress-core.ts` handles it with pure functions
(`setNoteIn`, `mergeNotes`, `readNote`), so it is testable without a browser.

## Deep links and navigation

Every page a reader can share is a plain URL that works on a static export.

```
/u/<letter>                  domain page
/u/<letter>?note=<nodeId>    domain page with one branch or sub-field note open
/v/<id>#overview             volume page, anchored at its English + Hindi overview
/v/<id>#ch-<n>               volume page, anchored at chapter n
/search?q=<query>            search page with the query in the URL
```

- **Note deep link.** `lib/flow.ts` builds and parses these links
  (`noteHref`, `parseNoteParam`, `findCategoryNode`). On load, `CategoryView`
  reads `?note=`, opens the subject that holds the node, opens the note sheet and
  scrolls the node into view. An unknown or malformed id is ignored, so a stale
  link never crashes a page.
- **Back and forward.** Opening a note from the domain page pushes one history
  entry (`pushState`). Switching to another note replaces that entry. Closing the
  note calls `history.back()`, or `replaceState` when the reader arrived by deep
  link. A `popstate` listener opens or closes the sheet to match the URL, so the
  browser Back and Forward buttons move between domains, volumes, notes and
  search results.
- **Scroll position.** `Sheet` records `window.scrollY` when it opens and
  restores it after it closes. Closing a note does not move the reader's place.
- **Volume overviews.** Each volume page has an `#overview` block with its
  English and Hindi overview and an “Overview ↓” link in the header. Every mapped
  domain footer links straight to `/v/<id>#overview`. The domain-to-volume id is
  derived from the volume number (`v1`..`v40`); a unit test checks all 15 mapped
  domains resolve to a real volume.
- **Continue reading.** The last opened note is stored as `progress.lastNote`.
  The home tab shows a “Continue reading” card with its name, path, saved
  personal note (if any) and an “Open note” link back to the deep link.

## Search

`lib/search.ts` builds one index over domains, branches, sub-fields, volumes and
chapters. A branch or sub-field hit also carries its Hindi note text and node id;
its result link is `/u/<letter>?note=<nodeId>`, so a tap lands on the note open.
A chapter hit links to `/v/<id>#ch-<n>`. `matchField` reports why a hit matched:
`name` first, then `path`, then the Hindi note text (`note`). Each result shows
its kind, the match reason and whether it has a Hindi note; a note match shows
the matched note line with the hit highlighted. The empty state explains what
is searched and gives examples. The no-result state repeats the query and asks
for a broader word. Queries are trimmed and capped at 120 characters.

## State flow of the five tabs

```
ProgressProvider (lib/progress.tsx)
  loadProgress(localStorage["ku.v1"]) -> migrate() -> state
  state change -> saveProgress() at once (a reload must not lose a note)
  hydrate guard: one empty shell with aria-busy until storage is read
        |
        +-- Universe  /            search + 16 domains; counts from data
        |     /u/[a-p]             domain -> subject (open) -> branch -> sheet
        |     /u/future            unshelved fields
        |     /search              one index over domains, branches, notes, volumes, chapters
        |
        +-- Volumes   /v           40 volumes, grouped A–F
        |     /v/[id]              parts, chapters, status control
        |
        +-- Today     /today       next unfinished chapter, 12-step framework,
        |                           pages with long-press +5, queue, streak
        |
        +-- Pipeline  /pipeline    a run per chapter, 9 stages, per-step ticks
        |     /pipeline/[vol]/[ch]
        |
        +-- Plan      /plan        blueprint, timeline, settings
```

The five tabs are the only routes the writer needs. Every other page is a
drill-down from one of them. Counting lives in `data/categories.ts`; search lives
in `lib/search.ts`; tree lookup lives in `lib/tree.ts`. React never owns derived
numbers.

## Stored state (`ku.v1`)

One versioned JSON record holds everything the reader owns:

```
version          1
startDate        ISO day the plan starts
currentVolumeId  last chosen volume id
volumeStatus     volumeId -> none | researching | drafting | done
chapterSteps     "volumeId:chapter" -> step ids ticked
pagesByDay       day -> page count
streak           { lastDay, count }
runs             pipeline runs
queue            research queue (max 12)
phaseDone        timeline phase ticks
notes            nodeId -> personal note text
lastNote         { id, categoryId, name, path, openedAt } | null
```

`lastNote` is kept small and safe. `sanitizeLastNote` accepts only an id that
exists in the real tree, takes `categoryId`, `name` and `path` from the tree
instead of storage, and caps `openedAt` at 40 characters. A missing, corrupt or
stale value becomes `null`; `setLastNoteIn` ignores unknown ids. All reads and
writes go through `loadProgress` / `saveProgress`, each wrapped in `try`/`catch`.

## Mobile behaviour

- **Tap targets.** Every control is at least 44x44 px: tabs are 56 px tall,
the search field and clear button are 44 px tall, branch and sub-field rows are
44 px, note open/close/save and sheet actions are 44 to 52 px, volume status and
sort buttons are 44 px, and back links use a 44 px box. The Playwright suite scans
all links, buttons, inputs and selects on every page and fails on any target
dunder 44 px.
- **No sideways scroll.** The suite checks `scrollWidth` at 360, 390 and 430 px
on every tab, the deepest note view, a volume page, pipeline and plan pages, and
search results.
- **Hindi text.** `.note-hi` uses Noto Serif Devanagari at 15 px with line-height
1.9 and `overflow-wrap: break-word`, so matras are not clipped and long lines
wrap inside 360 px. The e2e test checks the computed font and the line-height
ratio, and checks that the note stays inside the viewport.
- **Safe areas.** `viewportFit: "cover"` is set. The layout wrapper pads the top
and bottom with `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`; the
fixed tab bar pads the bottom, sticky headers and the note sheet pad the top.
- **Reduced motion.** A `prefers-reduced-motion: reduce` rule turns every
animation and transition down to 0.001 ms; an e2e test emulates the setting and
checks the computed duration.

## Why this structure

- **One data layer, many views.** The tree, the shelf and the notes are plain
  arrays. The UI is a set of projections over them. A new view costs no data
  work, and a data fix reaches every view at once.
- **Validation at import.** The build fails on a duplicate id, a missing branch
  or an orphan note. That is cheaper than any runtime guard.
- **Pure logic outside React.** `progress-core.ts` and `tree.ts` hold no hooks.
  The same functions serve the provider and the unit tests, so a test proves the
  shipped code, not a copy of it.
- **One storage key.** `ku.v1` holds everything the writer owns. A single
  `migrate()` decides what a stored value means, and any corrupt value returns an
  empty session instead of an error screen.
- **No backend.** The book is static content plus local intent. There is nothing
  to authenticate, nothing to sync, and no server to leak.

## Growing to 40 volumes and 5 languages without a rewrite

The shelf already holds 40 volumes. The tree is not yet mapped to all of them:
some domains point at one volume, and two domains have no volume yet. Growing the
map means adding seeds and links, not changing components.

- **More volumes:** add `VolumeSeed` objects to `volumes-b.ts`. `volumes.ts`
  derives ids, flat chapter lists and parts, and re-checks the invariants. Views
  iterate `volumes`; none assumes 40.
- **More branches:** add `RawSubject` entries to `expand.ts` (or a third pass
  file merged in `all()`). Ids are slugs, so new nodes need no registry.
- **More languages:** a `Note` is already `{ text, lang }`. To add a language,
  widen `lang` and key notes by `node id + language`, e.g.
  `notes[id].hi` and `notes[id].mr`. `CategoryView` reads `note.lang` for the
  `lang` attribute and looks up a per-language font class. No layout change is
  needed because `.note-hi` is only one rule; a second rule per script follows
  the same shape.
- **Fonts:** each script is a self-hosted woff2 in `public/fonts` with its
  licence. No runtime font host, so a new script cannot add a third-party
  request.

## Tests

`npm test` runs Vitest over the real data and the pure modules: tree lookup,
search, deep-link and flow helpers, note save/load/merge, corrupt storage,
continue-reading state, counters, volumes, volume overviews and the note corpus.
`npm run test:e2e` runs six Playwright tests at 390x844 (360x640 for the narrow
check):

1. **browse, long press, note, reload** — open a domain, open a branch, save a
   note, reload with the note still open, hold the page button for five pages.
2. **linked flow** — home -> domain -> volume overview -> back -> branch -> note,
   browser back/forward on the note, reload on a note deep link, search by
   Enter -> result reason -> clear -> no-result state -> Hindi note search -> open
   note -> back to search -> home “Continue reading” -> open note.
3. **mobile polish** — `scrollWidth` at 360, 390 and 430 px on 13 routes
   including the deepest note view, a 44x44 px scan of every link, button, input
   and select, tab bar and sheet controls, Hindi note font and line-height at
   360 px, and scroll position kept across open/close.
4. **reduced motion** — emulates `prefers-reduced-motion: reduce` and checks the
   page animation duration.

The suite saves screenshots to `shots/` (ignored by git) for visual review.

Rules the unit tests enforce: note ids resolve, note text is Devanagari and has
no Latin letters (the font has none), no note text repeats, every domain has at
least 40 notes and the shelf at least 640, counters equal the data length, node
ids are unique, corrupt storage returns empty. Deep-link tests cover link
building, `?note=` parsing (blank, encoded, capped), category node lookup and
that all 15 mapped domains resolve to a real volume. Search tests cover the
match reason (`name`, `path`, `note`), Hindi note matching and note/chapter deep
links. Continue-reading tests cover recording a real node, ignoring a fake id,
deriving name and path from the tree, dropping a corrupt `lastNote` on migrate
and keeping the value through save/load. Volume tests require all 40 overviews
in English and Hindi, 3–4 sentences each, Devanagari-only Hindi, and no repeated
text. The e2e suite also checks that a seeded Hindi note renders in Noto Serif
Devanagari inside 390px and that no page scrolls sideways.

## Packaging and offline

### PWA and service worker

- `public/manifest.webmanifest` gives the app a name, standalone display, theme
  colour, 192/512 icons, a maskable 512 icon and shortcuts to Volumes, Search
  and Download. `app/layout.tsx` links the manifest and the touch icons.
- `components/Pwa.tsx` registers `/sw.js` after load. Registration failure is
  silent; the app still works online.
- `public/sw.js` is the development/next-start worker. It precaches the seven
  shell routes and uses network-first for navigations and cache-first for
  `/_next/static/`, fonts and icons. A visited page therefore reloads offline.
- `scripts/build-sw.mjs` runs after `npm run build:export` and writes a generated
  `out/sw.js` that precaches the seven shell pages, every hashed JS/CSS file, the
  local fonts, icons and the manifest. A domain or volume page caches on first
  visit, so every opened page works offline and the install stays small.
- The e2e suite checks the manifest, its icons, the CSP meta tag, a reload of a
  visited page while the browser is offline, and the download page links.

### Content Security Policy

The static site carries a CSP meta tag from `app/layout.tsx`:

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self';
manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'
```

`unsafe-inline` is needed for the Next.js hydration scripts and the small inline
styles. There is no remote script, style, font or image host; the app makes no
third-party request. `frame-ancestors` is omitted because browsers ignore it in
a meta tag; a host-level header can add it. The hosting proxy injects a
Cloudflare analytics beacon into HTML; the CSP blocks it, which is the intended
behaviour for a no-third-party app.

### Installables

| Package | How it is built | Output |
| --- | --- | --- |
| PWA | `npm run build:export`, deployed from `out/` | live site |
| Chrome / Edge MV3 | `npm run package:extension` | `artifacts/KnowledgeUniverse-chrome-1.0.0.zip` |
| Android APK | `npm run package:android` (Capacitor 6, compile/target SDK 37, AGP 9.1.1) | `artifacts/KnowledgeUniverse-1.1.0.apk` |
| Android AAB | same build (`bundleRelease`) | `artifacts/KnowledgeUniverse-1.1.0.aab` |
| Windows portable | `npm run package:electron` (@electron/packager, win32 x64) | `artifacts/KnowledgeUniverse-1.0.0-windows-x64-portable.zip` |

`npm run package:all` builds every package, writes `public/downloads/manifest.json`
with size and SHA-256, copies hostable files (25 MB or less) into
`public/downloads/`, and then rebuilds the static export so the files are served
at `/downloads/<file>`. The `/download` page reads that manifest and shows the
size, hash, install steps and a Download button for hosted files. Files over the
limit stay in `artifacts/` and are listed as build-only.

The Android build is a universal, minified release APK and AAB (R8 + resource
shrinking), package id `site.freebuff.knowledgeuniverse`, versionCode 2,
versionName 1.1.0, compileSdk/targetSdk 37, minSdk 26, with an adaptive launcher
icon. Both are signed with the existing 1.0.0 key and checked with `apksigner`,
`aapt`, `bundletool`, `jarsigner` and `keytool`. The manifest requests no
permission: `INTERNET` is removed because the app is fully offline. The Electron app bundles the static export and serves it
from a local 127.0.0.1 server, so absolute asset paths and the service worker
behave as on the web. The MV3 extension has a popup, local icons and opens the
live site; it requests no permissions and runs no remote code.

`.github/workflows/package.yml` rebuilds all four packages on demand and on a
`v*` tag, runs typecheck, lint, unit tests and e2e after packaging, and uploads
the APK, the zips and the hashes.

### Release keystore warning

`signing/release.keystore` and `signing/keystore.properties` are git-ignored and
never committed. The build uses the existing RSA 2048 key, refuses to run without it, and never
prints the password. **Keep this keystore and its passwords safe and
backed up.** Android only accepts an update signed with the same key; losing it
means the package id can never be updated and must ship under a new id. Do not
rotate the key for a normal update. The GitHub workflow can restore the key from
`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and
`ANDROID_KEY_PASSWORD` secrets; without them it generates a throwaway key and the
resulting APK cannot update an installed one.

### Size limits

Each hosted download must stay at or below 25 MB. The APK, the AAB, the old APK,
the Play graphics and the extension fit. The Windows Electron zip is about
111 MB, so it is built and hashed but not hosted; the download page lists it as
build-only. The PWA itself is the site.

### Google Play readiness

- **SDK levels.** `android/app/build.gradle` states `compileSdk 37`,
  `targetSdkVersion 37` and `minSdkVersion 26` directly, not only through
  `variables.gradle`. AGP 9.1.1 and Gradle 9.3.1 are required for API 37.
- **Signing.** APK and AAB use the same existing release key; the certificate
  SHA-256 is unchanged from 1.0.0. The build stops if the key is missing, so a
  second key cannot replace it by accident.
- **Permissions.** The app asks for no permission. Capacitor serves the bundled
  files inside the WebView, so no network socket is needed. AndroidX declares
  one app-private signature permission; the check allows only that one.
- **Privacy.** `/privacy` states in English and Hindi what is stored (progress,
  notes and settings on the device) and what is sent (nothing). It matches the
  Data safety answers in `docs/play-store/store-listing.md`.
- **Store assets.** `docs/play-store/` holds the listing text, a 512 icon with no
  alpha, a 1024×500 feature graphic and six 1080×1920 screenshots captured from
  the built app. The site copies all of them under `/downloads/play-store/` and
  the `/download` page shows the Play block.
- **Download headers.** `deploy/ku-worker.mjs` serves the AAB as
  `application/octet-stream` with `Content-Disposition: attachment`, and gives the
  APK and ZIP their real types.
- **On-device tests.** `tests/artemis/` holds six plain-English tasks for Google
  Artemis and a runner with an SDK path and a CLI fallback. They need a real
  device and a model key, and were not run here.

## Security notes

Checked on 2026-12-17 before the commit: repository grep for `dangerouslySetInnerHTML`,
`innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`,
`insertAdjacentHTML`, secrets (`api_key`, `token`, `secret`, `password`, private
key headers, `ghp_`, `github_pat_`, `sk-`) and `localStorage` / `JSON.parse`.
The only hits were documentation lines and ordinary shelf words such as
“Trade Secrets” and “Tokens”.

- No `dangerouslySetInnerHTML` anywhere. All text renders as React children.
- No `eval` and no `new Function`.
- `JSON.parse` runs in one place: inside the `try`/`catch` of `loadProgress`.
  `localStorage` is reached in one place: inside the `try`/`catch` of
  `browserStorage()` in `lib/progress.tsx`. Blocked or full storage degrades to
  memory.
- Deep-link parameters are parsed with `URLSearchParams` and capped (`note`
  200 chars, `q` 120 chars). The note id must exist in the tree; unknown ids are
  ignored. No query value reaches HTML, a URL attribute or script — only text
  shown through React or a URL built with `encodeURIComponent`.
- No third-party runtime request: fonts are local files, there is no analytics,
  no CDN script and no external image.
- No secrets in the repo. `npm audit --omit=dev` reports zero vulnerabilities on
  the current lockfile (Next 15.5.29, postcss override 8.5.35). The dependency
audit is re-run after every dependency or data change.
- Volume overviews and notes are plain strings, rendered as React text. No data
  field reaches `innerHTML`, `eval` or the DOM as markup.
- The app has no backend, no auth, no cookies and no user input that reaches a
  server. The main risk is local data loss, which is why notes and counts share
  one versioned record.
