import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import agentRoutes from './routes/agentRoutes';
import authRoutes from './routes/authRoutes';
import sampleRoutes from './routes/sampleRoutes';
import { connectDB } from './utils/db';
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import hospitalRoutes from './routes/hospitalRoutes'


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database Connection
connectDB();

// Routes
app.use('/api/agents', agentRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/samples', sampleRoutes);
app.use('/api/hospitals', hospitalRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});