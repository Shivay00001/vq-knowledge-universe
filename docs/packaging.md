# Packaging notes

This file records the Play-ready packaging steps. The long-form design notes are
in `DESIGN.md`; the store text is in `docs/play-store/store-listing.md`.

## Toolchain

- JDK 17 (Temurin) and Android SDK `platforms;android-37.0`,
  `build-tools;37.0.0`, `platform-tools`.
- Gradle 9.3.1 and Android Gradle Plugin 9.1.1. AGP below 9.1.1 does not support
  API 37; Gradle below 9.3.1 is not supported by AGP 9.1.1.
- Capacitor 6 stays pinned. Capacitor 6's Android library still used the old
  `proguard-android.txt`; `scripts/build-android.sh` rewrites that one line in
  the installed package before Gradle runs. No other Capacitor code is changed.
- bundletool 1.17.2 (`/tmp/dl/bundletool.jar` by default, or `BUNDLETOOL=`).

## Version and SDK

`scripts/patch-android.mjs` sets these in `android/app/build.gradle` on every
build, not only in `variables.gradle`:

```
compileSdk 37
minSdkVersion 26
targetSdkVersion 37
versionCode 2
versionName "1.1.0"
```

It also turns on R8, resource shrinking, the release signing config and the
`proguard-android-optimize.txt` default file, and updates the root Gradle/AGP
versions. `android/` is generated and git-ignored, so these patches must stay in
the script.

## Permissions

`INTERNET` is removed from `AndroidManifest.xml` by the patch script. The app is
a static bundle served inside the WebView by Capacitor's local asset loader; it
has no server call, no analytics and no remote font. AndroidX still declares its
own app-private `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`; the build allows that
one and fails on any `android.permission.*` use. The APK therefore asks for no
permission at install time.

## Signing

The build reads `signing/keystore.properties` and copies it to
`android/keystore.properties`. The keystore is the existing RSA 2048 key from
1.0.0. The Android Gradle plugin signs both `assembleRelease` and
`bundleRelease`. The script stops if the key is missing; it does not create a
replacement.

## Verification

For the APK: `apksigner verify --verbose --print-certs`, `aapt dump badging`,
`aapt dump permissions`. For the AAB: `bundletool validate`,
`bundletool dump manifest`, `jarsigner -verify`, `keytool -printcert -jarfile`.

`jarsigner -strict` reports a PKIX path error because the release key is
self-signed. Plain `jarsigner -verify` reports `jar verified`; the build uses that
and checks the certificate separately. Play does not need a public CA for the app
signing key.

## Hosting and headers

`deploy/ku-worker.mjs` serves `out/` and sets headers for downloads:

- `.aab` → `application/octet-stream` +
  `Content-Disposition: attachment; filename="…aab"`
- `.apk` → `application/vnd.android.package-archive`
- `.zip` → `application/zip`
- `.md` → `text/markdown; charset=utf-8`

`scripts/write-downloads.mjs` copies every hosted file to `public/downloads/` and
the Play files to `public/downloads/play-store/`, then writes both manifests with
size and SHA-256. The final static export runs after that copy so the files are in
`out/downloads/`. The Android build hides `out/downloads` during `cap sync`, so
the app does not bundle its own installer.

## Site deploy

Create a temporary manifest at the project root and deploy it with the Sites
tool:

```json
{
  "entrypoint": "deploy/ku-worker.mjs",
  "compatibilityDate": "2026-12-01",
  "modules": [{ "name": "ku-worker.mjs", "type": "esm", "path": "deploy/ku-worker.mjs" }],
  "assetsDirectory": "out",
  "spa": true
}
```

The production site is `knowledge-universe-t1jtyz.freebuff.site` (site id
`b7f3c9d2-4e61-4a8f-9c25-1d8e6f0a3b74`). Publish, then check every public file
with a real request for status, byte size and the AAB attachment header.

## Artemis

`tests/artemis/` holds the on-device tasks. Nothing is installed by this repo.
The runner needs a running Artemis host, an Android device with USB debugging,
and a model key in the Artemis `.env` (for example `GEMINI_API_KEY`). See
`tests/artemis/README.md`.
