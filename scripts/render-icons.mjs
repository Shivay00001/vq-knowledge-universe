// Render the SVG app icon to PNG sizes for the PWA and the extension.
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";

mkdirSync("public/icons", { recursive: true });
mkdirSync("packaging/extension/icons", { recursive: true });

const svg = readFileSync("public/icon.svg");
const maskable = Buffer.from(
  readFileSync("public/icon.svg", "utf8")
    .replace(
      /<rect width="512" height="512" fill="#0a1020"\/>/,
      '<rect width="512" height="512" fill="#0a1020"/><g transform="translate(256 256) scale(0.78) translate(-256 -256)">',
    )
    .replace("</svg>", "</g></svg>"),
);

async function shot(src, size, file) {
  await sharp(src, { density: 384 }).resize(size, size).png().toFile(file);
  console.log(file);
}

await shot(svg, 512, "public/icons/icon-512.png");
await shot(svg, 192, "public/icons/icon-192.png");
await shot(svg, 32, "public/icons/favicon-32.png");
await shot(svg, 180, "public/icons/apple-touch-icon.png");
await shot(maskable, 512, "public/icons/icon-maskable-512.png");
for (const size of [16, 32, 48, 128]) {
  await shot(svg, size, `packaging/extension/icons/icon-${size}.png`);
}
console.log("icons: written");
