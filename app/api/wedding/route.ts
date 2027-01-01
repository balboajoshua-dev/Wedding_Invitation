import {env} from "cloudflare:workers";
import {weddingDefaults as defaults} from "@/lib/wedding-locations";
export const dynamic="force-dynamic";
function answer(data:unknown,status=200){return Response.json(data,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}})}
const db=()=>env.DB!;
function authorized(req:Request){const secret=(env as unknown as {ADMIN_PASSWORD?:string}).ADMIN_PASSWORD;return !!secret&&req.headers.get("Authorization")==="Bearer "+secret;}
const valid=(x:unknown,max=200)=>typeof x==="string"&&x.trim().length>0&&x.length<=max;
export async function GET(req:Request){
 try{
 const u=new URL(req.url), mode=u.searchParams.get("mode");
 const saved=await db().prepare("SELECT * FROM details WHERE id=1").first();
 const info=saved?{...saved,ceremony:(saved.ceremony==="Kingdom Hall — to be confirmed"||saved.ceremony==="Kingdom Hall, H5HP+6PG, Lorenzo Sumulong Memorial Circle, E. Rodriguez Avenue, Antipolo, 1870 Rizal, Philippines")?defaults.ceremony:saved.ceremony,reception:saved.reception==="Venue to be announced"?defaults.reception:saved.reception}:defaults;
 if(mode==="admin"){if(!authorized(req))return answer({error:"Invalid organizer password."},401);const {results}=await db().prepare("SELECT * FROM guests ORDER BY name COLLATE NOCASE").all();return answer({info,guests:results});}
 if(mode==="guest"){
  const id=u.searchParams.get("code");
  if(id&&/^[0-9a-f]{32}$/i.test(id)){const guest=await db().prepare("SELECT * FROM guests WHERE id=?").bind(id).first();return guest?answer({guest}):answer({error:"Invitation not found."},404);}
  const name=u.searchParams.get("name")?.trim();
  if(!name||name.length<2||name.length>200)return answer({error:"Enter at least two letters of your name."},400);
  const exact=await db().prepare("SELECT * FROM guests WHERE lower(trim(name))=lower(?) LIMIT 21").bind(name).all();
  const {results}=exact.results.length?exact:await db().prepare("SELECT * FROM guests WHERE instr(lower(trim(name)),lower(?))>0 ORDER BY name COLLATE NOCASE LIMIT 21").bind(name).all();
  if(!results.length)return answer({error:"We couldn't find that name. Check the spelling or contact the couple."},404);
  if(results.length===1)return answer({guest:results[0]});
  return answer({matches:results.slice(0,20).map(guest=>({id:guest.id,name:guest.name,seats:guest.seats})),moreMatches:results.length>20});
 }
 return answer({info});
 }catch{return answer({error:"Unable to load wedding information. Please try again."},500)}
}
export async function POST(req:Request){
 try{
 const b=await req.json() as Record<string,any>;
 if(b.action==="respond"){const {id,status,count,note}=b;const attending=status==="accepted"||status==="zoom";if(typeof id!=="string"||id.length!==32||!["accepted","declined","zoom"].includes(status)||!Number.isInteger(count)||typeof note!=="string"||note.length>1000||(attending?count<1:count!==0))return answer({error:"Please check your response."},400);
 const r=await db().prepare("UPDATE guests SET status=?,count=?,note=? WHERE id=? AND seats>=?").bind(status,count,note,id,count).run();return r.meta.changes?answer({ok:true}):answer({error:"Invalid invitation or too many seats."},400);}
 if(!authorized(req))return answer({error:"Invalid organizer password."},401);
 if(b.action==="import"){
  if(!Array.isArray(b.names)||!b.names.length||b.names.length>500||!b.names.every((name:unknown)=>valid(name)))return answer({error:"Import between 1 and 500 valid guest names."},400);
  const {results:existing}=await db().prepare("SELECT name FROM guests").all();
  const seen=new Set(existing.map(guest=>String(guest.name).trim().toLowerCase()));
  const names:string[]=[];
  let skipped=0;
  for(const value of b.names as string[]){
   const guestName=value.trim(),key=guestName.toLowerCase();
   if(seen.has(key)){skipped++;continue;}
   seen.add(key);names.push(guestName);
  }
  if(names.length)await db().batch(names.map(guestName=>db().prepare("INSERT INTO guests(id,name,seats) VALUES(?,?,1)").bind(crypto.randomUUID().replaceAll("-",""),guestName)));
  return answer({imported:names.length,skipped});
 }
 if(b.action==="add"){if(!valid(b.name)||!Number.isInteger(b.seats)||b.seats<1||b.seats>99)return answer({error:"Enter a name and 1–99 seats."},400);const id=crypto.randomUUID().replaceAll("-","");await db().prepare("INSERT INTO guests(id,name,seats) VALUES(?,?,?)").bind(id,b.name.trim(),b.seats).run();return answer({ok:true,id});}
 if(b.action==="edit"){if(!valid(b.name)||!Number.isInteger(b.seats)||b.seats<1||b.seats>99)return answer({error:"Enter a name and 1–99 seats."},400);const r=await db().prepare("UPDATE guests SET name=?, seats=? WHERE id=? AND count<=?").bind(b.name.trim(),b.seats,b.id,b.seats).run();return r.meta.changes?answer({ok:true}):answer({error:"Seat limit cannot be below the confirmed count."},400);}
 if(b.action==="delete"){await db().prepare("DELETE FROM guests WHERE id=?").bind(b.id).run();return answer({ok:true});}
 if(b.action==="details"){const keys=["ceremony","ceremony_time","reception","reception_time","deadline"];if(!keys.every(k=>valid(b[k],400)))return answer({error:"Complete all fields."},400);await db().prepare("INSERT INTO details(id,ceremony,ceremony_time,reception,reception_time,deadline) VALUES(1,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET ceremony=excluded.ceremony,ceremony_time=excluded.ceremony_time,reception=excluded.reception,reception_time=excluded.reception_time,deadline=excluded.deadline").bind(...keys.map(k=>b[k].trim())).run();return answer({ok:true});}
 return answer({error:"Unknown action."},400);
 }catch{return answer({error:"Something went wrong. Please try again."},500)}
}
