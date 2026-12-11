// Generates all FLIXZA brand rasters from vector source. Run: npm run icons
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(join(root, "icons"), { recursive: true });

const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#f0b64a"/><path d="M17 13h31v10H27v26H17z" fill="#17210f"/><path d="M31 28a11 11 0 0 1 0 22z" fill="#17210f"/></svg>`;
const full = (k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#f0b64a"/><g transform="translate(32 32) scale(${k}) translate(-32 -32)"><path d="M17 13h31v10H27v26H17z" fill="#17210f"/><path d="M31 28a11 11 0 0 1 0 22z" fill="#17210f"/></g></svg>`;
const bleed = full(0.7), apple = full(0.85);
const word = (ink) => `<g fill="none" stroke="${ink}" stroke-width="6"><path d="M14 6C7 4 5 9 5 16V46M0 22H15" transform="translate(0 0)"/><path d="M0 4V46" transform="translate(25 0)"/><path d="M0 22V46M0 10V11" transform="translate(37 0)"/><path d="M0 22 20 46M20 22 0 46" transform="translate(49 0)"/><path d="M0 22H19L0 46H20" transform="translate(79 0)"/><path d="M21 34a10.5 12 0 1 0-21 0a10.5 12 0 1 0 21 0M21 22V46" transform="translate(109 0)"/></g>`;
const lockup = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64"><rect width="64" height="64" rx="14" fill="#f0b64a"/><path d="M17 13h31v10H27v26H17z" fill="#17210f"/><path d="M31 28a11 11 0 0 1 0 22z" fill="#17210f"/><g transform="translate(86 7)">${word(ink)}</g></svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

writeFileSync(join(root, "icons/favicon.svg"), tile);
writeFileSync(join(root, "icons/logo-mark.svg"), tile);
writeFileSync(join(root, "icons/logo-on-light.svg"), lockup("#0f2326"));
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
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#0b1719"/><g transform="translate(180 215) scale(3.1)"><rect width="64" height="64" rx="14" fill="#f0b64a"/><path d="M17 13h31v10H27v26H17z" fill="#17210f"/><path d="M31 28a11 11 0 0 1 0 22z" fill="#17210f"/></g><g transform="translate(450 205) scale(4.1)">${word("#eef3ef")}</g></svg>`;
writeFileSync(join(root, "og.png"), await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer());
console.log("FLIXZA icons generated →", root);
