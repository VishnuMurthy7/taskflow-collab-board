import {create} from "zustand";
export type Task={_id:string;title:string;description?:string;labels?:string[];column:string;board:string;order:number};
export type Column={_id:string;title:string;board:string;order:number};
type State={boards:any[];columns:Column[];tasks:Task[];activeBoard:string;set:(v:Partial<State>)=>void};
export const useStore=create<State>(set=>({boards:[],columns:[],tasks:[],activeBoard:"",set:v=>set(v)}));
