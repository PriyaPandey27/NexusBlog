import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes("your_mongodb_connection")) {
            console.log("⚠️ Database connection skipped: Please provide a valid MONGODB_URI in server/.env to use database features.");
            return;
        }
        await mongoose.connect(`${process.env.MONGODB_URI}/nexusblog`);
        console.log("Database Connected");
    } catch (error) {
        console.error("Database connection error:", error);
    }
};

export default connectDB;