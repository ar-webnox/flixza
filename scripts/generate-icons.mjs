// Generates all FLIXZA brand rasters from vector source. Run: npm run icons
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(join(root, "icons"), { recursive: true });

const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#4527c4"/><path d="M20 49V18.5H47" fill="none" stroke="#fff" stroke-width="8"/><path d="M24 33.5H41" fill="none" stroke="#9fd0ff" stroke-width="8"/></svg>`;
const full = (k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#4527c4"/><g transform="translate(32 32) scale(${k}) translate(-31.5 -31.75)"><path d="M20 49V18.5H47" fill="none" stroke="#fff" stroke-width="8"/><path d="M24 33.5H41" fill="none" stroke="#9fd0ff" stroke-width="8"/></g></svg>`;
const bleed = full(0.85), apple = full(1);
const word = (ink) => `<svg width="183" height="40" viewBox="-1 0 183 40" fill="none" stroke="${ink}" stroke-width="7" stroke-miterlimit="8"><path d="M3.5 40V3.5H24M3.5 20H21" transform="translate(0 0)"/><path d="M3.5 0V36.5H22" transform="translate(33 0)"/><path d="M3.5 0V40" transform="translate(62 0)"/><path d="M.4 -4 31.6 44M31.6 -4 .4 44" transform="translate(76 0)"/><path d="M1 3.5H25L3.5 36.5H27" transform="translate(115 0)"/><path d="M1 44 16 0 31 44M8 29H24" transform="translate(148 0)"/></svg>`;
const lockup = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 0 183 40">${word(ink)}</svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

writeFileSync(join(root, "icons/favicon.svg"), tile);
writeFileSync(join(root, "icons/logo-mark.svg"), tile);
writeFileSync(join(root, "icons/logo-on-light.svg"), lockup("#12102e"));
writeFileSync(join(root, "icons/logo-on-dark.svg"), lockup("#ffffff"));

const out = {
  "icons/icon-192.png": await png(tile, 192),
  "icons/icon-512.png": await png(tile, 512),
  "icons/maskable-512.png": await png(bleed, 512),
  "icons/apple-touch-icon.png": await png(apple, 180),
};
for (const [f, b] of Object.entries(out)) writeFileSync(join(root, f), b);

// favicon.ico – PNG-compressed entries (16, 32, 48)
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((s) => png(tile, s)));
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = imgs.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0); e.writeUInt8(sizes[i], 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8); e.writeUInt32LE(offset, 12); offset += img.length; return e;
});
writeFileSync(join(root, "favicon.ico"), Buffer.concat([head, ...dir, ...imgs]));

// Open Graph card 1200×630
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#090b1f"/><g transform="translate(240 235) scale(4)">${word("#f5f4ff")}</g></svg>`;
writeFileSync(join(root, "og.png"), await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer());
console.log("FLIXZA icons generated →", root);
