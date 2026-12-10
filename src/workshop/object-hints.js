import {placeRackPoint,room,toPage} from './layout.js';

// Smooth closed contour coordinates (source 1445×1088) for the four clickable
// workshop groups: dresses, sewing machine, arched bookcase as a whole, and
// the four fabric rolls as a whole.
const contours={
 dresses:[
  [136,411],[106,425],[92,453],[96,480],[126,492],[122,535],[96,608],[74,672],
  [78,696],[124,712],[188,720],[256,712],[288,694],[294,660],[338,642],[374,626],
  [364,580],[342,516],[322,462],[326,418],[320,372],[306,374],[298,402],[266,402],
  [254,372],[238,376],[234,414],[198,402],[168,395],
 ].map(placeRackPoint),
 machine:[
  [514,462],[524,439],[552,433],[614,436],[628,422],[648,423],[654,444],
  [672,460],[682,488],[680,540],[664,553],[592,544],[528,534],[515,516],[514,486],
 ],
 bookshelf:[
  [768,262],[786,229],[824,214],[864,179],[902,166],[936,163],[972,171],
  [1006,188],[1042,223],[1086,246],[1132,270],[1139,362],[1136,464],
  [1120,564],[1102,654],[1068,692],[1064,752],[986,740],[880,722],
  [772,704],[770,554],[768,402],
 ],
 fabrics:[
  [1102,694],[1118,590],[1134,484],[1148,456],[1174,446],[1202,462],
  [1230,456],[1256,472],[1286,464],[1312,480],[1340,474],[1366,498],
  [1352,612],[1336,722],[1308,741],[1238,726],[1168,710],
 ],
};

// Convert control points into a smooth closed quadratic-Bezier SVG path so
// glow edges curve organically along painted silhouettes with zero sharp corners.
function smoothLoop(sourcePoints){
 const pts=sourcePoints.map(toPage);
 const n=pts.length;
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const start=mid(pts[n-1],pts[0]);
 let d=`M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
 for(let i=0;i<n;i++){
  const curr=pts[i],next=pts[(i+1)%n],m=mid(curr,next);
  d+=` Q${curr[0].toFixed(1)} ${curr[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
 }
 return d+' Z';
}

export const glowCycle=4600;
export const glowGroups=Object.keys(contours);
export const kindToGlowGroup={dress:'dresses',machine:'machine',book:'bookshelf',fabric:'fabrics'};

export function toGlowGroup(kindOrGroup){
 if(Object.hasOwn(contours,kindOrGroup))return kindOrGroup;
 return kindToGlowGroup[kindOrGroup]||null;
}

export function glowGroupBounds(groupId){
 const [width,height]=room.size;
 const pts=contours[groupId].map(toPage);
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const pad=96;
 const x=Math.max(0,Math.floor(Math.min(...xs)-pad));
 const y=Math.max(0,Math.floor(Math.min(...ys)-pad));
 const right=Math.min(width,Math.ceil(Math.max(...xs)+pad));
 const bottom=Math.min(height,Math.ceil(Math.max(...ys)+pad));
 return {x,y,width:right-x,height:bottom-y};
}

function auraFilters(id){
 // Pure feathered Gaussian blur filters (no hard operator="out" clip) so
 // rich champagne-gold & pearl light radiates seamlessly along both sides of
 // each contour edge — clearly noticeable yet completely free of hard lines.
 return `<filter id="${id}-outer" filterUnits="userSpaceOnUse" x="0" y="0" width="${room.size[0]}" height="${room.size[1]}">
   <feGaussianBlur stdDeviation="18"/>
  </filter>
  <filter id="${id}-mid" filterUnits="userSpaceOnUse" x="0" y="0" width="${room.size[0]}" height="${room.size[1]}">
   <feGaussianBlur stdDeviation="9"/>
  </filter>
  <filter id="${id}-inner" filterUnits="userSpaceOnUse" x="0" y="0" width="${room.size[0]}" height="${room.size[1]}">
   <feGaussianBlur stdDeviation="4"/>
  </filter>`;
}

function groups(id,activeGroups=glowGroups){
 const active=new Set(activeGroups);
 return Object.entries(contours).filter(([groupId])=>active.has(groupId)).map(([groupId,points])=>{
  const d=smoothLoop(points);
  return `<g data-glow-group="${groupId}">
   <path d="${d}" fill="none" stroke="#ffcf48" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity=".80" filter="url(#${id}-outer)"/>
   <path d="${d}" fill="none" stroke="#ffe98a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".92" filter="url(#${id}-mid)"/>
   <path d="${d}" fill="none" stroke="#fffef2" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity=".92" filter="url(#${id}-inner)"/>
  </g>`;
 }).join('');
}

export function objectGlowSvg(id,phase=0,activeGroups=glowGroups){
 const activeSet=new Set(activeGroups);
 const active=glowGroups.filter(groupId=>activeSet.has(groupId));
 if(!active.length)return '';
 const [width,height]=room.size;
 return `<svg xmlns="http://www.w3.org/2000/svg" class="workshop-object-hints" style="--hint-delay:-${phase}ms" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>${auraFilters(id)}</defs>${groups(id,active)}</svg>`;
}

let nextId=0;
export class ObjectHints {
 constructor(){
  this.shapeId='workshop-light-'+(++nextId);
  this.entered=null;
  this.visited=new Set();
 }
 setVisible(visible){
  if(!visible)this.entered=null;
  else this.entered??=performance.now();
 }
 markVisited(kindOrGroup){
  const group=toGlowGroup(kindOrGroup);
  if(!group||this.visited.has(group))return false;
  this.visited.add(group);
  return true;
 }
 activeGroups(){
  return glowGroups.filter(group=>!this.visited.has(group));
 }
 hasRemaining(){
  return this.visited.size<glowGroups.length;
 }
 markup(){
  if(this.entered==null||!this.hasRemaining())return '';
  // Rebuilding controls during a visit preserves the breathing phase.
  return objectGlowSvg(this.shapeId,(performance.now()-this.entered)%glowCycle,this.activeGroups());
 }
}
