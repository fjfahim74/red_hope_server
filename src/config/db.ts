import mongoose from "mongoose";
import env from "./env";

const connectDB = async () => {
    try {
        await mongoose.connect(env.DATABASE_URL, {
            dbName: "red_hope",
        });

        console.log(
            `MongoDB connected successfully: ${mongoose.connection.name}`
        );
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
};

export default connectDB;