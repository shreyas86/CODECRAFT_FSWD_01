import express from "express"
import cors from "cors"
import { connectdb } from "./db.js"
import userrouter from "./router/userroute.js"
import messrouter from "./router/messageroute.js"
const app=express()
app.use(express.json())
app.use(cors(
   {  origin:['http://localhost:5174'],}
))
connectdb()
app.use("/api/user", userrouter)
app.use("/api/mes", messrouter)
app.listen(5000,()=>{
    console.log("server running on http://localhost:5000");
    
})