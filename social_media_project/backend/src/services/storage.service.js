const ImageKit = require('@imagekit/nodejs');
require('dotenv').config();

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(buffer, fileName) {

    const result = await client.files.upload({
        file: buffer.toString('base64'),
        fileName: fileName,
        useUniqueFileName: true
    });

    return result;
}

module.exports = uploadFile;