// Buat salinan 640 px untuk foto yang tampil kecil di beranda: npm run images:small
import { existsSync, readdirSync } from "node:fs";
import sharp from "sharp";

for (const folder of ["achievement", "portfolio", "team"].map((f) => `public/static/images/${f}`))
  for (const file of readdirSync(folder).filter((f) => f.endsWith(".webp") && !f.endsWith("-640.webp"))) {
    const small = `${folder}/${file.replace(".webp", "-640.webp")}`;
    if (!existsSync(small) && (await sharp(`${folder}/${file}`).metadata()).width > 640) await sharp(`${folder}/${file}`).resize({ width: 640 }).webp({ quality: 78 }).toFile(small);
  }
