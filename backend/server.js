import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './src/config/db.js';
import './src/config/passport.js';
import passport from 'passport';
import cron from 'node-cron';

import studentRouter from "./src/routes/studentRoute.js";
import educatorRouter from './src/routes/educatorRoute.js';
import { stripeWebhook } from './src/controllers/enrollmentControllers.js';
// import rateLimiter from './src/middlewares/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 8012

connectDB();
// connectRedis();

app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173', // Replace with your frontend URL
        process.env.ADMIN_URL || 'http://localhost:5174' // Replace with your second frontend URL 
    ],
    credentials: true
}));

// Stripe webhook MUST come before express.json()
app.post(
    process.env.STRIPE_WEBHOOK_ENDPOINT || "/api/v1/student/stripe-webhook",
    express.raw({ type: "application/json" }),
    stripeWebhook
);

app.use(express.json({limit:"50kb"}));
app.use(express.urlencoded({extended: true, limit: "50kb"}));
app.use(express.static('public/temp'));
app.use(cookieParser());
app.use(passport.initialize());
// app.use(rateLimiter); // Apply rate limiter middleware globally, it will block requests that exceed the limit

app.get('/api', (req,res) =>{
    res.send('API is working');
});

app.use('/api/v1/student', studentRouter);
app.use('/api/v1/educator', educatorRouter);

app.listen(PORT, ()=>{
    console.log(`Server is running on this port ${PORT}`);
});