import {journeyConfig as config,journeyCopy} from '../content/journey.js';
import {chapterIntroTiming} from '../content/chapters.js';
import {teacupAssets} from '../content/teacup-dress.js';
import {roundedRoute,perspectiveTravel,travelProgress} from '../castle-adventure/route.js';

const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};

// Same-viewport static & 2D-canvas fallback for devices without WebGL.
export class JourneyFallback{
 constructor(stage,onState=()=>{}){
  this.stage=stage;this.onState=onState;
  this.root=document.createElement('section');
  this.root.id='journey-fallback';
  this.root.hidden=true;
  stage.append(this.root);
  const travel=perspectiveTravel(roundedRoute(config.route,config.cornerRadius),config.route[0][2],config.perspectiveSpeedPower);
  this.route=travel.route;this.travelTimes=travel.times;this.totalTravelTime=this.travelTimes.at(-1);
  this.state='idle';this.time=0;this.frame=0;this.introTimer=null;this.last=null;this.lang='zh-TW';this.quiet=false;this.visitedOnce=false;
 }
 pathAt(time){
  const f=Math.max(0,Math.min(1,time/config.duration));
  const travel=this.totalTravelTime*travelProgress(f,config.arrivalSlowdown);
  let i=1;
  while(i<this.travelTimes.length-1&&travel>this.travelTimes[i])i++;
  const a=this.route[i-1],b=this.route[i];
  const s=(travel-this.travelTimes[i-1])/((this.travelTimes[i]-this.travelTimes[i-1])||1);
  return a.map((v,k)=>v+(b[k]-v)*s);
 }
 sync({visible,lang,quiet}){
  const wasVisible=this.visible;
  this.visible=Boolean(visible);
  this.lang=lang;
  this.quiet=Boolean(quiet);
  this.root.hidden=!this.visible;
  if(!this.visible){
   this.stopLoop();
   if(!this.visitedOnce)this.state='idle';
   this.onState(this.state);
   return;
  }
  this.render();
  if(!wasVisible){
   if(this.visitedOnce)this.finish();
   else this.start();
  }else if(this.quiet&&(this.state==='running'||this.state==='intro')){
   this.finish();
  }
 }
 render(){
  const t=journeyCopy[this.lang];
  this.root.setAttribute('aria-label',t.title);
  if(!this.art){
   this.root.innerHTML=`<div class="journey-fallback-art"><img draggable="false" src="${import.meta.env.BASE_URL}assets/${config.asset}" alt="${t.description}"><canvas class="journey-fallback-canvas" width="${config.size[0]}" height="${config.size[1]}" aria-hidden="true"></canvas></div>`;
   this.art=this.root.querySelector('.journey-fallback-art');
   this.canvas=this.root.querySelector('.journey-fallback-canvas');
   this.ctx=this.canvas.getContext('2d');
  }else{
   this.art.querySelector('img').alt=t.description;
  }
  this.position();
 }
 loadGuide(){
  if(this.guidePromise)return this.guidePromise;
  const image=new Image();
  image.src=import.meta.env.BASE_URL+'assets/'+teacupAssets.standing;
  this.guidePromise=image.decode().then(()=>image).catch(()=>null);
  return this.guidePromise;
 }
 start(){
  this.stopLoop();
  if(this.quiet||this.visitedOnce){this.finish();return;}
  this.state='intro';this.time=0;this.last=null;
  this.ctx?.clearRect(0,0,...config.size);
  this.onState(this.state);
  this.introTimer=setTimeout(()=>{
   this.introTimer=null;
   if(this.visible&&this.state==='intro')this.beginRun();
  },chapterIntroTiming.journeyLeadDuration);
 }
 beginRun(){
  this.stopLoop();
  if(this.quiet||this.visitedOnce){this.finish();return;}
  this.state='running';this.time=0;this.last=null;
  this.onState(this.state);
  this.loadGuide().then(image=>{
   if(!this.visible||this.state!=='running')return;
   this.guideImage=image;
   const step=now=>{
    if(!this.visible||this.state!=='running')return;
    const dt=this.last==null?0:Math.min(.1,Math.max(0,(now-this.last)/1000));
    this.last=now;
    this.time=Math.min(config.duration,this.time+dt);
    this.drawGuide();
    if(this.time>=config.duration){this.finish();return;}
    this.frame=requestAnimationFrame(step);
   };
   this.drawGuide();
   this.frame=requestAnimationFrame(step);
  });
 }
 drawGuide(){
  const ctx=this.ctx;if(!ctx)return;
  const [w,h]=config.size;
  ctx.clearRect(0,0,w,h);
  if(this.state!=='running'||!this.guideImage)return;
  const [x,y,height]=this.pathAt(this.time);
  const f=Math.max(0,Math.min(1,this.time/config.duration));
  const opacity=1-smooth((f-config.fadeStart)/(1-config.fadeStart));
  if(opacity<=.002)return;
  const bob=Math.abs(Math.sin(this.time*11))*height*.04;
  const tile=height/230*256;
  const [cx0,cy0,cx1,cy1]=config.entryClip;
  ctx.save();
  ctx.beginPath();ctx.rect(cx0,cy0,cx1-cx0,cy1-cy0);ctx.clip();
  ctx.globalAlpha=opacity*.22;
  ctx.fillStyle='#786258';
  ctx.beginPath();ctx.ellipse(x,y,height*.19,height*.036,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=opacity;
  // Row 6 (North-facing) is column 2, row 1 on the 4x2 standing sheet.
  ctx.drawImage(this.guideImage,2*256,1*256,256,256,x-tile/2,y-tile*248/256-bob,tile,tile);
  ctx.restore();
 }
 finish(){
  this.stopLoop();
  this.visitedOnce=true;
  this.state='done';
  this.ctx?.clearRect(0,0,...config.size);
  this.onState(this.state);
 }
 stopLoop(){
  if(this.frame){cancelAnimationFrame(this.frame);this.frame=0;}
  if(this.introTimer){clearTimeout(this.introTimer);this.introTimer=null;}
  this.last=null;
 }
 position(){
  if(this.root.hidden)return;
  const stage=this.root.parentElement,r=stage.querySelector('.spread')?.getBoundingClientRect();
  if(!r)return;
  const bounds=stage.getBoundingClientRect();
  const rect=(x,y,w,h)=>({left:`${x}px`,top:`${y}px`,width:`${w}px`,height:`${h}px`});
  Object.assign(this.root.style,rect(r.x-bounds.x,r.y-bounds.y,r.width,r.height));
 }
 dispose(){this.stopLoop();this.root.remove();}
}
