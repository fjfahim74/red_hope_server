import express from "express";
import app from "./application";
import connectDB from "./config/db";
import env from "./config/env";

console.log("SERVER ENTRY LOADED");

const startServer = async () => {
    console.log("STARTING DATABASE CONNECTION");

    await connectDB();

    console.log("DATABASE CONNECTION COMPLETED");

    app.listen(env.PORT, () => {
        console.log(`Server is running on port ${env.PORT}`);
    });
};

startServer();