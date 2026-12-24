import Board from "../models/Board.js";
export async function ensureBoardMember(boardId,userId){const board=await Board.findOne({_id:boardId,members:userId});return board;}
export function fail(res,status,message){return res.status(status).json({success:false,message});}
