 "use client";
import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from "react";
export type Track={id:string;time?:string;title:string;artist:string;duration:number;cover?:string;channel:string};
type Ctx={current:Track|null;playing:boolean;volume:number;progress:number;queue:Track[];play:(t:Track,list?:Track[])=>void;toggle:()=>void;setVolume:(n:number)=>void;seek:(n:number)=>void;favorite:(id:string)=>Promise<boolean>};
const Context=createContext<Ctx|null>(null);
export function PlayerProvider({children}:{children:React.ReactNode}){const [current,setCurrent]=useState<Track|null>(null);const [playing,setPlaying]=useState(false);const [volume,setVol]=useState(.72);const [progress,setProgress]=useState(0);const [queue,setQueue]=useState<Track[]>([]);const audio=useRef<HTMLAudioElement|null>(null);
useEffect(()=>{const v=localStorage.getItem("dedfm-volume");if(v)setVol(Number(v));},[]);
useEffect(()=>{if(!audio.current){audio.current=new Audio();audio.current.volume=volume;audio.current.addEventListener("timeupdate",()=>setProgress(audio.current?.currentTime||0));audio.current.addEventListener("ended",()=>setPlaying(false));}audio.current.volume=volume;},[volume]);
const play=useCallback((t:Track,list?:Track[])=>{setCurrent(t);setQueue(list||[t]);setProgress(0);setPlaying(true);if(audio.current){audio.current.pause();audio.current.src=`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3`;audio.current.currentTime=0;audio.current.play().catch(()=>setPlaying(false));}},[]);
const toggle=()=>{if(!current)return;if(audio.current){if(playing)audio.current.pause();else audio.current.play().catch(()=>{});}setPlaying(v=>!v);};
const setVolume=(n:number)=>{setVol(n);localStorage.setItem("dedfm-volume",String(n));};
const seek=(n:number)=>{if(audio.current&&Number.isFinite(audio.current.duration))audio.current.currentTime=n*audio.current.duration;};
const favorite=async(id:string)=>{const token=localStorage.getItem("dedfm-token");if(!token)return false;const r=await fetch(`/api/favorites/${id}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})});return r.ok;};
return <Context.Provider value={{current,playing,volume,progress,queue,play,toggle,setVolume,seek,favorite}}>{children}</Context.Provider>}
export function usePlayer(){const v=useContext(Context);if(!v)throw new Error("PlayerProvider missing");return v;}
