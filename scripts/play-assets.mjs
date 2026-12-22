// Render the Play icon and feature graphic. No alpha: Play rejects a transparent icon.
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";

mkdirSync("docs/play-store", { recursive: true });

const svg = readFileSync("public/icon.svg");
const INK = "#0a1020";

// Icon: 512x512, RGB, no alpha channel.
await sharp(svg, { density: 384 })
  .resize(512, 512)
  .flatten({ background: INK })
  .removeAlpha()
  .png({ compressionLevel: 9 })
  .toFile("docs/play-store/icon-512.png");

const feature = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <rect width="1024" height="500" fill="${INK}"/>
  <rect x="28" y="28" width="968" height="444" fill="none" stroke="#c9a227" stroke-width="3"/>
  <g transform="translate(78 96) scale(0.6)">
    <rect width="512" height="512" fill="${INK}"/>
    <rect x="20" y="20" width="472" height="472" fill="none" stroke="#c9a227" stroke-width="6"/>
    <path d="M120 168c44-16 94-10 136 18 42-28 92-34 136-18v196c-44-16-94-10-136 18-42-28-92-34-136-18V168z" fill="none" stroke="#f2e8d5" stroke-width="8" stroke-linejoin="round"/>
    <path d="M256 186v196" stroke="#c9a227" stroke-width="6"/>
    <path d="M150 210h72M150 244h72M150 278h58M290 210h72M290 244h72M290 278h58" stroke="#9aa4bd" stroke-width="7" stroke-linecap="round"/>
    <path d="M256 92l10 24 26 3-19 18 5 26-22-13-22 13 5-26-19-18 26-3 10-24z" fill="#c9a227"/>
  </g>
  <text x="440" y="190" font-family="EB Garamond, Georgia, serif" font-size="66" fill="#f2e8d5">Knowledge Universe</text>
  <text x="442" y="240" font-family="Inter, Helvetica, sans-serif" font-size="20" letter-spacing="3" fill="#c9a227">IMPOSSIBLE RESEARCH BOOK</text>
  <text x="442" y="306" font-family="Inter, Helvetica, sans-serif" font-size="22" fill="#9aa4bd">40 volumes · 16 domains · 1,167 branches</text>
  <text x="442" y="344" font-family="Inter, Helvetica, sans-serif" font-size="22" fill="#9aa4bd">640 Hindi notes · works offline</text>
  <text x="442" y="398" font-family="Inter, Helvetica, sans-serif" font-size="19" fill="#5c6784">No account · no ads · no analytics</text>
</svg>`;

await sharp(Buffer.from(feature), { density: 192 })
  .resize(1024, 500)
  .flatten({ background: INK })
  .removeAlpha()
  .png({ compressionLevel: 9 })
  .toFile("docs/play-store/feature-graphic.png");

const icon = await sharp("docs/play-store/icon-512.png").metadata();
const fg = await sharp("docs/play-store/feature-graphic.png").metadata();
console.log(`play-assets: icon ${icon.width}x${icon.height} channels=${icon.channels} hasAlpha=${icon.hasAlpha}`);
console.log(`play-assets: feature ${fg.width}x${fg.height} channels=${fg.channels} hasAlpha=${fg.hasAlpha}`);
