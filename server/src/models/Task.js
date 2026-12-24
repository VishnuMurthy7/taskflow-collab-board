import mongoose from "mongoose";
const taskSchema=new mongoose.Schema({title:{type:String,required:true,trim:true},description:{type:String,default:""},labels:[String],column:{type:mongoose.Schema.Types.ObjectId,ref:"Column",required:true},board:{type:mongoose.Schema.Types.ObjectId,ref:"Board",required:true},order:{type:Number,default:0},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}},{timestamps:true});
export default mongoose.model("Task",taskSchema);
