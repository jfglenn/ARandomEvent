// 1. cd wedding
// 2. node compress-and-webp.js

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'public/images/convert');
const outputDir = path.join(__dirname, 'public/images-compressed');

// Create output folder if it doesn't exist
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

// Get all jpg/png files
const files = fs.readdirSync(inputDir).filter(f => /\.(jpe?g|png)$/i.test(f));

if (files.length === 0) {
  console.log('No images found in', inputDir);
  process.exit();
}

(async () => {
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const baseName = path.parse(file).name;
    const ext = path.parse(file).ext.toLowerCase();

    try {
      // Apply EXIF orientation and get metadata
      const image = sharp(inputPath).rotate(); // This automatically applies EXIF orientation
      const metadata = await image.metadata();

      // Compress original format
      let outputPath = path.join(outputDir, file);
      if (metadata.format === 'jpeg') {
        await image.jpeg({ quality: 75 }).toFile(outputPath);
      } else if (metadata.format === 'png') {
        await image.png({ compressionLevel: 9 }).toFile(outputPath);
      }

      // Convert to WebP with orientation preserved
      outputPath = path.join(outputDir, baseName + '.webp');
      await sharp(inputPath)
        .rotate() // Apply EXIF orientation
        .resize({ width: 1920, withoutEnlargement: true }) // Don't upscale smaller images
        .webp({ quality: 80 })
        .toFile(outputPath);

      console.log(`✅ Compressed & converted: ${file} → WebP`);
    } catch (err) {
      console.error(`❌ Failed: ${file}`, err);
    }
  }

  console.log('🎉 All images processed!');
})();