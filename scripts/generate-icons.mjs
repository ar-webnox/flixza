// Generates all FLIXZA brand rasters from vector source. Run: npm run icons
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(join(root, "icons"), { recursive: true });

const defs = `<defs>
<linearGradient id="t" x1="6" y1="2" x2="60" y2="64" gradientUnits="userSpaceOnUse"><stop stop-color="#8b5cff"/><stop offset=".55" stop-color="#6d3bf0"/><stop offset="1" stop-color="#d946c0"/></linearGradient>
<linearGradient id="p" x1="31" y1="28" x2="48" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#8ff3ff"/><stop offset="1" stop-color="#2dd4e8"/></linearGradient></defs>`;
const glyph = `<path d="M19 49V15h27" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M31.5 28.5 47 36 31.5 43.5Z" fill="url(#p)" stroke="url(#p)" stroke-width="2.5" stroke-linejoin="round"/>`;

/** Rounded tile (any) */
const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${defs}<rect width="64" height="64" rx="16" fill="url(#t)"/><rect x=".75" y=".75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>${glyph}</svg>`;
/** Full-bleed with glyph inside the maskable safe zone (≈ 60%) */
const bleed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${defs}<rect width="64" height="64" fill="url(#t)"/><g transform="translate(32 32) scale(.62) translate(-32 -32.5)">${glyph}</g></svg>`;
/** Apple icons must be opaque full-bleed squares; iOS rounds them itself */
const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${defs}<rect width="64" height="64" fill="url(#t)"/><g transform="translate(32 32) scale(.8) translate(-32 -32.5)">${glyph}</g></svg>`;

const LETTERS = [
  ["M0 46V0H22M0 20H16", 0], ["M0 -6V40H22", 36], ["M0 -6V46", 72],
  ["M-3.9 -6 29.9 46M29.9 -6-3.9 46", 86, true], ["M-3 0H24L0 40H27", 128],
  ["M-1.95 46 14.95 -6M11.05 -6 28 46M4.2 27H21.8", 166],
];
const word = (ink) => `<defs><clipPath id="c"><rect x="-12" y="-3" width="230" height="46"/></clipPath><linearGradient id="x" x1="-4" y1="0" x2="30" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#8b5cff"/><stop offset="1" stop-color="#d946c0"/></linearGradient></defs><g clip-path="url(#c)" fill="none" stroke-width="6" stroke-miterlimit="8">${LETTERS.map(([d, x, a]) => `<path d="${d}" transform="translate(${x} 0)" stroke="${a ? "url(#x)" : ink}"/>`).join("")}</g>`;

const lockup = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 64"><g>${tile.replace(/^<svg[^>]*>|<\/svg>$/g, "").replace(/id="t"/g, 'id="t2"').replace(/id="p"/g, 'id="p2"').replace(/url\(#t\)/g, "url(#t2)").replace(/url\(#p\)/g, "url(#p2)")}</g><g transform="translate(84 15) scale(.9)"><svg viewBox="-6 -5 208 54" width="187" height="49">${word(ink)}</svg></g></svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

writeFileSync(join(root, "icons/favicon.svg"), tile);
writeFileSync(join(root, "icons/logo-mark.svg"), tile);
writeFileSync(join(root, "icons/logo-on-light.svg"), lockup("#17122b"));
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
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs>
<radialGradient id="a" cx=".2" cy="0" r="1"><stop stop-color="#8b5cff" stop-opacity=".55"/><stop offset="1" stop-color="#8b5cff" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="1" cy="1" r=".8"><stop stop-color="#d946c0" stop-opacity=".45"/><stop offset="1" stop-color="#d946c0" stop-opacity="0"/></radialGradient>
<radialGradient id="c2" cx=".85" cy=".1" r=".6"><stop stop-color="#2dd4e8" stop-opacity=".28"/><stop offset="1" stop-color="#2dd4e8" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#07060c"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/><rect width="1200" height="630" fill="url(#c2)"/>
<g transform="translate(120 200) scale(3.2)">${tile.replace(/^<svg[^>]*>|<\/svg>$/g, "").replace(/id="t"/g, 'id="t3"').replace(/id="p"/g, 'id="p3"').replace(/url\(#t\)/g, "url(#t3)").replace(/url\(#p\)/g, "url(#p3)")}</g>
<g transform="translate(380 250) scale(3.15)"><svg viewBox="-6 -5 208 54" width="208" height="54">${word("#f4f2ff")}</svg></g></svg>`;
writeFileSync(join(root, "og.png"), await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer());
console.log("FLIXZA icons generated →", root);
