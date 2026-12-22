const express= require('express');
const userModel = require('../model/user.model');
const router= express.Router()
const jwt=require('jsonwebtoken')
require('dotenv').config()

//!POST METHOD-> for the register
router.post('/register',async(req,res)=>{
    const {username,password}=req.body;
    const user = await userModel.create({
        username,
        password
    })
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)

    res.status(201).json({
        message:'User Created Successfully',
        user,
        token
    })

})

//LOGIN

router.post('/login',async(req,res)=>{
    const {username,password}=req.body;

    const user=await userModel.findOne({
        username:username
    })

    if(!user){
        return res.status(401).json({
            message:'user not found'
        })
    }

    const isPasswordValid= password === user.password;
    if(!isPasswordValid) return res.status(401).json({
        message:'Invalid Password'
    })

    res.status(200).json({
        message:'user Logged in successfully'
    })

})


// auth/user
router.get('/user',async(req,res)=>{
    const {token}=req.body
    //checking if token is coming in the req.body or not
    //although its not a good method to do so
    if(!token) return res.status(401).json({
        message:'Unauthorized'
    })
   try{

     const decoded=jwt.verify(token,process.env.JWT_SECRET)

        const user= await userModel.findOne({
            _id:decoded.id
        }).select('-password -__v')

        res.status(200).json({
            message:'user data fetched successfully',
            user

        })

   }catch{
    res.status(401).json({
        message:'Unauthorized Access - Invalid token'
    })
   }
})


// router.get('/',async(req,res)=>{
//     res.json({
//         message:'Home Page'
//     })
// })

module.exports=router