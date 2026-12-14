const express=require('express');
const indexRoutes = require('./routes/index.route');
const app=express();

//Using middle wares in between the app and router
app.use((req,res,next)=>{
    console.log(`Middle ware between the app and the router`);
    next();
    

})

app.use('/',indexRoutes)







module.exports=app;