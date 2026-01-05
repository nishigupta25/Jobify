const Job=require('../models/Job')
const {StatusCodes}= require('http-status-codes')
const { CustomAPIError } = require('../errors/custom-api');

const getAllJobs= async(req,res)=>{
    const jobs = await Job.find({ createdBy: req.user.userId }).sort('createdAt')
  res.status(StatusCodes.OK).json({ jobs, count: jobs.length })
}
const getJob= async(req,res)=>{
    const userId=req.user.userId;
    const jobId=req.params.id;
     const job = await Job.findOne({
    _id: jobId,
    createdBy: userId,
  })
  if (!job) {
    throw new CustomAPIError(`No job with id ${jobId}`,StatusCodes.NOT_FOUND)
  }
  res.status(StatusCodes.OK).json({ job })
}
const createJob= async(req,res)=>{
    req.body.createdBy=req.user.userId;
    const job= await Job.create(req.body);
    res.status(StatusCodes.CREATED).json({job})
}
const updateJob= async(req,res)=>{
    const {company,position}=req.body;
    const userId=req.user.userId
    const jobId=req.params.id;
      if (company === '' || position === '') {
    throw new CustomAPIError('Company or Position fields cannot be empty',StatusCodes.BAD_REQUEST)
     }
     const job = await Job.findByIdAndUpdate(
    { _id: jobId, createdBy: userId },
    req.body,
    { new: true, runValidators: true }
  )
  if (!job) {
    throw new CustomAPIError(`No job with id ${jobId}`,StatusCodes.NOT_FOUND)
  }
  res.status(StatusCodes.OK).json({ job })
    res.send("update job")
}
const deleteJob= async(req,res)=>{
     const userId=req.user.userId;
    const jobId=req.params.id;
      const job = await Job.findByIdAndDelete({
    _id: jobId,
    createdBy: userId,
  })
  if (!job) {
      throw new CustomAPIError(`No job with id ${jobId}`,StatusCodes.NOT_FOUND)
}
  res.status(StatusCodes.OK).send()
}
module.exports={
    getAllJobs,getJob,createJob,updateJob,deleteJob
}