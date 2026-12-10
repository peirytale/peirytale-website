import {ObjectHints} from './object-hints.js';
import {CollectionViewer} from './collection-viewer.js';
import {teacupAssets,teacupCopy} from '../content/teacup-dress.js';
import {drawStandingGuide} from '../guide-rig/proportions.js';
import {objects,workshopCopy,room} from './layout.js';
import {actorHeight,facing} from './actor-motion.js';
import {WorkshopNavigation,inside} from './navigation.js';
// Same-viewport static reading path for devices without a WebGL context.
export class WorkshopFallback{
 constructor(stage,onMode=()=>{},onPosition=()=>{}){this.onMode=onMode;this.onPosition=onPosition;this.objectHints=new ObjectHints();this.root=document.createElement('section');this.root.id='workshop-fallback';this.root.hidden=true;stage.append(this.root);this.viewer=new CollectionViewer(stage,{fallback:true,onClose:()=>this.closeViewer(),onOutfit:()=>this.changeOutfit()});this.mode='castle';this.navigation=new WorkshopNavigation();this.root.addEventListener('click',e=>{const toggle=e.target.closest('[data-teacup-outfit],[data-fallback-guide-outfit]');if(toggle){
 this.changeOutfit();this.root.querySelector(toggle.hasAttribute('data-teacup-outfit')?'[data-teacup-outfit]':'[data-fallback-guide-outfit]')?.focus({preventScroll:true});return;
}const hit=e.target.closest('[data-fallback-object]');if(hit){this.select(hit.dataset.fallbackObject,e.detail?{x:e.clientX,y:e.clientY}:null);return;}if(e.target.closest('[data-fallback-enter]')){this.mode='workshop';this.wearDress=true;this.render();this.onMode(this.mode);}if(e.target.closest('[data-fallback-floor]')){const r=this.root.querySelector('.workshop-fallback-art').getBoundingClientRect(),p=e.detail?[room.crop[0]+(e.clientX-r.x)/r.width*room.crop[2],room.crop[1]+(e.clientY-r.y)/r.height*room.crop[3]]:room.entry;this.walk(p);}});this.root.addEventListener('keydown',e=>{if(!e.target.hasAttribute('data-fallback-floor'))return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],Home:[-1,-1],PageUp:[1,-1],End:[-1,1],PageDown:[1,1]}[e.key];if(d){e.preventDefault();e.stopPropagation();const p=this.point||room.entry;this.walk([p[0]+d[0]*48,p[1]+d[1]*48],true);}});this.root.addEventListener('change',e=>this.select(e.target.value));}
 closeViewer(){this.viewer.clear();this.selected=null;this.render();this.root.querySelector('select')?.focus({preventScroll:true});}
 changeOutfit(){this.wearDress=!this.wearDress;this.render();this.viewer.sync(true,this.lang,this.wearDress);}
 select(id,origin=null){
  const object=objects.find(o=>o.id===id),from=this.getPoint();
  if(!object){this.closeViewer();return;}
  const center=object.polygon.reduce(([x,y],[px,py])=>[x+px/object.polygon.length,y+py/object.polygon.length],[0,0]);
  this.row=['book','fabric'].includes(object.kind)?facing(from,object.approach):facing(object.approach,center);
  this.point=[...object.approach];this.selected=id;this.objectHints.markVisited(object.kind);this.render();this.onPosition();
  const art=this.root.querySelector('.workshop-fallback-art').getBoundingClientRect();
  const anchor=origin??{x:art.x+(center[0]-room.crop[0])*art.width/room.crop[2],
                       y:art.y+(center[1]-room.crop[1])*art.height/room.crop[3]};
  this.viewer.open(object,this.lang,this.wearDress,false,anchor);
 }
 sync({visible,lang,reset=false,direct=false}){
  this.lang=lang;
  this.root.hidden=!visible;
  if(reset){
   this.viewer.clear();
   this.mode='castle';this.selected=null;this.point=null;this.row=6;
   this.objectHints.setVisible(false);
   this.promptShown=false;
   clearTimeout(this.promptTimer);
   this.promptTimer=null;
  }
  if(direct&&this.mode!=='workshop')this.wearDress=true;
  this.mode=direct?'workshop':'castle';
  this.viewer.sync(visible,lang,this.wearDress);
  if(visible)this.render();
 }
 getPoint(){return objects.find(o=>o.id===this.selected)?.approach||this.point||room.entry;}
 walk(point,keyboard=false){if(!keyboard&&!inside(point,room.floor))return;const key=this.navigation.nearest(point);if(key==null)return;const destination=this.navigation.walkable(point)?point:this.navigation.point(key),from=this.getPoint();if(Math.hypot(destination[0]-from[0],destination[1]-from[1])>.1)this.row=facing(from,destination);this.viewer.clear();this.point=destination;this.selected=null;this.render();this.onPosition();this.root.querySelector('[data-fallback-floor]')?.focus({preventScroll:true});}
 render(){const t=workshopCopy[this.lang],selected=objects.find(o=>o.id===this.selected),point=selected?.approach||this.point||room.entry,tile=actorHeight(point)/230*256,row=this.row??6,outfit=teacupCopy[this.lang];this.root.setAttribute('aria-label',t.title);if(!this.objectHints.hasRemaining()){clearTimeout(this.promptTimer);this.promptTimer=null;this.promptShown=true;}const showPrompt=this.objectHints.entered!==null&&!this.promptShown&&this.objectHints.hasRemaining();this.root.innerHTML=this.mode==='castle'?`<button data-fallback-enter>${t.title} →</button>`:`<div class="workshop-fallback-art"><img draggable="false" src="${import.meta.env.BASE_URL}assets/${room.assets[0]}" alt="${t.description}">${this.objectHints.markup()}<button class="workshop-fallback-floor" data-fallback-floor aria-label="${t.floor}" aria-describedby="fallback-floor-help" style="clip-path:polygon(${room.floor.map(p=>`${(p[0]-room.crop[0])/room.crop[2]*100}% ${(p[1]-room.crop[1])/room.crop[3]*100}%`).join(',')})"></button>${[...objects].sort((a,b)=>a.depth-b.depth).map(o=>`<button class="fallback-object" data-fallback-object="${o.id}" aria-label="${o.label[this.lang]}" tabindex="-1" style="clip-path:polygon(${o.polygon.map(p=>`${(p[0]-room.crop[0])/room.crop[2]*100}% ${(p[1]-room.crop[1])/room.crop[3]*100}%`).join(',')})"></button>`).join('')}<p class="sr-only" id="fallback-floor-help">${t.floorHelp}</p><canvas width="256" height="256" class="workshop-fallback-guide" role="img" aria-label="${t.guide}" style="left:${(point[0]-tile/2-room.crop[0])/room.crop[2]*100}%;top:${(point[1]-tile*248/256-room.crop[1])/room.crop[3]*100}%;width:${tile/room.crop[2]*100}%;height:${tile/room.crop[3]*100}%"></canvas><button type="button" class="workshop-guide-hit workshop-fallback-guide-hit" data-fallback-guide-outfit aria-label="${this.wearDress?outfit.actorRestore:outfit.actorWear}" style="left:${(point[0]-tile*.29-room.crop[0])/room.crop[2]*100}%;top:${(point[1]-tile*.90-room.crop[1])/room.crop[3]*100}%;width:${tile*.58/room.crop[2]*100}%;height:${tile*.93/room.crop[3]*100}%"></button></div><p class="workshop-glow-prompt" data-glow-prompt data-state="showing" ${showPrompt?'':'hidden'}>${t.glowPrompt}</p><div class="workshop-fallback-tools"><label class="sr-only" for="workshop-fallback-select">${t.choose}</label><select id="workshop-fallback-select"><option value="">${t.choose}</option>${objects.map(o=>`<option value="${o.id}" ${o.id===this.selected?'selected':''}>${o.label[this.lang]}</option>`).join('')}</select></div>`;this.position();
  const canvas=this.root.querySelector('.workshop-fallback-guide');
  if(canvas){
   const dressed=Boolean(this.wearDress);
   const name=dressed?teacupAssets.standing:'guide-run-parts.webp';
   this.atlases??=new Map();
   if(!this.atlases.has(name)){
    const image=new Image();
    image.src=import.meta.env.BASE_URL+'assets/'+name;
    this.atlases.set(name,image.decode().then(()=>image).catch(()=>{this.atlases.delete(name);return null;}));
   }
   this.atlases.get(name).then(image=>{
    if(!canvas.isConnected||this.root.hidden)return;
    if(image){
     if(dressed)canvas.getContext('2d').drawImage(image,row%4*256,Math.floor(row/4)*256,256,256,0,0,256,256);
     else drawStandingGuide(canvas,image,row);
    }
    // The fallback enters in the final pose once the image request settles.
    if(this.objectHints.entered!==null)return;
    this.objectHints.setVisible(true);
    const markup=this.objectHints.markup();
    if(markup)canvas.parentElement.querySelector('img').insertAdjacentHTML('afterend',markup);
    if(!this.objectHints.hasRemaining())return;
    this.root.querySelector('[data-glow-prompt]').hidden=false;
    this.promptTimer=setTimeout(()=>{
     this.promptShown=true;
     this.promptTimer=null;
     this.root.querySelector('[data-glow-prompt]')?.setAttribute('hidden','');
    },6000);
   });
  }
 }
 position(){
  if(this.root.hidden)return;
  const stage=this.root.parentElement,r=stage.querySelector('.spread')?.getBoundingClientRect();
  if(!r)return;
  const bounds=stage.getBoundingClientRect();
  const art=this.root.querySelector('.workshop-fallback-art');
  const portrait=Boolean(art)&&stage.dataset.readingPortrait==='true';
  const rect=(x,y,w,h)=>({left:`${x}px`,top:`${y}px`,width:`${w}px`,height:`${h}px`});
  const paper=rect(r.x-bounds.x,r.y-bounds.y,r.width,r.height);
  Object.assign(this.root.style,portrait?rect(0,0,bounds.width,bounds.height):paper);
  if(art){
   if(portrait)Object.assign(art.style,paper);
   else art.removeAttribute('style');
  }
 }
 dispose(){clearTimeout(this.promptTimer);this.viewer.dispose();this.root.remove();}
}
