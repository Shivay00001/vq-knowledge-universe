// Capture Play Store phone screenshots at 1080x1920 from the built app.
// Start the app first, e.g. `npm run dev` or `npm start`, or set BASE_URL.
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000";
const OUT = "docs/play-store/screenshots";
mkdirSync(OUT, { recursive: true });

const shots = [
  { file: "shot-1-home.png", path: "/", wait: 'text=Impossible Research Book' },
  { file: "shot-2-domain.png", path: "/u/a", wait: 'text=Universe & Cosmos' },
  {
    file: "shot-3-note.png",
    path: "/u/a?note=a-cosmology-big-bang-theory",
    wait: '[role="dialog"]',
  },
  { file: "shot-4-volume.png", path: "/v/v1#overview", wait: "[data-testid=volume-overview]" },
  { file: "shot-5-search.png", path: "/search?q=monsoon", wait: "[data-testid=search-hit]" },
  { file: "shot-6-today.png", path: "/today", wait: "[data-testid=pages-today]" },
];

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const context = await browser.newContext({
  viewport: { width: 540, height: 960 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: "en-IN",
  colorScheme: "dark",
});
const page = await context.newPage();

for (const shot of shots) {
  await page.goto(`${BASE}${shot.path}`, { waitUntil: "networkidle" });
  await page.waitForSelector(shot.wait, { timeout: 20_000 });
  await page.waitForTimeout(500);
  const path = `${OUT}/${shot.file}`;
  await page.screenshot({ path, fullPage: false });
  const dims = await page.evaluate(() => [window.innerWidth, window.innerHeight]);
  console.log(`${path} viewport=${dims[0]}x${dims[1]} at 2x`);
}

await browser.close();
console.log(`play-screenshots: ${shots.length} files at 1080x1920 in ${OUT}`);
