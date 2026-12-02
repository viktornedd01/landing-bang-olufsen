import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = path.resolve('src/assets/images');
const widths = [480, 960, 1440];

const entries = await fs.readdir(inputDir, { withFileTypes: true });
const pngFiles = entries
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.png'))
  .map((entry) => entry.name)
  .filter((name) => !/-\d+w\.png$/i.test(name));

for (const file of pngFiles) {
  const baseName = path.basename(file, path.extname(file));
  const fullPath = path.join(inputDir, file);
  const metadata = await sharp(fullPath).metadata();
  const originalWidth = metadata.width || 1440;
  const targetWidths = [...new Set(widths.filter((w) => w <= originalWidth))];

  if (targetWidths.length === 0) {
    targetWidths.push(originalWidth);
  }

  for (const width of targetWidths) {
    const avifOut = path.join(inputDir, `${baseName}-${width}w.avif`);
    const webpOut = path.join(inputDir, `${baseName}-${width}w.webp`);
    const pngOut = path.join(inputDir, `${baseName}-${width}w.png`);

    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 65 })
      .toFile(avifOut);

    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpOut);

    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(pngOut);
  }
}

console.log(
  `Processed ${pngFiles.length} PNG images into AVIF, WebP, and responsive PNG variants.`,
);
