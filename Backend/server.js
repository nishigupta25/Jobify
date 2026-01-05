require('dotenv').config();
require('express-async-errors');
const express=require('express');
const authRoutes=require('./routes/auth')
const jobsRoutes=require('./routes/jobs')
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
const authenticateuser=require('./middleware/authentication')


const app=express();
const connectDB=require('./db/connect')
app.use(express.json());


app.use('/api/v1/auth',authRoutes);
app.use('/api/v1/jobs',authenticateuser,jobsRoutes);
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

const start= async()=>{
    try{
        await connectDB(process.env.MONGO_URI)
        app.listen(port,console.log("SERVER LISTENING ON PORT 3000"));
    }
    catch(err){
        console.log(err);
    }
}
start();

