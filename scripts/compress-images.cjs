const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'src', 'assets');
const outputDir = path.join(assetsDir, 'optimized');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Get all image files
const imageFiles = fs.readdirSync(assetsDir).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png'].includes(ext);
});

console.log(`Found ${imageFiles.length} images to compress...`);

async function compressImage(filename) {
    const inputPath = path.join(assetsDir, filename);
    const ext = path.extname(filename).toLowerCase();
    const baseName = path.basename(filename, ext);
    const outputPath = path.join(outputDir, `${baseName}.jpg`);

    try {
        const stats = fs.statSync(inputPath);
        const originalSize = (stats.size / 1024 / 1024).toFixed(2);

        await sharp(inputPath)
            .resize(1200, 800, { // Resize to max dimensions while maintaining aspect ratio
                fit: 'inside',
                withoutEnlargement: true
            })
            .jpeg({ quality: 80 }) // Convert to JPEG with 80% quality
            .toFile(outputPath);

        const newStats = fs.statSync(outputPath);
        const newSize = (newStats.size / 1024 / 1024).toFixed(2);

        console.log(`✓ ${filename}: ${originalSize}MB → ${newSize}MB`);
    } catch (error) {
        console.error(`✗ Error compressing ${filename}:`, error.message);
    }
}

async function main() {
    console.log('\nStarting image compression...\n');

    for (const file of imageFiles) {
        await compressImage(file);
    }

    console.log('\n✓ Compression complete! Optimized images saved to:', outputDir);
    console.log('\nTo use the optimized images, update your imports in Page4.jsx to use the optimized folder.');
}

main();
