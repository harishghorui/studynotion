
import express from 'express';
const app = express();

import userRoutes from './routes/User.js';
import profileRoutes from './routes/Profile.js';
// import paymentRoutes from './routes/Payment.js';
import courseRoutes from './routes/Course.js';

import dbConnect from './configs/database.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { cloudinaryConnect } from './configs/cloudinary.js';
import fileUpload from 'express-fileupload';
import dotenv from 'dotenv'

//Config env
dotenv.config();

// Start Server
const PORT = process.env.PORT;
try {
    app.listen(PORT, () => {
        console.log("App Started at PORT:", PORT);
    })
}
catch (err) {
    console.log("Server connection failed:", err)
}

//Connect DB
dbConnect();

// Connect Cloudinary
cloudinaryConnect();

// Middlewares
app.use(express.json()); // body parser
app.use(cookieParser());
app.use(
    cors({
        origin:"http://localhost:3000",
        credentials:true
    })
)
app.use(
    fileUpload({
        useTempFiles:true,
        tempFileDir:"/tmp"
    })
)

// Routes
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/course', courseRoutes);
// app.use('/api/v1/payment', paymentRoutes);


// Default Route
app.use('/', (req, res) => {
    return res.json({
        success:true,
        message:"Welcome to StudyNotion"
    })
})

