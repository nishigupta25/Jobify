const User = require('../models/User')
const jwt= require('jsonwebtoken')
const CustomAPIError = require("../errors/custom-api");
const { StatusCodes } = require('http-status-codes');
const auth=(req,res,next)=>{
    const AuthHeader=req.headers.authorization;
    if(!AuthHeader||!AuthHeader.startsWith("Bearer"))
        throw new CustomAPIError ('Authentication Invalid',StatusCodes.UNAUTHORIZED)
    
    const token =AuthHeader.split(" ")[1]

    try{
     const payload= jwt.verify(token,process.env.JWT_SECRET)
     req.user={userId:payload.userId,name:payload.name}
     next();
    }
    catch(err){
        throw new CustomAPIError ('Authentication Invalid',StatusCodes.UNAUTHORIZED)
    }
}
module.exports=auth