#!/usr/bin/env bash
# Build signed Play-ready packages with Capacitor: a universal APK and an AAB.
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
if [ -z "${ANDROID_HOME:-}" ] || [ ! -d "$ANDROID_HOME/platforms/android-37.0" ]; then
  echo "build-android: set ANDROID_HOME to an SDK with platforms;android-37.0" >&2
  exit 1
fi
export JAVA_HOME ANDROID_HOME
BUILD_TOOLS="$ANDROID_HOME/build-tools/37.0.0"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$BUILD_TOOLS:$PATH"

VERSION_NAME=1.1.0
VERSION_CODE=2
APK="artifacts/KnowledgeUniverse-$VERSION_NAME.apk"
AAB="artifacts/KnowledgeUniverse-$VERSION_NAME.aab"

mkdir -p signing artifacts

if [ ! -f out/index.html ]; then
  echo "build-android: out/ missing, running the static export"
  npm run build:export
fi

# A release keystore stays local and git-ignored. Never create a second one when
# one already exists: Play only accepts updates signed with the same key.
if [ ! -f signing/release.keystore ]; then
  echo "build-android: signing/release.keystore is missing. Restore the existing key; do not make a new one." >&2
  exit 1
fi
if [ ! -f signing/keystore.properties ]; then
  echo "build-android: signing/keystore.properties is missing." >&2
  exit 1
fi

# The Capacitor CLI lives in packaging/android-tools, away from the app's audit.
if [ ! -x packaging/android-tools/node_modules/.bin/cap ]; then
  npm install --prefix packaging/android-tools --no-audit --no-fund
fi
CAP=packaging/android-tools/node_modules/.bin/cap
# AGP 9 rejects the old default ProGuard file inside the Capacitor library too.
find packaging/android-tools/node_modules/@capacitor/android -name build.gradle -print0 2>/dev/null \
  | xargs -0 -r sed -i 's/proguard-android\.txt/proguard-android-optimize.txt/g'
# cap sync resolves node_modules/@capacitor/android from the project root.
mkdir -p node_modules/@capacitor
for pkg in android core cli; do
  ln -sfn "$ROOT/packaging/android-tools/node_modules/@capacitor/$pkg" "node_modules/@capacitor/$pkg"
done
if [ ! -d android ]; then
  "$CAP" add android
fi
# The download folder holds the APK and AAB themselves; never bundle them inside the app.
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

(cd android && ./gradlew assembleRelease bundleRelease --no-daemon)

APK_SRC="$(find android/app/build/outputs/apk/release -name 'app-release*.apk' | head -1)"
AAB_SRC="$(find android/app/build/outputs/bundle/release -name 'app-release.aab' | head -1)"
if [ -z "$APK_SRC" ]; then echo "build-android: no release APK found" >&2; exit 1; fi
if [ -z "$AAB_SRC" ]; then echo "build-android: no release AAB found" >&2; exit 1; fi
case "$APK_SRC" in *unsigned*) echo "build-android: APK is unsigned, check the signing config" >&2; exit 1;; esac
cp "$APK_SRC" "$APK"
cp "$AAB_SRC" "$AAB"

APKSIGNER="$BUILD_TOOLS/apksigner"
AAPT="$BUILD_TOOLS/aapt"
BUNDLETOOL="${BUNDLETOOL:-/tmp/dl/bundletool.jar}"
if [ ! -f "$BUNDLETOOL" ]; then
  BUNDLETOOL=/tmp/bundletool.jar
  curl -fsSLo "$BUNDLETOOL" \
    https://github.com/google/bundletool/releases/download/1.17.2/bundletool-all-1.17.2.jar
fi

# 1. APK: signature, certificate chain, manifest values, permissions.
"$APKSIGNER" verify --verbose --print-certs "$APK" > artifacts/apk-signature.txt
"$AAPT" dump badging "$APK" > artifacts/apk-badging.txt
"$AAPT" dump permissions "$APK" > artifacts/apk-permissions.txt
grep -E "^package:|^application-label:|^sdkVersion:|^targetSdkVersion:" artifacts/apk-badging.txt

# 2. AAB: bundletool validation and manifest dump; jarsigner and keytool checks.
java -jar "$BUNDLETOOL" validate --bundle="$AAB" > artifacts/aab-validate.txt
java -jar "$BUNDLETOOL" dump manifest --bundle="$AAB" > artifacts/aab-manifest.txt
# The key is self-signed, so jarsigner reports a PKIX path error with -strict.
# Plain verify still proves the JAR signature and digest are intact.
jarsigner -verify "$AAB" > artifacts/aab-jarsigner.txt 2>&1 || true
keytool -printcert -jarfile "$AAB" > artifacts/aab-certificate.txt

# 3. Hard checks: package id, version, target SDK, no debuggable flag, no permissions.
BADGING="artifacts/apk-badging.txt"
grep -q "^package: name='site.freebuff.knowledgeuniverse' versionCode='$VERSION_CODE' versionName='$VERSION_NAME'" "$BADGING"
grep -q "^targetSdkVersion:'37'" "$BADGING"
if grep -q "application-debuggable" "$BADGING"; then
  echo "build-android: APK is debuggable" >&2
  exit 1
fi
# AndroidX declares one app-private signature permission. The app must not ask
# for any platform permission, and specifically not INTERNET.
if grep -E "^uses-permission: name='android\.permission" artifacts/apk-permissions.txt; then
  echo "build-android: APK requests a platform permission; expected none" >&2
  cat artifacts/apk-permissions.txt >&2
  exit 1
fi
grep -q 'package="site.freebuff.knowledgeuniverse"' artifacts/aab-manifest.txt
grep -q 'android:versionCode="'$VERSION_CODE'"' artifacts/aab-manifest.txt
grep -q 'android:versionName="'$VERSION_NAME'"' artifacts/aab-manifest.txt
grep -q 'android:targetSdkVersion="37"' artifacts/aab-manifest.txt
if grep -q 'android:debuggable="true"' artifacts/aab-manifest.txt; then
  echo "build-android: AAB is debuggable" >&2
  exit 1
fi
if grep -E '<uses-permission[^>]*android:name="android\.permission' artifacts/aab-manifest.txt; then
  echo "build-android: AAB requests a platform permission; expected none" >&2
  exit 1
fi
if ! grep -q "jar verified" artifacts/aab-jarsigner.txt; then
  echo "build-android: jarsigner did not verify the AAB" >&2
  cat artifacts/aab-jarsigner.txt >&2
  exit 1
fi

ls -l "$APK" "$AAB"
sha256sum "$APK" "$AAB"
echo "build-android: signed APK and AAB ready"
