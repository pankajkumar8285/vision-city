import express from 'express';
import { connectDB } from "./db/db.js";
import dotenv from 'dotenv'
import cors from "cors";
import cookieParser from 'cookie-parser';


// create server 
const app = express();

// middleware
app.use(express.json());
dotenv.config({ path: './env' });
app.use(cors({
  origin: process.env.CORS_ORIGIN ,
  credentials: true
}));
app.use(cookieParser())

//import routes
import userRoutes from './routes/user.routes.js'
import surveyRoutes from './routes/survey.routes.js'


//use routes
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/surveys', surveyRoutes);


const PORT = process.env.PORT;

connectDB().then(() => {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on the Port ${PORT}`);
        })
        app.on("error" ,(error) => {
            console.log("Error", error)
            throw error;
        })
    } catch (error) {
    
        console.log(`Mongodb connection failed !!! ${error}`)
    }
})
