const express= require('express')

const router= express.Router();
//Using middle ware here between router and api
router.use((req,res,next)=>{
    console.log(`This middle ware is between the router and the api`);
   //Without using the next() the api request doesn't frwds
    next();
    
})

router.get('/',async(req,res)=>{
    res.json({
        message:"Welcome to the index page",
    })
})

module.exports=router

/** More types of middleware:
 * 1. Application Middle ware=>example express.json()
 * 2. Router level Middleware=>express.Router
 * 3.Error Handling Middle ware: (err, req,res,next)
 * 4. Third party middle ware such as CORS
 * 
 * */