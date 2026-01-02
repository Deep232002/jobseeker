import User from "../models/User.js";
import jwt from "jsonwebtoken";
import dotenv, { config } from 'dotenv'

dotenv.config()


const generateToken=(id)=>{
    
    // console.log("JWT TOKEN:", process.env.JWT_TOKEN);
    return jwt.sign({id}, process.env.JWT_TOKEN, {expiresIn:"60d"})
}

//register new user
export const register=async(req,res)=>{
    console.log("forntend",req.body)
    try {
      const {name, email, password, avatar, role}=req.body;
      //check all field
       if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
      const userExists = await User.findOne({email});
      if(userExists) return res.status(400).json({message:"User already exists"}) 
        
    const user = await User.create({name, email, password, role, avatar})
    res.status(201).json({
    _id:user._id,
    name:user.name,
    email:user.email,
    avatar:user.avatar,
    role:user.role,
    token:generateToken(user._id),
    companyName:user.companyName || "",
    companyDesription:user.companyDescription || "",
    companyLogo:user.companyLogo || "",
    resume:user.resume || ""
    }) 

    } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
}

//login
export const login=async(req, res)=>{
 try {
    const{email, password}=req.body;
    const user=await User.findOne({email}).select("+password")
    
    if(!user || !(await user.matchPassword(password))){
        // console.log(user)
        return res.status(401).json({message:"Invalid email or password"})
    }
    res.status(201).json({
    _id:user._id,
    name:user.name,
    email:user.email,
    avatar:user.avatar,
    role:user.role,
    token:generateToken(user._id),
    companyName:user.companyName || "",
    componentDesription:user.companyDescription || "",
    companyLogo:user.companyLogo || "",
    resume:user.resume || ""
    }) 

    
 } catch (error) {
        res.status(500).json({message: error.message})
 }
}

export const getme=async(req, res)=>{

}

