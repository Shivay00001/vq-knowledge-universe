// Build the /download page data, the Play Store assets and the hosted copies.
// Every file a reviewer or Shivam needs is copied under public/downloads/.
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const LIMIT = 25 * 1024 * 1024;
const PLAY_DIR = "public/downloads/play-store";
mkdirSync("public/downloads", { recursive: true });
mkdirSync(PLAY_DIR, { recursive: true });
mkdirSync("artifacts", { recursive: true });

const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const size = (path) => statSync(path).size;

const known = [
  {
    id: "apk-play",
    file: "KnowledgeUniverse-1.1.0.apk",
    title: "Knowledge Universe — Android APK",
    platform: "Android 8+ · signed release · Play build",
    note:
      "The signed APK that matches the Play AAB. Install it directly; you may need to allow installs from your browser.",
  },
  {
    id: "aab-play",
    file: "KnowledgeUniverse-1.1.0.aab",
    title: "Knowledge Universe — Android App Bundle",
    platform: "Android App Bundle · signed release · upload to Play",
    note:
      "Upload this file to Google Play Console. It is signed with the existing release key and is not installed on a phone.",
    attachment: true,
  },
  {
    id: "apk-old",
    file: "KnowledgeUniverse-1.0.0.apk",
    title: "Knowledge Universe — Android APK 1.0.0 (old)",
    platform: "Android 8+ · signed release · kept for old links",
    note: "The previous direct-install build. Keep it only if you need the old link.",
  },
  {
    id: "extension",
    file: "KnowledgeUniverse-chrome-1.0.0.zip",
    title: "Knowledge Universe — Chrome / Edge extension",
    platform: "MV3 · Chrome 110+ / Edge 110+",
    note: "Unzip, open chrome://extensions, turn on Developer mode, Load unpacked, pick the folder.",
  },
  {
    id: "electron",
    file: "KnowledgeUniverse-1.0.0-windows-x64-portable.zip",
    title: "Knowledge Universe — Windows portable",
    platform: "Windows 10/11 x64 · Electron",
    note: "Unzip and run Knowledge Universe.exe. Too large for this site's 25 MB download limit.",
  },
];

const entries = [];
const sums = [];
for (const item of known) {
  const full = join("artifacts", item.file);
  if (!existsSync(full)) continue;
  const bytes = size(full);
  const hash = sha256(full);
  const hosted = bytes <= LIMIT;
  if (hosted) copyFileSync(full, join("public/downloads", item.file));
  entries.push({
    id: item.id,
    title: item.title,
    platform: item.platform,
    file: item.file,
    bytes,
    sha256: hash,
    hosted,
    note: item.note,
    ...(item.attachment ? { attachment: true } : {}),
  });
  sums.push(`${hash}  ${item.file}  (${bytes} bytes)`);
}

// Play Console assets: icon, feature graphic, screenshots and the listing text.
// They are copied under /downloads/play-store/ so Shivam can fetch each one
// from a public link.
const playSources = [];
if (existsSync("docs/play-store/icon-512.png")) {
  playSources.push({ id: "icon", src: "docs/play-store/icon-512.png", file: "icon-512.png", label: "App icon 512×512" });
}
if (existsSync("docs/play-store/feature-graphic.png")) {
  playSources.push({
    id: "feature",
    src: "docs/play-store/feature-graphic.png",
    file: "feature-graphic.png",
    label: "Feature graphic 1024×500",
  });
}
const shotDir = "docs/play-store/screenshots";
const shots = existsSync(shotDir)
  ? readdirSync(shotDir)
      .filter((f) => f.endsWith(".png"))
      .sort()
  : [];
for (const f of shots) {
  playSources.push({
    id: `screenshot-${f.replace(".png", "")}`,
    src: join(shotDir, f),
    file: `screenshots/${f}`,
    label: `Screenshot ${f.replace(".png", "")}`,
  });
}
if (existsSync("docs/play-store/store-listing.md")) {
  playSources.push({
    id: "listing",
    src: "docs/play-store/store-listing.md",
    file: "store-listing.md",
    label: "Store listing text",
  });
}

const listing = JSON.parse(readFileSync("docs/play-store/listing.json", "utf8"));
const playFiles = [];
const playAssets = [];
for (const item of playSources) {
  const bytes = size(item.src);
  const hash = sha256(item.src);
  mkdirSync(dirname(join(PLAY_DIR, item.file)), { recursive: true });
  copyFileSync(item.src, join(PLAY_DIR, item.file));
  const record = { id: item.id, file: item.file, label: item.label, bytes, sha256: hash };
  if (item.file.startsWith("screenshots/")) {
    const meta = await sharp(item.src).metadata();
    record.width = meta.width;
    record.height = meta.height;
    playAssets.push(record);
  } else {
    record.url = `/downloads/play-store/${item.file}`;
    playAssets.push(record);
  }
}

// The APK and AAB are also repeated inside the Play folder, so every upload
// file has a link in one place.
for (const id of ["apk-play", "aab-play"]) {
  const e = entries.find((x) => x.id === id);
  if (!e || !e.hosted) continue;
  copyFileSync(join("artifacts", e.file), join(PLAY_DIR, e.file));
  playFiles.push({
    id: e.id,
    file: e.file,
    label: id === "aab-play" ? "Upload to Play: signed AAB" : "Install or test: signed APK",
    bytes: e.bytes,
    sha256: e.sha256,
    url: `/downloads/play-store/${e.file}`,
    ...(id === "aab-play" ? { attachment: true } : {}),
  });
}

const playManifest = {
  ...listing,
  icon: playAssets.find((a) => a.id === "icon") ?? null,
  featureGraphic: playAssets.find((a) => a.id === "feature") ?? null,
  screenshots: playAssets.filter((a) => a.id.startsWith("screenshot-")),
  listingText: playAssets.find((a) => a.id === "listing") ?? null,
  assets: playAssets,
  files: playFiles,
};
writeFileSync(join(PLAY_DIR, "manifest.json"), JSON.stringify(playManifest, null, 2) + "\n");

writeFileSync("public/downloads/manifest.json", JSON.stringify(entries, null, 2) + "\n");
writeFileSync("artifacts/SHA256SUMS.txt", sums.join("\n") + (sums.length ? "\n" : ""));
console.log(`write-downloads: ${entries.length} artifacts, ${entries.filter((e) => e.hosted).length} hosted`);
for (const e of entries) console.log(`  ${e.file} ${e.bytes} ${e.hosted ? "hosted" : "build-only"}`);
console.log(`write-downloads: ${playAssets.length} Play assets, ${playFiles.length} Play upload files`);
