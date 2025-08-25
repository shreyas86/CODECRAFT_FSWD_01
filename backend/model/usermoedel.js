import mongoose from "mongoose";
import bcrypt from "bcrypt"
const userschma = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true,
        unique:true
    },
    password: {
        type: String,
        require: true

    }
}, {
    timestamps: true
})

userschma.pre("save",async function (next) {
    if(!this.isModified("password")) return next();
this.password = await bcrypt.hash(this.password, 10);
    next();
})

userschma.methods.comparepassword=async function (userpass) {
    return await bcrypt.compare(userpass,this.password)
}
const usermodel=mongoose.model("user",userschma)
export default usermodel;