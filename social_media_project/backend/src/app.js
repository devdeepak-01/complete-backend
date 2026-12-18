const express = require('express');
const multer = require('multer');
const cors= require('cors')
const uploadFile = require('./services/storage.service');
const processImage = require('./services/imageprocessing.service');
const postModel = require('./model/post.model');



const app = express();

app.use(express.json());
app.use(cors())
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

app.post('/create-post', upload.single('image'), async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: 'Please upload an image'
            });
        }

        // Step 1: Get original image buffer
        const originalBuffer = req.file.buffer;

        // Step 2: Compress and resize image
        const processedBuffer = await processImage(originalBuffer);

        // Step 3: Upload processed image to ImageKit
        const result = await uploadFile(
            processedBuffer,
            `image-${Date.now()}.webp`
        );
        //Storing the URL in the DB
        const post= await postModel.create({
            image:result.url,
            caption:req.body.caption
        })

        // Step 4: Send response
        return res.status(201).json({
            success: true,
            message: 'Image uploaded successfully',
            post
        });

    } catch (error) {

        console.error('Image upload error:', error);

        return res.status(500).json({
            success: false,
            message: 'Image processing or upload failed'
        });
    }

});

//GET all the Posts

app.get('/posts',async(req,res)=>{
    const posts= await postModel.find()
    res.status(200).json({
        message:'Posts Fetched Successfully',
        posts
    })
})

module.exports = app;