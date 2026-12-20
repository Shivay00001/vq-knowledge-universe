# Knowledge Universe

Knowledge Universe — a mobile-first cockpit for a 40-volume, 105-book research
project. 16 domains (A–P), 4,753 branches and sub-fields, 40 volumes, 640 Hindi
notes, five tabs, localStorage only.

- **Live app:** https://knowledge-universe-t1jtyz.freebuff.site
- **Downloads:** https://knowledge-universe-t1jtyz.freebuff.site/download
- **Private repo:** https://github.com/Shivay00001/vq-knowledge-universe

## What it does

- Browse 16 domains, 314 subjects, 1,167 branches and 3,586 sub-fields.
- Open a branch or sub-field note from a shareable deep link
  (`/u/a?note=a-cosmology-big-bang-theory`). Back/forward and reload keep the note.
- Read an English and a Hindi overview for all 40 volumes.
- Search domains, branches, sub-fields, volumes, chapters and Hindi note text;
  each result says why it matched and lands on the note.
- Continue reading from the home tab using the last opened note.
- Track volume status, 12-step chapter runs, pages, streaks and a research queue.
- Works offline after the first visit: PWA manifest, icons and a service worker.
- No accounts, no backend, no third-party request; one `ku.v1` localStorage key.

## Tests and checks

```bash
npm ci
npx tsc --noEmit        # 0 errors
npm run lint            # no warnings or errors
npm test                # 95 unit tests, 6 files
npm run build           # production server build
npm run build:export    # static export to out/ + generated service worker
npx playwright test     # 6 e2e tests at 390x844 (360x640 narrow check)
npm audit --omit=dev    # 0 vulnerabilities
```

The e2e suite covers: browse/long-press/note/reload, the full linked flow
(domain -> volume -> note -> back/forward -> search -> note -> continue reading),
mobile polish at 360/390/430 px (no sideways scroll, 44x44 tap targets, Hindi
line-height, scroll kept across a note), PWA manifest/icons/CSP/offline reload,
the download page and its hosted links, and reduced motion.

## Downloads

The site hosts each file at or below 25 MB. The Windows Electron zip is larger
than the limit, so it is built and hashed but not hosted. All artifacts stay
git-ignored; `artifacts/SHA256SUMS.txt` holds the same hashes.

| Artifact | Size (bytes) | SHA-256 | Hosted |
| --- | ---: | --- | --- |
| `KnowledgeUniverse-1.0.0.apk` | 6,651,977 | `60adfb3d75435e25246ab5f7596c6ad85ecb41fa9634bd3517275c43b525f536` | yes |
| `KnowledgeUniverse-chrome-1.0.0.zip` | 6,173 | `c19c7bebf02920fab670e0c3eaf79ad49652d3c48cabee12d4957c7a44ad1305` | yes |
| `KnowledgeUniverse-1.0.0-windows-x64-portable.zip` | 116,093,719 | `66dc953b05a67a195450025f2694b50122d153866bc82134e312092cb3444ea4` | no (over 25 MB) |

Download links:

- APK: `/downloads/KnowledgeUniverse-1.0.0.apk`
- Extension: `/downloads/KnowledgeUniverse-chrome-1.0.0.zip`

### Android APK

Universal signed release build with Capacitor 6 (SDK 34 target, min SDK 22).
Package id `site.freebuff.knowledgeuniverse`, versionCode 1, versionName 1.0.0,
label “Knowledge Universe”, R8 minify and resource shrinking, adaptive icon.
Verified with `apksigner verify --print-certs` and `aapt dump badging`:
signer `CN=Knowledge Universe, OU=Release, O=Knowledge Universe, L=New Delhi,
ST=Delhi, C=IN`; certificate SHA-256
`aca21634deccec8ba50913dc2d5cf22989239ff16787b10e88bae334098ae027`.
Install by opening the APK and allowing installs from the browser.

### Chrome / Edge extension

MV3 manifest with popup and local icons. Unzip, open `chrome://extensions`, turn
on Developer mode, choose Load unpacked, pick the folder. It opens the live book
and requests no permissions.

### Windows portable

Unzip and run `Knowledge Universe.exe`. Electron serves the bundled static export
from `127.0.0.1`, so the app works offline. Built on Linux with
`@electron/packager` (Electron 33.2.0, win32 x64); the exe could not be run on
this Linux machine.

## Build the packages

```bash
npm run icons            # render PWA + extension PNGs from public/icon.svg
npm run package:extension
npm run package:android  # needs JAVA_HOME (JDK 17) and ANDROID_HOME (SDK 35)
npm run package:electron
npm run package:all      # all of the above + downloads + final static export
```

`npm run package:all` writes `public/downloads/manifest.json` (size and SHA-256),
copies files of 25 MB or less into `public/downloads/`, and rebuilds `out/` so
they are served at `/downloads/<file>`. The `/download` page reads that manifest.

### Release keystore

`signing/release.keystore` and `signing/keystore.properties` are git-ignored. The
Android build creates an RSA 2048 key on first use and never prints the password.
**Keep the keystore and its passwords safe and backed up.** An Android update
must be signed with the same key; if it is lost, the app can never update under
this package id. The GitHub workflow can restore the key from the repository
secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`,
`ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Without those secrets it makes a
throwaway key, and that APK cannot update an installed one.

## CI

`.github/workflows/package.yml` runs on demand and on `v*` tags. It installs
Node 20, JDK 17 and Android SDK 35, runs typecheck, lint and unit tests, builds
the web export, extension, APK and Windows portable zip, reruns e2e after
packaging, and uploads the artifacts and hashes.
