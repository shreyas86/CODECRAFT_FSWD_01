import  jwt  from "jsonwebtoken"
import usermodel from "../model/usermoedel.js";

const generatetoken=(id)=>{
    return jwt.sign({id},"secret",{ expiresIn: "1h" })
}
export const register=async(req,res)=>{
    const{name,email,password}=req.body;
    if(!name||!email ||!password){
        return res.Status(400).json({message:"All Field Required"});
    }
    try {
        const existinguser=await usermodel.findOne({email})
        if(existinguser){
            return res.Status(400).json({message:"user already exists"})
        }
        const user= await usermodel.create({
            name,
            email,
            password
        })
        res.status(201).json({
            id:user._id,
            user,
            token:generatetoken(user._id)
        })
    } catch (error) {
        res.status(500).json({
            message:"error registering user",
            Error:error.message,
        })
    }
}

export const login= async(req,res)=>{
    const{email,password}=req.body;
    if (!email || !password) {
        return res.status(400).json({message:"all field required"})
    }
    try {
        const user=await usermodel.findOne({email})
        if(!user || !(await user.comparepassword(password)) ){
            return res.status(400).json({message:"invalid credentials"})
        }
        res.status(200).json({id:user._id,user,token:generatetoken(user._id)})
    } catch (error) {
              res.status(500).json({ message: "error registering user", error: error.message })
  
    }
}
export const fiduser = async (req, res) => {
  try {
    // ✅ Here, make sure your middleware sets `req.user` or `req.userId`
    const user = await usermodel.findById(req.user._id).select("-password"); 
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};
