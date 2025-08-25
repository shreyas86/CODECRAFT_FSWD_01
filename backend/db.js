import mongoose from "mongoose";

export const connectdb=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/codecraft")
        console.log("data base connected");
    } catch (error) {
        console.log("error :",error);
        
    }
}