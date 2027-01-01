"use client";
import {useEffect,useState} from "react";

export function WeddingCountdown(){
 const [countdown,setCountdown]=useState<number|"wedding-day"|"married"|null>(null);
 useEffect(()=>{
  let timeout:number;
  const update=()=>{
   const now=new Date();
   const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(now);
   const datePart=(type:"year"|"month"|"day")=>Number(parts.find(part=>part.type===type)?.value);
   const days=Math.round((Date.UTC(2027,8,10)-Date.UTC(datePart("year"),datePart("month")-1,datePart("day")))/86400000);
   setCountdown(days>0?days:days===0?"wedding-day":"married");
   const dayInMs=86400000,manilaOffsetInMs=8*60*60*1000;
   timeout=window.setTimeout(update,dayInMs-((now.getTime()+manilaOffsetInMs)%dayInMs));
  };
  update();
  return()=>window.clearTimeout(timeout);
 },[]);
 return <div className="countdown"><span>{typeof countdown==="number"?countdown:countdown===null?"—":""}</span><div>{countdown==="wedding-day"?"It's our wedding day!":countdown==="married"?"We're married!":"days until our wedding"}</div></div>
}
