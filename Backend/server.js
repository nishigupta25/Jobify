require('dotenv').config();
require('express-async-errors');
const express=require('express');
const helmet=require("helmet")
const cors=require("cors")
const xss = require("xss-clean")
const rateLimiter = require("express-rate-limit")
const authRoutes=require('./routes/auth')
const jobsRoutes=require('./routes/jobs')
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
const authenticateuser=require('./middleware/authentication')
const connectDB=require('./db/connect')

//App config
const app=express();
app.set('trust proxy',1);
app.use(rateLimiter({
windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100,
}))
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(xss())

//App routing
app.use('/api/v1/auth',authRoutes);
app.use('/api/v1/jobs',authenticateuser,jobsRoutes);
//App routing -post middleware
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

const start= async()=>{
    try{
        //db connect
        await connectDB(process.env.MONGO_URI)
        app.listen(port,console.log("SERVER LISTENING ON PORT 3000"));
    }
    catch(err){
        console.log(err);
    }
}
start();

