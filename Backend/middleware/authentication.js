const User = require('../models/User')
const jwt= require('jsonwebtoken')
const UnauthenticatedError = require("../errors/unauthenticated")
const auth=(req,res,next)=>{
    const AuthHeader=req.headers.authorization;
    if(!AuthHeader||!AuthHeader.startsWith("Bearer"))
        throw new UnauthenticatedError ('Authentication Invalid')
    
    const token =AuthHeader.split(" ")[1]

    try{
     const payload= jwt.verify(token,process.env.JWT_SECRET)
     req.user={userId:payload.userId,name:payload.name}
     next();
    }
    catch(err){
        throw new UnauthenticatedError('Authentication Invalid')

    }
}
module.exports=auth