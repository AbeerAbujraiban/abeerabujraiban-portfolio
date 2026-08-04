import sharp from "sharp";
import { readdir } from "fs/promises";
import { join } from "path";

const src = "C:/Users/VICTUS/Desktop/Abeer_Design/Learno Preview";
const dst = "public/images/learno";

const files = (await readdir(src)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort((a, b) => {
  const na = parseInt(a);
  const nb = parseInt(b);
  return na - nb;
});

for (const file of files) {
  const num = parseInt(file);
  const outName = `learno-${num}.webp`;
  await sharp(join(src, file))
    .resize({ width: 1024, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(join(dst, outName));
  console.log(`Converted ${file} → ${outName}`);
}
console.log("Done.");
