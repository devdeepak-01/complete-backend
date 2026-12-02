//This file main task is to create a server
const express= require('express');
const app= express();

//to convert into readable format any data comes into request.body
app.use(express.json())

//array to store the notes
const notes=[];

//sending data from the frontend to backend
app.post('/notes',(req,res)=>{
   notes.push(req.body)
    res.status(201).json({message:'Note created successfully'})
})

//sending data from the server to the frontend
app.get('/getAllNotes',(req,res)=>{
    res.status(200).json({
        message:'Notes fetched successfully',
        notes:notes
    })
})

//Deleting the notes from the express app which uses the index
//for dynamic part we use :
app.delete('/notes/:index',(req,res)=>{
   const index= req.params.index;
   delete notes[index];
   res.status(200).json({
    message:'Note deleted successfully'
   })
})

//Updating the notes using the patch method of HTTP
app.patch('/notes/:index',(req,res)=>{
    const index=req.params.index;
    const {title,description}=req.body
    notes[index].title=title;
    notes[index].description=description
    res.status(200).json({
        message:'Notes Updated successfully'
    })
})


module.exports=app;
