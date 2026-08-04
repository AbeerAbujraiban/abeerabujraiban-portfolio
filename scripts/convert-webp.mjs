/**
 * Converts all PNG/JPG images in public/designs and public/certificates to WebP.
 * - Max 1024px on the long edge (never upscales)
 * - Quality 83 (good balance of size vs. fidelity for design work)
 * - Originals are kept in place as backup
 * - WebP files are written alongside as <basename>.webp
 */

import sharp from "sharp";
import { readdir, stat, writeFile } from "node:fs/promises";
import { statSync } from "node:fs";
import { join, extname, basename } from "node:path";

const TARGETS = [
  "public/designs",
  "public/certificates",
];
const MAX_DIM  = 1024;
const QUALITY  = 83;
const SRC_EXTS = new Set([".png", ".jpg", ".jpeg"]);

function kb(bytes) {
  return (bytes / 1024).toFixed(1);
}
function pct(before, after) {
  return (((before - after) / before) * 100).toFixed(1);
}

let grandBefore = 0;
let grandAfter  = 0;

for (const dir of TARGETS) {
  const files = (await readdir(dir)).filter((f) => SRC_EXTS.has(extname(f).toLowerCase()));

  let dirBefore = 0;
  let dirAfter  = 0;
  const rows = [];

  for (const file of files) {
    const input  = join(dir, file);
    const output = join(dir, basename(file, extname(file)) + ".webp");
    const before = statSync(input).size;

    await sharp(input)
      .resize(MAX_DIM, MAX_DIM, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 4 })
      .toFile(output);

    const after = statSync(output).size;
    dirBefore  += before;
    dirAfter   += after;
    rows.push({ file, before, after });
  }

  grandBefore += dirBefore;
  grandAfter  += dirAfter;

  console.log(`\n📁 ${dir} (${files.length} files)`);
  console.log("─".repeat(62));
  for (const r of rows) {
    const flag = r.after > r.before ? "⚠ " : "  ";
    console.log(
      `${flag}${r.file.padEnd(38)} ${kb(r.before).padStart(9)} KB  →  ${kb(r.after).padStart(7)} KB  (-${pct(r.before, r.after)}%)`
    );
  }
  console.log("─".repeat(62));
  console.log(
    `  DIR TOTAL                              ${kb(dirBefore).padStart(9)} KB  →  ${kb(dirAfter).padStart(7)} KB  (-${pct(dirBefore, dirAfter)}%)`
  );
}

console.log("\n" + "═".repeat(62));
console.log(
  `  GRAND TOTAL                           ${kb(grandBefore).padStart(9)} KB  →  ${kb(grandAfter).padStart(7)} KB  (-${pct(grandBefore, grandAfter)}%)`
);
console.log("  Originals kept in place as backup.");
console.log("  Next: update data/designs.ts + data/portfolio.ts paths to .webp");
