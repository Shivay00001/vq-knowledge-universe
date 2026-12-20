// Generate Android launcher icons and adaptive foregrounds from public/icon.svg.
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RES = "android/app/src/main/res";
const svgText = readFileSync("public/icon.svg", "utf8");
const svg = Buffer.from(svgText);

// Foreground: same art without the navy plate, inside the adaptive safe zone.
const foreground = Buffer.from(
  svgText
    .replace(/<rect width="512" height="512" fill="#0a1020"\/>/, "")
    .replace(/<\/svg>$/, "</svg>"),
);

const dens = [
  ["mdpi", 1],
  ["hdpi", 1.5],
  ["xhdpi", 2],
  ["xxhdpi", 3],
  ["xxxhdpi", 4],
];

async function out(src, size, file, padTo) {
  let img = sharp(src, { density: 384 }).resize(size, size, { fit: "contain" });
  if (padTo) {
    const pad = Math.round((padTo - size) / 2);
    img = sharp(await img.png().toBuffer()).extend({
      top: pad, bottom: pad, left: pad, right: pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
  }
  await img.png().toFile(file);
}

for (const [name, scale] of dens) {
  const dir = `${RES}/mipmap-${name}`;
  mkdirSync(dir, { recursive: true });
  const icon = Math.round(48 * scale);
  const fg = Math.round(108 * scale);
  await out(svg, icon, `${dir}/ic_launcher.png`);
  await out(svg, icon, `${dir}/ic_launcher_round.png`);
  await out(foreground, Math.round(fg * 0.66), `${dir}/ic_launcher_foreground.png`, fg);
}

mkdirSync(`${RES}/mipmap-anydpi-v26`, { recursive: true });
mkdirSync(`${RES}/values`, { recursive: true });
const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;
writeFileSync(`${RES}/mipmap-anydpi-v26/ic_launcher.xml`, adaptive);
writeFileSync(`${RES}/mipmap-anydpi-v26/ic_launcher_round.xml`, adaptive);
writeFileSync(
  `${RES}/values/ic_launcher_background.xml`,
  `<resources>\n    <color name="ic_launcher_background">#0a1020</color>\n</resources>\n`,
);
console.log("android-res: icons written");
