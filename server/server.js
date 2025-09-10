import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/db/db.js';


// Create Server
const app = express();


//Middleware setup 
dotenv.config();
app.use(express.json());


//Routes




connectDB().then(() => {
    app.listen(process.env.PORT || 5500, () => {
        console.log(`Server is running at port : ${process.env.PORT}`)
    })
    app.on("error",(error) => {
        console.log("ERR: ",error);
        throw error;
    });
}).catch((error) => {
    console.log('MongoDB connection failed !!! ', error)
})