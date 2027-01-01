"use client";
import {useState} from "react";
import {QRCodeSVG} from "qrcode.react";
import {locationQuery,placeLink,routeLink} from "@/lib/wedding-locations";
type Details={ceremony:string;ceremony_time:string;reception:string;reception_time:string};
function Venue({type,address,time}:{type:"ceremony"|"reception";address:string;time:string}){
 const ceremony=type==="ceremony";
 return <article className="venue-card">
  <div className="venue-icon" aria-hidden="true">{ceremony?"♧":"❋"}</div>
  <h3>{ceremony?"The Ceremony":"The Reception"}</h3>
  <p className="event-time">{time}</p>
  <p className="venue-address">{address}</p>
  <div className="venue-qr"><QRCodeSVG value={placeLink(address)} size={150} level="M" marginSize={4} bgColor="#ffffff" fgColor="#253e34" title={ceremony?"QR code for ceremony location":"QR code for reception location"}/></div>
  <p className="qr-caption">Scan for directions</p>
  <a className="secondary map-button" href={placeLink(address)} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
 </article>
}
export function WeddingLocations({info}:{info:Details}){
 const [tab,setTab]=useState<"route"|"ceremony"|"reception">("route");
 const origin=locationQuery(info.ceremony),destination=locationQuery(info.reception);
 const mapUrl=tab==="route"?"https://maps.google.com/maps?"+new URLSearchParams({saddr:origin,daddr:destination,output:"embed"}):"https://maps.google.com/maps?"+new URLSearchParams({q:tab==="ceremony"?origin:destination,z:"16",output:"embed"});
 const link=tab==="route"?routeLink(info.ceremony,info.reception):placeLink(tab==="ceremony"?info.ceremony:info.reception);
 return <section className="section venue-section" id="details">
 <p className="eyebrow">Save the date</p><h2>Our Wedding Day</h2><p className="intro">Friday, September 10, 2027</p>
 <div className="venue-grid"><Venue type="ceremony" address={info.ceremony} time={info.ceremony_time}/><Venue type="reception" address={info.reception} time={info.reception_time}/></div>
 <div className="map-section" id="location">
 <p className="eyebrow">Find your way</p><h2>From the ceremony to the celebration</h2>
 <p className="intro">A little guide to our wedding venues in Antipolo.</p>
 <div className="map-card">
 <div className="map-tabs" role="group" aria-label="Select map view">{([["route","Both venues"],["ceremony","Ceremony"],["reception","Reception"]] as const).map(([v,l])=><button className={tab===v?"active":""} aria-pressed={tab===v} key={v} onClick={()=>setTab(v)}>{l}</button>)}</div>
 <iframe key={mapUrl} className="venue-map" title={tab==="route"?"Map directions from ceremony to reception":tab==="ceremony"?"Map of ceremony venue":"Map of reception venue"} src={mapUrl} loading="lazy" referrerPolicy="no-referrer" allowFullScreen/>
 <div className="map-legend"><div><span className="pin ceremony-pin">1</span><span>Ceremony</span></div><div className="legend-line"/><div><span className="pin reception-pin">2</span><span>Reception</span></div></div>
 <a className="button" href={link} target="_blank" rel="noopener noreferrer">{tab==="route"?"Get driving directions":"Open location in Google Maps"}</a>
 <p className="map-caption">For the most accurate route and travel time, use Google Maps on the day.</p>
 </div></div></section>
}
