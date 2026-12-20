// Patch the generated Capacitor Android project for a signed, minified release.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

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

g = g.replace(/versionCode\s+\d+/, "versionCode 1");
g = g.replace(/versionName\s+"[^"]*"/, 'versionName "1.0.0"');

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

writeFileSync(file, g);
console.log("patch-android: signing, minify, version 1.0.0 (1) applied");
