import mongoose from "mongoose";

export const connectDB=async(req,res)=>
{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("DataBase Connected Successfully");
    }catch(error)
    {
        console.log(`Error in Connecting ${error}`);
    }
}