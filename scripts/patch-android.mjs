// Patch the generated Capacitor Android project for a signed Play-ready release.
// Runs after every `cap sync`, so a fresh project gets the same settings.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const VERSION_CODE = 2;
const VERSION_NAME = "1.1.0";
const COMPILE_SDK = 37;
const TARGET_SDK = 37;
const MIN_SDK = 26;

const file = "android/app/build.gradle";
if (!existsSync(file)) {
  console.error("patch-android: android/app/build.gradle not found");
  process.exit(1);
}
let g = readFileSync(file, "utf8");

const header = `def keystoreProperties = new Properties()\ndef keystorePropertiesFile = rootProject.file("keystore.properties")\nif (keystorePropertiesFile.exists()) {\n    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))\n}\n\n`;
if (!g.includes("keystorePropertiesFile")) g = header + g;

// Add a release signing config once, before namespace/compileSdk.
if (!g.includes("signingConfigs")) {
  g = g.replace(
    /android\s*\{/,
    `android {\n    signingConfigs {\n        release {\n            if (keystorePropertiesFile.exists()) {\n                storeFile file(keystoreProperties['storeFile'])\n                storePassword keystoreProperties['storePassword']\n                keyAlias keystoreProperties['keyAlias']\n                keyPassword keystoreProperties['keyPassword']\n            }\n        }\n    }\n`,
  );
}

// SDK levels are set here in the app module, not only inherited from variables.gradle.
g = g.replace(/compileSdk\s+(rootProject\.ext\.compileSdkVersion|\d+)/, `compileSdk ${COMPILE_SDK}`);
g = g.replace(/minSdkVersion\s+(rootProject\.ext\.minSdkVersion|\d+)/, `minSdkVersion ${MIN_SDK}`);
g = g.replace(/targetSdkVersion\s+(rootProject\.ext\.targetSdkVersion|\d+)/, `targetSdkVersion ${TARGET_SDK}`);
g = g.replace(/versionCode\s+\d+/, `versionCode ${VERSION_CODE}`);
g = g.replace(/versionName\s+"[^"]*"/, `versionName "${VERSION_NAME}"`);
// Pin the build tools that understand API 37.
if (/buildToolsVersion\s+"[^"]*"/.test(g)) {
  g = g.replace(/buildToolsVersion\s+"[^"]*"/, 'buildToolsVersion "37.0.0"');
} else {
  g = g.replace(/(namespace\s+"[^"]*"\n)/, `$1    buildToolsVersion "37.0.0"\n`);
}

// Only touch buildTypes.release. Never write build-type fields into a signing config.
const btAt = g.indexOf("buildTypes");
if (btAt >= 0) {
  const head = g.slice(0, btAt);
  const tail = g.slice(btAt).replace(/release\s*\{([\s\S]*?)\n(\s{8})\}/, (match, body, indent) => {
    let b = body.replace(/minifyEnabled\s+false/, "minifyEnabled true");
    if (!/minifyEnabled/.test(b)) b += "\n            minifyEnabled true";
    if (!/shrinkResources/.test(b)) b += "\n            shrinkResources true";
    if (!/signingConfig signingConfigs\.release/.test(b)) {
      b += "\n            signingConfig signingConfigs.release";
    }
    return `release {${b}\n${indent}}`;
  });
  g = head + tail;
}

// AGP 9 no longer accepts the non-optimising default ProGuard file.
g = g.replace(/proguard-android\.txt/g, "proguard-android-optimize.txt");

// targetSdk 37 needs AGP 9.1.1 or newer, and that needs Gradle 9.3.1 or newer.
const rootGradle = "android/build.gradle";
if (existsSync(rootGradle)) {
  let r = readFileSync(rootGradle, "utf8");
  r = r.replace(/com\.android\.tools\.build:gradle:[\d.]+/, "com.android.tools.build:gradle:9.1.1");
  writeFileSync(rootGradle, r);
}
const wrapper = "android/gradle/wrapper/gradle-wrapper.properties";
if (existsSync(wrapper)) {
  let w = readFileSync(wrapper, "utf8");
  w = w.replace(/gradle-[\d.]+-(all|bin)\.zip/, "gradle-9.3.1-bin.zip");
  writeFileSync(wrapper, w);
}

// variables.gradle is still read by the Capacitor library modules; keep it honest.
const vars = "android/variables.gradle";
if (existsSync(vars)) {
  let v = readFileSync(vars, "utf8");
  v = v.replace(/minSdkVersion\s*=\s*\d+/, `minSdkVersion = ${MIN_SDK}`);
  v = v.replace(/compileSdkVersion\s*=\s*\d+/, `compileSdkVersion = ${COMPILE_SDK}`);
  v = v.replace(/targetSdkVersion\s*=\s*\d+/, `targetSdkVersion = ${TARGET_SDK}`);
  writeFileSync(vars, v);
}

// The app runs fully offline: the WebView loads the bundled files through
// Capacitor's local asset loader. It never opens a network socket, so it does
// not request INTERNET. Removing the permission makes that guarantee visible.
const manifest = "android/app/src/main/AndroidManifest.xml";
if (existsSync(manifest)) {
  let m = readFileSync(manifest, "utf8");
  m = m.replace(/\s*<uses-permission android:name="android\.permission\.INTERNET" \/>/g, "");
  m = m.replace(/<!--\s*Permissions\s*-->\s*/g, "");
  writeFileSync(manifest, m);
}

writeFileSync(file, g);
console.log(
  `patch-android: compileSdk ${COMPILE_SDK}, targetSdk ${TARGET_SDK}, minSdk ${MIN_SDK}, ` +
    `version ${VERSION_NAME} (${VERSION_CODE}), signing, minify, no INTERNET permission`,
);
