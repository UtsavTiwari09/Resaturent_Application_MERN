import express from "express"
import cors from "cors"
import {connectDB} from "./config/db.js"
import cookieParser from "cookie-parser"
import authRoutes from "./routes/authRoutes.js"
import dotenv from "dotenv"
dotenv.config()

const app=express()


connectDB();
app.use(express.json());
app.use(cors());
app.use(cookieParser());

const PORT=process.env.PORT || 5000;

app.get("/",(req,res)=> {
    res.send("Hello from Server");
});

app.use("/api/auth",authRoutes)
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
