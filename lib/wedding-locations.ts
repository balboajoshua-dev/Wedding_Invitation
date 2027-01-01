export const ceremonyAddress = "Kingdom Hall of Jehovah’s Witnesses, H5PJ+GMR, L. Sumulong Memorial Circle, Antipolo, 1870 Rizal, Philippines";
export const receptionAddress = "Balai Paltok at Cristina Villas, Bankers Village III, Datu Kamatuan St., Antipolo, 1870 Rizal, Philippines";
export const weddingDefaults = {ceremony:ceremonyAddress,ceremony_time:"Time to be announced",reception:receptionAddress,reception_time:"Time to be announced",deadline:"To be announced"};
export function locationQuery(value:string) {
  if(value===ceremonyAddress) return "H5PJ+GMR, Antipolo, Rizal, Philippines";
  if(value===receptionAddress) return "Balai Paltok at Cristina Villas, Bankers Village III, Datu Kamatuan St., Antipolo, Rizal, Philippines";
  return value;
}
export function placeLink(value:string){
  const p=new URLSearchParams({api:"1",query:locationQuery(value)});
  if(value===ceremonyAddress)p.set("query_place_id","ChIJW_SSrVC_lzMRfoxaRp_2FjI");
  if(value===receptionAddress)p.set("query_place_id","ChIJpVRgxYu_lzMRJOM7W6mGShs");
  return "https://www.google.com/maps/search/?"+p;
}
export function routeLink(origin:string,destination:string){
  const p=new URLSearchParams({api:"1",origin:locationQuery(origin),destination:locationQuery(destination),travelmode:"driving"});
  if(origin===ceremonyAddress)p.set("origin_place_id","ChIJW_SSrVC_lzMRfoxaRp_2FjI");
  if(destination===receptionAddress)p.set("destination_place_id","ChIJpVRgxYu_lzMRJOM7W6mGShs");
  return "https://www.google.com/maps/dir/?"+p;
}
