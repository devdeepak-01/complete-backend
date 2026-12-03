const express = require('express');
const noteModel=require('./models/note.model')
const app=express();

//! We cannot get data in req.body until we use this middleware
app.use(express.json())


//Post method is used to get data from the front end to backend
app.post('/notes',async (req,res)=>{
    const data=req.body
    await noteModel.create({
        title:data.title,
        description:data.description
    })
    res.send(201).json({
        message:"note created Successfully"
    })
})

//GET Method is used to retrieve all the data from the database
app.get('/note',(req,res)=>{
    res.send(200).json({
        message:'All the notes fetched succesfully'
    })
})

//PATCH Method is used to UPDATE any existing data with the help of index
app.patch('/note/:index',(req,res)=>{
    const index=req.params.index;
    const {title,description}=req.body;

    res.send(200).json({
        message:'Note updated successfully'
    })
})

//DELETE Method is used to delete the Note with the help of index
app.delete('/note/:index',(req,res)=>{
    const index=req.params.index
    //delete index;
})


module.exports=app;