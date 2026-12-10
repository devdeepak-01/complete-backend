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

    //.find() always returns an array of Objects[{}]
    const notes= await noteModel.find()
    //findOne() returns object only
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

//DELETE Method => ID use by req.params.id
app.delete('/notes/:id', async(req,res)=>{
    const id= req.params.id;
    await noteModel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({
        message:`Note deleted with id ${id}`,
        success:true
    })

})

//PATCH=> using id to update

app.patch('/notes/:id', async(req,res)=>{
    const id=req.params.id
    const description=req.body.description
    //Takes two object,
    //First Object takes on which basis want to find
    //Second object take the updated value
    await noteModel.findOneAndUpdate({
        _id:id
    },{
        description:description
    })
    res.status(201).json({
        message:'Data Updated'
    })
})









module.exports=app;