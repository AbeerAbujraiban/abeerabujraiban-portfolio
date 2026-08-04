/**
 * Converts all source design images to WebP and generates designs.ts data.
 * Usage: node scripts/convert-designs.mjs
 */

import sharp from "sharp";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const SOURCE = "C:\\Users\\VICTUS\\Desktop\\Abeer_Design\\New folder (3)";
const DEST = path.join(ROOT, "public", "designs");
const MAX_EDGE = 1024;

// Subfolders in the exact order from the directory listing, with ASCII slugs
const FOLDERS = [
  { name: "Oatmeal Store",                slug: "oatmeal-store",    label: "Oatmeal Store design" },
  { name: "Mini crepe factory",            slug: "mini-crepe",       label: "Mini Crepe Factory design" },
  { name: "Magical Gallery",               slug: "magical-gallery",  label: "Magical Gallery design" },
  { name: "مفكرة قمر", slug: "qamar",   label: "Qamar Notebook design" },
  { name: "عصرة",      slug: "asara",            label: "Asara Juice design" },
  { name: "others",                        slug: "others",           label: "Design work" },
  { name: "LWC",                           slug: "lwc",              label: "LWC design" },
  { name: "Ghirass",                       slug: "ghirass",          label: "Ghirass design" },
  { name: "E invitations",                 slug: "e-invitations",    label: "E-Invitation design" },
  { name: "Dr slim",                       slug: "dr-slim",          label: "Dr Slim design" },
  { name: "Jordanian volunteer program",   slug: "jvp",              label: "JVP design" },
  { name: "illustration",                  slug: "illustration",     label: "Illustration" },
  { name: "Graduation Books",              slug: "graduation-books", label: "Graduation Books design" },
];

async function computeOutputSize(inputW, inputH) {
  if (inputW <= MAX_EDGE && inputH <= MAX_EDGE) return { w: inputW, h: inputH };
  if (inputW >= inputH) {
    return { w: MAX_EDGE, h: Math.round(inputH * MAX_EDGE / inputW) };
  }
  return { w: Math.round(inputW * MAX_EDGE / inputH), h: MAX_EDGE };
}

async function main() {
  // Clear and recreate dest directory
  await fs.rm(DEST, { recursive: true, force: true });
  await fs.mkdir(DEST, { recursive: true });

  const entries = []; // { id, src, width, height, alt }
  let total = 0;

  for (const folder of FOLDERS) {
    const folderPath = path.join(SOURCE, folder.name);
    let files;
    try {
      files = await fs.readdir(folderPath);
    } catch {
      console.warn(`  SKIP: folder not found — ${folder.name}`);
      continue;
    }

    // Filter to images, sort strictly by leading number
    const imageFiles = files
      .filter((f) => /\.(jpg|jpeg|png|webp|bmp|tiff|gif)$/i.test(f))
      .sort((a, b) => {
        const nA = parseInt(a.match(/^(\d+)/)?.[1] ?? "0", 10);
        const nB = parseInt(b.match(/^(\d+)/)?.[1] ?? "0", 10);
        return nA - nB;
      });

    console.log(`\n${folder.name} (${imageFiles.length} images)`);

    for (let i = 0; i < imageFiles.length; i++) {
      const srcFile = imageFiles[i];
      const srcPath = path.join(folderPath, srcFile);
      const n = String(i + 1).padStart(2, "0");
      const outName = `${folder.slug}-${n}.webp`;
      const destPath = path.join(DEST, outName);

      const meta = await sharp(srcPath).metadata();
      const iW = meta.width ?? MAX_EDGE;
      const iH = meta.height ?? MAX_EDGE;
      const { w, h } = await computeOutputSize(iW, iH);

      await sharp(srcPath)
        .resize(MAX_EDGE, MAX_EDGE, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(destPath);

      entries.push({ id: `${folder.slug}-${i + 1}`, src: `/designs/${outName}`, width: w, height: h, alt: `${folder.label} ${i + 1}` });
      total++;
      process.stdout.write(`  ✓ ${srcFile.padEnd(14)} → ${outName}  (${w}×${h})\n`);
    }
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`Total: ${total} images across ${FOLDERS.length} folders`);

  // Generate data/designs.ts entries section
  const tsLines = entries.map(
    (e) =>
      `  { id: "${e.id}", src: "${e.src}", width: ${e.width}, height: ${e.height}, alt: "${e.alt}" },`
  );

  console.log("\n─── Paste into data/designs.ts ───");
  console.log(tsLines.join("\n"));
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
