import {objects,room,toPage} from './layout.js';

// Place the brightest glints on painted details. Narrow neighbouring books
// share the softer reflected light so their spines remain legible.
const glints=new Map([
 ['dress-teacups',[91,337,1.12,-12]],
 ['dress-patchwork',[182,273,.89,14]],
 ['sewing-machine',[362,296,1.15,9]],
 ['book-patchwork',[625,193,1,-10]],
 ['book-rose-stripe',[581,285,.78,14]],
 ['book-horizontal-pink',[681,387,.88,-7]],
 ['fabric-strawberry',[789,328,.93,-11]],
 ['fabric-rose',[892,395,1.07,12]],
]);

function reflections(id){
 return objects.map(({id:objectId,kind,polygon})=>{
  const points=polygon.map(toPage);
  const x=points.reduce((sum,p)=>sum+p[0],0)/points.length;
  const y=points.reduce((sum,p)=>sum+p[1],0)/points.length;
  const radius={dress:92,machine:70,book:27,fabric:50}[kind];
  const spot=glints.get(objectId);
  const sparkle=spot?`<g transform="translate(${spot[0]} ${spot[1]}) rotate(${spot[3]}) scale(${spot[2]})"><g class="hint-radiance"><use href="#${id}-spark"/></g></g>`:'';
  return `<g data-reflection="${objectId}"><ellipse cx="${x}" cy="${y}" rx="${radius}" ry="${radius*(kind==='machine' ? .77 : 1.35)}" fill="url(#${id}-wash)"/>${sparkle}</g>`;
 }).join('');
}

function light(id){
 return `<radialGradient id="${id}-wash">
   <stop stop-color="#fff5da" stop-opacity=".20"/><stop offset="1" stop-color="#ffe9cd" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${id}-glow">
   <stop stop-color="#fffef2"/><stop offset=".17" stop-color="#fff8d9" stop-opacity=".94"/>
   <stop offset=".43" stop-color="#ffe8bf" stop-opacity=".48"/>
   <stop offset=".76" stop-color="#f6c9ba" stop-opacity=".15"/>
   <stop offset="1" stop-color="#f6c9ba" stop-opacity="0"/>
  </radialGradient>
  <g id="${id}-spark" fill="url(#${id}-glow)">
   <circle r="44"/>
   <ellipse rx="6" ry="49"/><ellipse rx="39" ry="5"/>
   <ellipse rx="4" ry="25" transform="rotate(48)"/><ellipse rx="3" ry="30" transform="rotate(-46)"/>
   <path fill="#fffef4" d="M0 -19 Q1 -2 13 0 Q1 2 0 19 Q-1 2 -13 0 Q-1 -2 0 -19Z"/>
   <circle cx="22" cy="-20" r="7"/><circle cx="-24" cy="14" r="5"/><circle cx="15" cy="24" r="4"/>
  </g>`;
}

let nextId=0;
export class ObjectHints {
 constructor(){this.shapeId='workshop-light-'+(++nextId);}
 setVisible(visible){
  if(!visible)this.entered=null;
  else this.entered??=performance.now();
 }
 markup(protectGuide=false){
  if(this.entered==null)return '';
  // Rebuilding controls as the guide arrives must preserve the pulse phase.
  const phase=(performance.now()-this.entered)%5000;
  const id=this.shapeId,maskId=id+'-guide';
  const mask=protectGuide?`<radialGradient id="${id}-fade"><stop offset=".86" stop-color="black"/><stop offset="1" stop-color="white"/></radialGradient><mask id="${maskId}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="672"><rect width="960" height="672" fill="white"/><ellipse data-guide-cutout rx=".55" ry=".76" transform="scale(0)" fill="url(#${id}-fade)"/></mask>`:'';
  return `<svg class="workshop-object-hints" style="--hint-delay:-${phase}ms" viewBox="0 0 ${room.size.join(' ')}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>${light(id)}${mask}</defs><g ${protectGuide?'mask="url(#'+maskId+')"':''}>${reflections(id)}</g></svg>`;
 }
}
