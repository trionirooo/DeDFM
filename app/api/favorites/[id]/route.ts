import {NextRequest,NextResponse} from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import {getDB} from "@/lib/db";
async function saveFavorite(id:string,add:boolean){
  const db=await getDB();
  db.favorites=add?Array.from(new Set([...db.favorites,id])):db.favorites.filter((x:string)=>x!==id);
  await fs.writeFile(path.join(process.cwd(),"data","db.json"),JSON.stringify(db,null,2),"utf8");
}
export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
  if(req.cookies.get("dedfm_token")?.value!=="demo-session")return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params;await saveFavorite(id,true);return NextResponse.json({ok:true,id});
}
export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
  if(req.cookies.get("dedfm_token")?.value!=="demo-session")return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params;await saveFavorite(id,false);return NextResponse.json({ok:true,id});
}