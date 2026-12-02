import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = path.resolve('src/assets/images');
const outputDir = path.resolve('public/assets/images');
const widths = [480, 960, 1440];

await fs.mkdir(outputDir, { recursive: true });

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

  // Копіюємо оригінал PNG у public/assets/images для fallback src
  await fs.copyFile(fullPath, path.join(outputDir, `${baseName}.png`));

  for (const width of targetWidths) {
    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 65 })
      .toFile(path.join(outputDir, `${baseName}-${width}w.avif`));

    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outputDir, `${baseName}-${width}w.webp`));

    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(path.join(outputDir, `${baseName}-${width}w.png`));
  }
}

console.log(
  `Processed ${pngFiles.length} PNG images into public/assets/images (AVIF, WebP, PNG).`,
);