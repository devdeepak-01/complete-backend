const express = require('express');



//creating a server
const app=express();
const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port no ${PORT}`);
    
})
app.get('/',(req,res)=>{
    res.send('Hello')
})
app.get('/about',(req,res)=>{
    res.send('About Page')
})