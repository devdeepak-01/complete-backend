require('dotenv').config()
const mongoose = require('mongoose')

async function dbConnect(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected To DB ');
    
}
module.exports= dbConnect;