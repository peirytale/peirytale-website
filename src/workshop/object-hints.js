import {objects,room,toPage} from './layout.js';

// Whole-silhouette source coordinates (1445×1088) for the arched blue bookcase,
// traced along its scalloped crown, vertical sides and angled base.
const bookshelfContour=[
 [768,255],[774,239],[792,225],[822,217],[844,196],[870,178],[904,166],
 [934,163],[968,169],[1001,184],[1028,208],[1052,231],[1078,243],[1114,256],
 [1138,270],[1140,462],[1124,545],[1106,650],[1068,686],[1065,755],
 [770,704],[768,480],
];

const polyPoints=polygon=>polygon.map(toPage).map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// Four unified interactive aura groups: hanging dresses, sewing machine,
// the arched bookcase as a whole, and the four fabric rolls as a whole.
const glowGroups=[
 {id:'dresses',polygons:objects.filter(o=>o.kind==='dress').map(o=>o.polygon)},
 {id:'machine',polygons:objects.filter(o=>o.kind==='machine').map(o=>o.polygon)},
 {id:'bookshelf',polygons:[bookshelfContour]},
 {id:'fabrics',polygons:objects.filter(o=>o.kind==='fabric').map(o=>o.polygon)},
];

const GLOW_CYCLE_MS=4600;

function auraFilter(id){
 // Build a velvety two-layer halo strictly outside each group's combined
 // silhouette so painted watercolor patterns inside remain crisp while
 // a warm sunlit champagne-pearl aura breathes around the perimeter.
 return `<filter id="${id}-aura" filterUnits="userSpaceOnUse" x="0" y="0" width="${room.size[0]}" height="${room.size[1]}">
   <feMorphology in="SourceAlpha" operator="dilate" radius="2.8" result="dilated"/>
   <feGaussianBlur in="dilated" stdDeviation="16" result="wideBlur"/>
   <feColorMatrix in="wideBlur" type="matrix" values="0 0 0 0 1   0 0 0 0 0.85   0 0 0 0 0.42   0 0 0 1.85 0" result="warmAura"/>
   <feGaussianBlur in="dilated" stdDeviation="5" result="tightBlur"/>
   <feColorMatrix in="tightBlur" type="matrix" values="0 0 0 0 1   0 0 0 0 0.98   0 0 0 0 0.86   0 0 0 1.55 0" result="pearlRim"/>
   <feMerge result="combined">
    <feMergeNode in="warmAura"/>
    <feMergeNode in="pearlRim"/>
   </feMerge>
   <feComposite in="combined" in2="SourceAlpha" operator="out"/>
  </filter>`;
}

function groups(id){
 return glowGroups.map(({id:groupId,polygons})=>{
  const shapes=polygons.map(p=>`<polygon points="${polyPoints(p)}" fill="#ffffff"/>`).join('');
  return `<g data-glow-group="${groupId}" filter="url(#${id}-aura)">${shapes}</g>`;
 }).join('');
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
  // Rebuilding controls as the guide arrives must preserve the breathing phase.
  const phase=(performance.now()-this.entered)%GLOW_CYCLE_MS;
  const id=this.shapeId,maskId=id+'-guide';
  const mask=protectGuide?`<radialGradient id="${id}-fade"><stop offset=".86" stop-color="black"/><stop offset="1" stop-color="white"/></radialGradient><mask id="${maskId}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="672"><rect width="960" height="672" fill="white"/><ellipse data-guide-cutout rx=".55" ry=".76" transform="scale(0)" fill="url(#${id}-fade)"/></mask>`:'';
  return `<svg class="workshop-object-hints" style="--hint-delay:-${phase}ms" viewBox="0 0 ${room.size.join(' ')}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>${auraFilter(id)}${mask}</defs><g ${protectGuide?'mask="url(#'+maskId+')"':''}>${groups(id)}</g></svg>`;
 }
}
