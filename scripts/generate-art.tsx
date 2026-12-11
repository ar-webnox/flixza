// Renders every title's key art to a static, cacheable SVG. Run: npx tsx scripts/generate-art.tsx
import React from "react";
import { mkdirSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import * as catalog from "../src/lib/catalog";
import { Artwork } from "./art-source";

const titles = Object.values(catalog).filter(Array.isArray).flat().filter((t: any) => t?.motif) as catalog.Title[];
mkdirSync("public/art", { recursive: true });
for (const item of titles)
  for (const variant of ["poster", "backdrop"] as const) {
    const svg = renderToStaticMarkup(<Artwork item={item} variant={variant} showTitle={false} />);
    writeFileSync(`public/art/${item.slug}-${variant[0]}.svg`, svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
  }
console.log("art:", titles.length, "titles");
