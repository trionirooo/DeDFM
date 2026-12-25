import fs from "node:fs/promises";
import path from "node:path";
export type Track={id:string;time?:string;title:string;artist:string;duration:number;cover?:string;channel:string};
export type Podcast={id:string;title:string;description:string;cover:string;episodesCount:number};
const dbPath=path.join(process.cwd(),"data","db.json");
export async function getDB(){return JSON.parse(await fs.readFile(dbPath,"utf8"));}
export function paginate<T>(items:T[],page:number,limit:number){const start=(page-1)*limit;return {items:items.slice(start,start+limit),page,hasMore:start+limit<items.length};}
