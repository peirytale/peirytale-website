import {ObjectHints} from './object-hints.js';
import {CollectionViewer,preloadCollectionEntry} from './collection-viewer.js';
import {teacupCopy} from '../content/teacup-dress.js';
import {objects,workshopCopy,toPage,room} from './layout.js';
import {inside} from './navigation.js';

const hotspots=[{id:'__floor__',polygon:room.floor},...objects].map(({id,polygon})=>{
 const points=polygon.map(toPage),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const x=Math.min(...xs),y=Math.min(...ys),width=Math.max(...xs)-x,height=Math.max(...ys)-y;
 const clipPath=`polygon(${points.map(p=>`${(p[0]-x)/width*100}% ${(p[1]-y)/height*100}%`).join(',')})`;
 return {id,x,y,width,height,clipPath};
});
const rect=(x,y,width,height)=>({left:`${x}px`,top:`${y}px`,width:`${width}px`,height:`${height}px`});
const doorwayWaitDelay=5000;

export class WorkshopUI{
 constructor(stage,book,chapter,getLanguage,announce){this.book=book;this.chapter=chapter;this.lang=getLanguage;this.announce=announce;this.objectHints=new ObjectHints();this.root=document.createElement('section');this.root.id='workshop-ui';this.root.hidden=true;stage.append(this.root);this.viewer=new CollectionViewer(stage,{onClose:()=>this.closeDescription(),onOutfit:()=>chapter.actor.changeOutfit()});this.abort=new AbortController();this.root.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.hasAttribute('data-floor')){const q=event.detail?this.book.unprojectPagePoint(event.clientX,event.clientY):toPage(room.entry);if(q)this.walk([room.crop[0]+q[0]/960*room.crop[2],room.crop[1]+q[1]/672*room.crop[3]]);return;}if(b.matches('[data-teacup-outfit],[data-guide-outfit]')){
 this.chapter.actor.changeOutfit();
 return;
}if(b.dataset.object)this.select(b.dataset.object,event.detail?{x:event.clientX,y:event.clientY}:null);if(b.dataset.workshop==='return'){chapter.onReturn?.();}if(b.dataset.workshop==='retry'){if(chapter.directRequested)chapter.onRetryDirect?.();else chapter.prepare();}if(b.dataset.workshop==='close')this.viewer.dismiss();},{signal:this.abort.signal});this.root.addEventListener('keydown',e=>{if(e.target.hasAttribute?.('data-floor')){const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],Home:[-1,-1],PageUp:[1,-1],End:[-1,1],PageDown:[1,1]}[e.key];if(d){e.preventDefault();e.stopPropagation();const p=this.chapter.actor.getPosition();this.walk([p[0]+d[0]*48,p[1]+d[1]*48],true);return;}}if(e.key==='Escape'&&this.description){e.stopPropagation();this.viewer.dismiss();}},{signal:this.abort.signal});}
 closeDescription(){
  this.description=false;this.viewer.clear();
  this.render();
  const selected=this.hits.find(({button})=>button.dataset.object===this.chapter.workshop.selected)?.button;
  (selected?.tabIndex===0?selected:this.root.querySelector('[data-floor]'))?.focus({preventScroll:true});
 }
 select(id,origin=null){const c=this.chapter,w=c.workshop;if(c.mode!=='workshop')return;this.description=false;this.viewer.clear();const request=w.beginInteraction(id,{onActivate:data=>{
  const present=()=>{
   if(c.mode!=='workshop'||request.signal.aborted)return;
   this.description=true;
   if(!origin){
    const bounds=this.hitPlane.querySelector('[data-object="'+id+'"]').getBoundingClientRect();
    origin={x:bounds.left+bounds.width/2,y:bounds.top+bounds.height/2};
   }
   this.viewer.open(data,this.lang(),c.actor.wearDress,Boolean(c.actor.change),origin);
   this.announce(workshopCopy[this.lang()].arrived+data.label[this.lang()]);this.render();
  };
  // Let the character's final WebGL frame submit before building the panel.
  if(c.quiet)present();else requestAnimationFrame(present);
 }});if(!request)return;
 preloadCollectionEntry(request.kind,id,w.loader.abort.signal);
 this.lastPlan=request.plan;this.render();const proceed=this.root.dispatchEvent(new CustomEvent('workshop:interact',{bubbles:true,cancelable:true,detail:request}));if(!proceed)return;if(w.actorAdapter?.moveTo){if(!c.quiet)this.announce(workshopCopy[this.lang()].moving+objects.find(o=>o.id===id).label[this.lang()]);Promise.resolve(w.actorAdapter.moveTo(request.plan,{signal:request.signal})).then(request.activate).catch(error=>{if(!request.signal.aborted)console.warn('Workshop approach interrupted.',error.message);});}else request.activate();}
 walk(point,keyboard=false){
  const c=this.chapter,w=c.workshop;if(c.mode!=='workshop'||!keyboard&&!inside(point,room.floor))return;
  this.description=false;this.viewer.clear();const t=workshopCopy[this.lang()],request=w.beginWalk(point,{onActivate:()=>{this.announce(workshopCopy[this.lang()].floorArrived);this.render();}});if(!request)return;
  this.lastPlan=request.plan;this.render();this.announce(t.floorMoving);
  const proceed=this.root.dispatchEvent(new CustomEvent('workshop:walk',{bubbles:true,cancelable:true,detail:request}));if(!proceed)return;
  Promise.resolve(w.actorAdapter.moveTo(request.plan,{signal:request.signal})).then(request.activate).catch(error=>{if(!request.signal.aborted)console.warn('Workshop walk interrupted.',error.message);});
 }
 sync(visible=true){
  this.visible=visible;
  const c=this.chapter;
  const waitingAtDoor=visible&&c.mode==='castle'&&c.adventure.state==='lit'&&!c.workshop.loaded;
  if(!waitingAtDoor||c.error){
   clearTimeout(this.doorwayWaitTimer);
   this.doorwayWaitTimer=null;
   this.doorwayWaitElapsed=false;
  }else if(!this.doorwayWaitElapsed&&this.doorwayWaitTimer==null){
   this.doorwayWaitTimer=setTimeout(()=>{
    this.doorwayWaitTimer=null;
    this.doorwayWaitElapsed=true;
    this.sync(this.visible);
   },doorwayWaitDelay);
  }
  const show=visible&&(c.directRequested||c.mode==='workshop'||waitingAtDoor&&(this.doorwayWaitElapsed||Boolean(c.error)));
  // Once the entry change finishes, keep the cues active for this visit.
  this.objectHints.setVisible(c.mode==='workshop'&&(
   this.objectHints.entered!==null||(c.actor.wearDress&&!c.actor.change)
  ));
  if(c.mode!=='workshop'){
   clearTimeout(this.promptTimer);
   this.promptTimer=null;
   this.promptEntry=null;
  }
  this.root.hidden=!show;
  if(c.mode!=='workshop')this.viewer.clear();
  this.viewer.sync(show,this.lang(),c.actor.wearDress,Boolean(c.actor.change));
  if(show)this.render();
 }
 triggerGlowPrompt(){
  if(!this.glowPrompt||this.objectHints.entered===null||this.promptEntry===this.objectHints.entered)return;
  this.promptEntry=this.objectHints.entered;
  this.promptStartedAt=performance.now();
  const el=this.glowPrompt;
  el.textContent=workshopCopy[this.lang()].glowPrompt;
  el.style.setProperty('--prompt-delay','0ms');
  el.hidden=false;
  el.dataset.state='showing';
  clearTimeout(this.promptTimer);
  this.promptTimer=setTimeout(()=>{
   if(!this.glowPrompt)return;
   this.glowPrompt.hidden=true;
   this.glowPrompt.dataset.state='done';
  },this.chapter.quiet?4200:6000);
 }
 render(){const lang=this.lang(),t=workshopCopy[lang],c=this.chapter,w=c.workshop,selected=objects.find(o=>o.id===w.selected);this.root.setAttribute('aria-label',t.title);this.root.dataset.mode=c.mode;
  if(c.mode!=='workshop'){const error=c.error;this.hitPlane=null;this.guideHit=null;this.glowPrompt=null;this.root.innerHTML=`<div class="workshop-loading" role="status"><span>${error?t.error:t.loading}</span>${error?`<button data-workshop="retry">${t.retry}</button>`:''}<button data-workshop="return">${t.return}</button></div>`;this.position();return;}
  const actor=c.actor,entering=actor.state==='entering'||actor.state==='hidden';
  const outfit=teacupCopy[lang],locked=entering||Boolean(actor.change);
  // Walking changes selection and guide state. Preserve the existing hit
  // regions, keyboard focus and the running light animation between steps.
  if(this.hitPlane&&this.renderedLang===lang&&(this.hintEntry===null||this.hintEntry===this.objectHints.entered)){
   if(this.hintEntry!==this.objectHints.entered){
    this.hintEntry=this.objectHints.entered;
    this.hitPlane.querySelector('.workshop-objects').insertAdjacentHTML('beforebegin',this.objectHints.markup(true));
    this.guideCutout=this.hitPlane.querySelector('[data-guide-cutout]');
    delete this.guideHit.dataset.bounds;
   }
   for(const {button} of this.hits){
    if(button.dataset.object)button.setAttribute('aria-pressed',String(w.selected===button.dataset.object));
   }
   this.guideHit.hidden=entering;
   this.guideHit.setAttribute('aria-label',actor.wearDress?outfit.actorRestore:outfit.actorWear);
   this.guideHit.setAttribute('aria-disabled',String(locked));
   this.triggerGlowPrompt();
   this.positionGuide(true);
   return;
  }
  const previousPromptState=this.glowPrompt?.dataset.state||null;
  this.renderedLang=lang;
  this.hintEntry=this.objectHints.entered;
  const active=document.activeElement;
  let focus=null;
  if(this.root.contains(active)){
   if(active.hasAttribute('data-floor'))focus='[data-floor]';
   if(active.hasAttribute('data-guide-outfit'))focus='[data-guide-outfit]';
   if(active.hasAttribute('data-teacup-outfit'))focus='[data-teacup-outfit]';
   if(active.dataset.object)focus=`.workshop-hit[data-object="${active.dataset.object}"]`;
  }
  this.root.innerHTML=`<p class="sr-only" id="workshop-floor-help">${t.floorHelp}</p><h2 class="sr-only">${t.title}</h2><p class="sr-only">${t.description}</p><div class="workshop-hit-plane"><div class="workshop-shield" aria-hidden="true"></div><button class="workshop-floor" data-floor aria-label="${t.floor}" aria-describedby="workshop-floor-help"></button>${this.objectHints.markup(true)}<div class="workshop-objects" role="group" aria-label="${t.choose}">${[...objects].sort((a,b)=>a.depth-b.depth).map(o=>`<button class="workshop-hit" data-object="${o.id}" aria-label="${o.label[lang]}" aria-pressed="${w.selected===o.id}"></button>`).join('')}</div><button type="button" class="workshop-hit workshop-guide-hit" data-guide-outfit aria-label="${actor.wearDress?outfit.actorRestore:outfit.actorWear}" aria-disabled="${locked}" ${entering?'hidden':''}></button></div><p class="workshop-glow-prompt" data-glow-prompt hidden>${t.glowPrompt}</p>`;
  this.hitPlane=this.root.querySelector('.workshop-hit-plane');
  this.guideCutout=this.hitPlane.querySelector('[data-guide-cutout]');
  this.guideHit=this.hitPlane.querySelector('[data-guide-outfit]');
  this.glowPrompt=this.root.querySelector('[data-glow-prompt]');
  const samePromptEntry=this.objectHints.entered!==null&&this.promptEntry===this.objectHints.entered;
  if(previousPromptState==='showing'&&samePromptEntry){
   const elapsed=Math.max(0,performance.now()-(this.promptStartedAt||performance.now()));
   this.glowPrompt.style.setProperty('--prompt-delay',`-${elapsed}ms`);
   this.glowPrompt.hidden=false;
   this.glowPrompt.dataset.state='showing';
  }else if(previousPromptState==='done'&&samePromptEntry){
   this.glowPrompt.dataset.state='done';
  }else{
   this.triggerGlowPrompt();
  }
  Object.assign(this.hitPlane.style,rect(0,0,...room.size));
  this.hits=hotspots.map(({id,x,y,width,height,clipPath})=>{
   const button=this.hitPlane.querySelector(id==='__floor__'?'[data-floor]':`.workshop-hit[data-object="${id}"]`);
   Object.assign(button.style,rect(x,y,width,height),{clipPath});
   return {button,x,y,width,height};
  });
  this.position();if(focus){
   const previous=this.root.querySelector(focus);
   if(previous?.tabIndex===0)previous.focus({preventScroll:true});
   else this.root.querySelector('[data-floor]')?.focus({preventScroll:true});
  }
 }
 position(){
  if(this.root.hidden)return;
  const stage=this.root.parentElement,portrait=stage.dataset.readingPortrait==='true';
  const project=this.book.pageProjection();
  const corners=[[8,8],[952,8],[952,664],[8,664]].map(project);
  const left=Math.min(...corners.map(p=>p.x)),top=Math.min(...corners.map(p=>p.y));
  const width=Math.max(...corners.map(p=>p.x))-left,height=Math.max(...corners.map(p=>p.y))-top;
  Object.assign(this.root.style,portrait?rect(0,0,this.book.width,this.book.height):rect(left,top,width,height));
  if(!this.hitPlane)return;
  const origin=project([0,0]),right=project([1,0]),bottom=project([0,1]);
  const a=right.x-origin.x,b=right.y-origin.y,c=bottom.x-origin.x,d=bottom.y-origin.y;
  this.hitPlane.style.transform=`matrix(${a},${b},${c},${d},${origin.x-(portrait?0:left)},${origin.y-(portrait?0:top)})`;
  this.guideProjection={origin,a,b,c,d};
  this.positionGuide(true);
  for(const {button,x,y,width,height} of this.hits){
   const minX=origin.x+a*x+c*y+Math.min(0,a*width)+Math.min(0,c*height);
   const minY=origin.y+b*x+d*y+Math.min(0,b*width)+Math.min(0,d*height);
   const maxX=minX+Math.abs(a*width)+Math.abs(c*height),maxY=minY+Math.abs(b*width)+Math.abs(d*height);
   const clipped=portrait&&(maxX<=0||minX>=this.book.width||maxY<=0||minY>=this.book.height);
   const tabIndex=clipped?-1:0;
   if(button.tabIndex!==tabIndex)button.tabIndex=tabIndex;
  }
 }
 positionGuide(reproject=false){
  const button=this.guideHit;
  if(this.root.hidden||!button||!button.isConnected)return;
  const actor=this.chapter.actor,[x,y]=actor.position,height=actor.height;
  const key=`${x},${y},${height}`;
  if(!reproject&&button.dataset.bounds===key)return;
  const [left,top]=toPage([x-height*.32,y-height*.99]);
  const [right,bottom]=toPage([x+height*.32,y+height*.035]);
  const bounds=[left,top,right-left,bottom-top];
  if(button.dataset.bounds!==key){
   // Keep the hint off the guide, including her hem, head and running lean.
   const [cx,cy]=toPage([x,y-height*.51]);
   this.guideCutout?.setAttribute('transform',`translate(${cx} ${cy}) scale(${height*room.size[0]/room.crop[2]})`);
   Object.assign(button.style,rect(...bounds));
   button.dataset.bounds=key;
  }
  if(button.hidden)return;
  if(!this.guideProjection)return;
  // Use the same affine projection as the hit plane. Reading DOM bounds here
  // would force layout immediately after changing the guide and SVG mask.
  const {origin,a,b,c,d}=this.guideProjection,[gx,gy,w,h]=bounds;
  const minX=origin.x+a*gx+c*gy+Math.min(0,a*w)+Math.min(0,c*h);
  const minY=origin.y+b*gx+d*gy+Math.min(0,b*w)+Math.min(0,d*h);
  const visible=minX+Math.abs(a*w)+Math.abs(c*h)>0&&minX<this.book.width&&
   minY+Math.abs(b*w)+Math.abs(d*h)>0&&minY<this.book.height;
  if(button.tabIndex!==Number(visible)-1)button.tabIndex=visible?0:-1;
 }
 dispose(){clearTimeout(this.doorwayWaitTimer);clearTimeout(this.promptTimer);this.viewer.dispose();this.abort.abort();this.root.remove();}
}
