const express= require('express');
const noteModel=require('./models/note.model');
const app=express()
app.use(express.json())


//Creates a new entry in the database
app.post('/notes', async (req,res)=>{
    const data = req.body;
    await noteModel.create({
        title:data.title,
        description:data.description,
    })
    res.status(201).json({
        message:"Note created Successfully"
    })
})

//GET Method
app.get('/notes',async (req,res)=>{

    //.find() always returns an array []
    const notes= await noteModel.find()
    if(notes.length>0)
    {res.status(200).json({
        message:'All Notes Fetched',
        notes:notes
    })}
    else{
        res.status(200).json({
            message:'No Notes',
            success:false,
            notes:notes
        })
    }
})







module.exports=app;