# Knowledge Universe

Knowledge Universe — a mobile-first cockpit for a 40-volume, 105-book research
project. 16 domains (A–P), 4,753 branches and sub-fields, 40 volumes, 640 Hindi
notes, five tabs, localStorage only.

- **Live app:** https://knowledge-universe-t1jtyz.freebuff.site
- **Downloads + Play build:** https://knowledge-universe-t1jtyz.freebuff.site/download
- **Privacy policy (English + Hindi):** https://knowledge-universe-t1jtyz.freebuff.site/privacy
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
- The Android app requests **no permissions**, including no Internet permission.

## Google Play build

| Item | Value |
| --- | --- |
| Package id | `site.freebuff.knowledgeuniverse` |
| Version | `1.1.0` (versionCode `2`) |
| compileSdk / targetSdk | `37` (set explicitly in `android/app/build.gradle`) |
| minSdk | `26` (Android 8.0) |
| AAB | `artifacts/KnowledgeUniverse-1.1.0.aab` — upload to Play Console |
| APK | `artifacts/KnowledgeUniverse-1.1.0.apk` — direct install / test track |
| Signing | existing `signing/release.keystore`, alias `ku-release`, RSA 2048 |
| Certificate SHA-256 | `aca21634deccec8ba50913dc2d5cf22989239ff16787b10e88bae334098ae027` |
| Permissions | none; `INTERNET` removed because the app is fully offline |
| Play listing | `docs/play-store/store-listing.md` |
| Graphics | `docs/play-store/icon-512.png`, `feature-graphic.png`, 6 screenshots at 1080×1920 |
| Privacy | `/privacy` page in English and Hindi |

The app runs from Capacitor's local asset loader, so it never needs a network
socket. Removing `INTERNET` makes that a platform guarantee. Data safety: no
collection, no sharing, no account, all progress on the device. See
`docs/play-store/store-listing.md` for the exact Play Console answers.

## Tests and checks

```bash
npm ci
npx tsc --noEmit        # 0 errors
npm run lint            # no warnings or errors
npm test                # unit tests over the real data and pure modules
npm run build           # production server build
npm run build:export    # static export to out/ + generated service worker
npx playwright test     # e2e at 390x844, plus 360/430 checks
npm audit --omit=dev    # 0 vulnerabilities
```

The e2e suite covers the full linked flow (domain → volume → note →
back/forward → search → note → continue reading), mobile polish at 360/390/430 px,
44×44 tap targets, Hindi rendering, PWA manifest/icons/CSP/offline reload, the
download page with its Play block and hosted links, the privacy page, and reduced
motion.

## Downloads

The live `/download` page reads `/downloads/manifest.json` and
`/downloads/play-store/manifest.json`. Every file Shivam must upload or install is
hosted. The Windows Electron zip is 111 MB, so it is built and hashed but not
hosted (over the 25 MB host limit).

| Artifact | Size (bytes) | SHA-256 | Hosted |
| --- | ---: | --- | --- |
| `KnowledgeUniverse-1.1.0.apk` | 6,245,215 | `39736b4ae6698ad533648f051bd1649ef6ca729cb83066421cba53618267489e` | yes |
| `KnowledgeUniverse-1.1.0.aab` | 6,782,169 | `79569e8b49a598a0e030dc6171452e56e63423bae83f4cdac05a9748e48caa4e` | yes (attachment) |
| `KnowledgeUniverse-1.0.0.apk` (old) | 6,651,977 | `60adfb3d75435e25246ab5f7596c6ad85ecb41fa9634bd3517275c43b525f536` | yes |
| `KnowledgeUniverse-chrome-1.0.0.zip` | 6,173 | `c19c7bebf02920fab670e0c3eaf79ad49652d3c48cabee12d4957c7a44ad1305` | yes |
| `KnowledgeUniverse-1.0.0-windows-x64-portable.zip` | 116,093,719 | `66dc953b05a67a195450025f2694b50122d153866bc82134e312092cb3444ea4` | no (over 25 MB) |

Links:

- APK: `/downloads/KnowledgeUniverse-1.1.0.apk`
- AAB: `/downloads/KnowledgeUniverse-1.1.0.aab` (served as
  `application/octet-stream` with `Content-Disposition: attachment`)
- Play folder: `/downloads/play-store/` (APK, AAB, icon, feature graphic,
  screenshots, `store-listing.md`, `manifest.json`)
- Old APK: `/downloads/KnowledgeUniverse-1.0.0.apk`
- Extension: `/downloads/KnowledgeUniverse-chrome-1.0.0.zip`

### Android verification

Both files are checked on every build:

- `apksigner verify --verbose --print-certs` — v2 scheme, same certificate.
- `aapt dump badging` and `aapt dump permissions` — package, versionCode 2,
  versionName 1.1.0, sdkVersion 26, targetSdkVersion 37, no platform permission.
- `bundletool validate --bundle` — valid bundle.
- `bundletool dump manifest --bundle` — same package, versions, targetSdk 37,
  no `debuggable`, no `android.permission` use.
- `jarsigner -verify` — jar verified (self-signed key, so `-strict` reports a
  PKIX warning that does not affect the signature).
- `keytool -printcert -jarfile` — signer certificate SHA-256 above.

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
npm run icons            # PWA + extension PNGs from public/icon.svg
npm run play:assets      # 512 icon + 1024x500 feature graphic (no alpha)
npm run play:screenshots # 1080x1920 screenshots from a running app
npm run package:extension
npm run package:android  # needs JDK 17, SDK platform android-37.0, build-tools 37.0.0
npm run package:electron
npm run package:all      # all + downloads + final static export
```

`npm run package:android` builds the signed APK and AAB, verifies both, and
writes the check output to `artifacts/`. It refuses to run if
`signing/release.keystore` is missing: it never creates a second key.

### Release keystore

`signing/release.keystore` and `signing/keystore.properties` are git-ignored and
were kept from the 1.0.0 release. **Keep this keystore and its passwords safe and
backed up.** Play only accepts an update signed with the same key; losing it
means the package id can never be updated. The GitHub workflow restores the key
from the repository secrets `ANDROID_KEYSTORE_BASE64`,
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`, and
fails if they are missing.

## Play Store docs and Artemis

- `docs/play-store/store-listing.md` — English and Hindi listing text, category,
  content rating answers, Data safety answers, release notes and Console checklist.
- `docs/play-store/listing.json` — the same listing data that the `/download`
  page shows.
- `docs/play-store/` — icon, feature graphic and screenshots.
- `tests/artemis/` — six plain-English Android tasks for Google Artemis, a Python
  runner using `artemis-client`, a CLI fallback and a setup README. These were
  not installed or run here.

## CI

`.github/workflows/package.yml` runs on demand and on `v*` tags. It installs
Node 20, JDK 17, Android SDK platform 37.0 and build-tools 37.0.0, restores the
release key from secrets, runs typecheck, lint and unit tests, builds the web
export, extension, signed APK, AAB and Windows portable zip, reruns e2e after
packaging, and uploads every artifact and check file.
