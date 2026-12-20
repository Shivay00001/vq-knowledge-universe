// Build the /download page data and copy hostable files under the 25 MB limit.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 25 * 1024 * 1024;
mkdirSync("public/downloads", { recursive: true });
mkdirSync("artifacts", { recursive: true });

const known = [
  {
    id: "apk",
    file: "KnowledgeUniverse-1.0.0.apk",
    title: "Knowledge Universe — Android APK",
    platform: "Android 7+ · signed release · universal",
    note: "Signed release build. Install it directly; you may need to allow installs from your browser.",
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
  const bytes = statSync(full).size;
  const sha256 = createHash("sha256").update(readFileSync(full)).digest("hex");
  const hosted = bytes <= LIMIT;
  if (hosted) copyFileSync(full, join("public/downloads", item.file));
  entries.push({ id: item.id, title: item.title, platform: item.platform, file: item.file, bytes, sha256, hosted, note: item.note });
  sums.push(`${sha256}  ${item.file}  (${bytes} bytes)`);
}

writeFileSync("public/downloads/manifest.json", JSON.stringify(entries, null, 2) + "\n");
writeFileSync("artifacts/SHA256SUMS.txt", sums.join("\n") + (sums.length ? "\n" : ""));
console.log(`write-downloads: ${entries.length} artifacts, ${entries.filter((e) => e.hosted).length} hosted`);
for (const e of entries) console.log(`  ${e.file} ${e.bytes} ${e.hosted ? "hosted" : "build-only"}`);
