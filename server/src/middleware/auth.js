import jwt from "jsonwebtoken";
export function requireAuth(req,res,next){const token=req.cookies?.token;if(!token)return res.status(401).json({success:false,message:"Login required"});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next();}catch{return res.status(401).json({success:false,message:"Session expired. Please log in again."});}}
