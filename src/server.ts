import express from "express";
import dotenv from "dotenv";
import app from "./app";
import connectDB from "./config/db";
import env from "./config/env";

dotenv.config();

const PORT = env.port;

// connect database
connectDB();

app.use(express.json());

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
