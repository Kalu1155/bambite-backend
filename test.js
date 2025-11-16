import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

console.log("URI:", process.env.MONGO_URI);   // <<< ADD THIS

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected 🚀"))
    .catch(err => console.error("MongoDB Error →", err));
