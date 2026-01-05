const User=require('../models/User')
const jwt=require('jsonwebtoken')
const {StatusCodes} =require('http-status-codes');
const { CustomAPIError } = require('../errors/custom-api');
const register= async(req,res)=>{
  const {name,email,password}=req.body;
  const user=await User.create({name,email,password});
  const token=user.createJWT();
  res.status(StatusCodes.CREATED).json({user:{name:user.name},token});    
}
const login= async(req,res)=>{
  const {email,password}=req.body;
   if(!email || !password){
    throw new CustomAPIError("Please provide valid Email and Password",StatusCodes.BAD_REQUEST)
   }
  const user=await User.findOne({email});
  if(!user)
    throw new CustomAPIError('Invalid Credentials',StatusCodes.UNAUTHORIZED)
  const isPasswordCorrect=await user.comparePassword(password);
  if(!isPasswordCorrect)
    throw new CustomAPIError('Invalid Credentials',StatusCodes.UNAUTHORIZED)
  const token =user.createJWT();
  res.status(StatusCodes.OK).json({user:{name:user.name},token});    
}
module.exports={
    register,login
}