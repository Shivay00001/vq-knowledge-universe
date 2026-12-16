# Knowledge Universe — design

A mobile-first cockpit for a 40-volume, 105-book research project. The app is a
static Next.js site with no backend and no accounts. All writing progress and all
personal notes live in the browser, under one localStorage key.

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
search, note save/load/merge, corrupt storage, counters, volumes, volume
overviews and the note corpus. `npm run test:e2e` runs one Playwright test of
the main flow at 390x844 — open a domain, open a branch, save a note, reload,
read it back, hold the page button for five pages.

Rules the unit tests enforce: note ids resolve, note text is Devanagari and has
no Latin letters (the font has none), no note text repeats, every domain has at
least 40 notes and the shelf at least 640, counters equal the data length, node
ids are unique, corrupt storage returns empty. Volume tests require all 40
overviews in English and Hindi, 3–4 sentences each, Devanagari-only Hindi, and
no repeated text. The main e2e also checks that a seeded Hindi note renders in
Noto Serif Devanagari inside 390px and that no page scrolls sideways.

## Security notes

- No `dangerouslySetInnerHTML` anywhere. All text renders as React children.
- No `eval` and no `new Function`.
- Every storage read and write goes through `loadProgress` and `saveProgress`,
  each wrapped in `try`/`catch`. Blocked or full storage degrades to memory.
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
