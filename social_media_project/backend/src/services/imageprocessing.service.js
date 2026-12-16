const sharp = require('sharp');

async function processImage(buffer) {

    const processedImage = await sharp(buffer)
        .rotate()
        .resize({
            width: 2000,
            height: 2000,
            fit: 'inside',
            withoutEnlargement: true
        })
        .webp({
            quality: 80
        })
        .toBuffer();

    return processedImage;
}

module.exports = processImage;