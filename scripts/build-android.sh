#!/usr/bin/env bash
# Build a signed, minified, universal release APK with Capacitor.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [ -z "${JAVA_HOME:-}" ]; then
  JAVA_HOME="$(ls -d /tmp/tools/jdk-* 2>/dev/null | head -1 || true)"
fi
if [ -z "${ANDROID_HOME:-}" ] && [ -d /tmp/tools/android-sdk ]; then
  ANDROID_HOME=/tmp/tools/android-sdk
fi
if [ -z "${JAVA_HOME:-}" ] || [ ! -x "$JAVA_HOME/bin/keytool" ]; then
  echo "build-android: set JAVA_HOME to a JDK 17+" >&2
  exit 1
fi
if [ -z "${ANDROID_HOME:-}" ] || [ ! -d "$ANDROID_HOME/platforms" ]; then
  echo "build-android: set ANDROID_HOME to an installed Android SDK" >&2
  exit 1
fi
export JAVA_HOME ANDROID_HOME
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/35.0.0:$PATH"

mkdir -p signing artifacts

if [ ! -f out/index.html ]; then
  echo "build-android: out/ missing, running the static export"
  npm run build:export
fi

# A release keystore stays local and git-ignored. The password is never printed.
if [ ! -f signing/release.keystore ]; then
  PASS="$(openssl rand -hex 24)"
  keytool -genkeypair -v \
    -keystore signing/release.keystore \
    -alias ku-release \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$PASS" -keypass "$PASS" \
    -dname "CN=Knowledge Universe, OU=Release, O=Knowledge Universe, L=New Delhi, ST=Delhi, C=IN" \
    > /dev/null 2>&1
  printf 'storeFile=%s\nstorePassword=%s\nkeyAlias=ku-release\nkeyPassword=%s\n' \
    "$ROOT/signing/release.keystore" "$PASS" "$PASS" > signing/keystore.properties
  chmod 600 signing/keystore.properties signing/release.keystore
  echo "build-android: new release keystore written to signing/ (keep it safe)"
fi

# The Capacitor CLI lives in packaging/android-tools, away from the app's audit.
if [ ! -x packaging/android-tools/node_modules/.bin/cap ]; then
  npm install --prefix packaging/android-tools --no-audit --no-fund
fi
CAP=packaging/android-tools/node_modules/.bin/cap
# cap sync resolves node_modules/@capacitor/android from the project root.
mkdir -p node_modules/@capacitor
for pkg in android core cli; do
  ln -sfn "$ROOT/packaging/android-tools/node_modules/@capacitor/$pkg" "node_modules/@capacitor/$pkg"
done
if [ ! -d android ]; then
  "$CAP" add android
fi
# The download folder holds the APK itself; never bundle it inside the app.
TMP_DOWNLOADS=""
if [ -d out/downloads ]; then
  TMP_DOWNLOADS="$(mktemp -d)/downloads"
  mv out/downloads "$TMP_DOWNLOADS"
  trap 'mv "$TMP_DOWNLOADS" out/downloads 2>/dev/null || true' EXIT
fi
"$CAP" sync android
if [ -n "$TMP_DOWNLOADS" ] && [ -d "$TMP_DOWNLOADS" ]; then
  mv "$TMP_DOWNLOADS" out/downloads
  TMP_DOWNLOADS=""
fi
cp signing/keystore.properties android/keystore.properties

node scripts/patch-android.mjs
node scripts/android-res.mjs

(cd android && ./gradlew assembleRelease --no-daemon)

APK=artifacts/KnowledgeUniverse-1.0.0.apk
APK_SRC="$(find android/app/build/outputs/apk/release -name 'app-release*.apk' | head -1)"
if [ -z "$APK_SRC" ]; then echo "build-android: no release APK found" >&2; exit 1; fi
case "$APK_SRC" in *unsigned*) echo "build-android: APK is unsigned, check the signing config" >&2; exit 1;; esac
cp "$APK_SRC" "$APK"

APKSIGNER="$ANDROID_HOME/build-tools/35.0.0/apksigner"
AAPT="$ANDROID_HOME/build-tools/35.0.0/aapt"
"$APKSIGNER" verify --print-certs "$APK" > artifacts/apk-signature.txt
"$AAPT" dump badging "$APK" > artifacts/apk-badging.txt
grep -E "^package:|^application-label:|^sdkVersion:|^targetSdkVersion:" artifacts/apk-badging.txt
echo "build-android: $APK"
