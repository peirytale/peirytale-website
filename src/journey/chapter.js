import * as THREE from 'three';
import {journeyConfig as config} from '../content/journey.js';
import {chapterIntroTiming} from '../content/chapters.js';
import {teacupAssets} from '../content/teacup-dress.js';
import {roundedRoute,perspectiveTravel,travelProgress} from '../castle-adventure/route.js';
import {guideProportions} from '../guide-rig/proportions.js';
import {gaitPose} from '../guide-rig/gait.js';
import {gaitTravel,travelPhase} from '../guide-rig/travel.js';

const linear=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const paper=new THREE.Vector3(...[254,243,232].map(v=>linear(v/255)));
const smooth=x=>{x=THREE.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};

const vertex=`varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragment=`
uniform sampler2D base,guideAtlas;
uniform vec2 pageSize,feet;
uniform vec4 entryClip;
uniform vec3 paper;
uniform float row,height,visible,opacity,lift,lean,horizonGlow;
varying vec2 p;
vec3 linearRGB(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}
vec3 encode(vec3 transmission){return clamp((128.+127.*(transmission-1.))/255.,0.,1.);}
float inCell(vec2 uv){return step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);}
${guideProportions}
vec4 runningPose(vec2 uv){
 uv=guideSource(uv,row);
 vec2 q=(uv*256.+32.)/320.;
 vec4 c=texture2D(guideAtlas,vec2(q.x,1.-q.y));
 return vec4(linearRGB(c.rgb/max(c.a,.00001)),c.a*inCell(q));
}
void main(){
 vec2 q=vec2(p.x,1.-p.y)*pageSize;
 vec3 bg=linearRGB(texture2D(base,p).rgb)/paper;
 vec3 ink=encode(bg);
 float actorClip=smoothstep(entryClip.x,entryClip.x+1.5,q.x)*(1.-smoothstep(entryClip.z-1.5,entryClip.z,q.x))
  *smoothstep(entryClip.y,entryClip.y+1.5,q.y)*(1.-smoothstep(entryClip.w-1.5,entryClip.w,q.y));
 if(visible>.5&&opacity>.001&&actorClip>0.){
  float flight=clamp(lift/(height*.05),0.,1.);
  vec2 shadow=(q-feet)/vec2(height*.22*(1.-flight*.2),height*.036);
  float edge=min(min(feet.x-entryClip.x,entryClip.z-feet.x),min(feet.y-entryClip.y,entryClip.w-feet.y));
  float contact=exp(-dot(shadow,shadow)*2.)*.15*(1.-flight*.45)*opacity*smoothstep(0.,height*.18,edge)*actorClip;
  if(contact>.0001)ink=encode(max(vec3(0.),bg*(1.-contact)));
  float tile=height/230.*256.;
  vec2 delta=q-feet+vec2(0.,lift);
  float c=cos(lean),s=sin(lean);
  vec2 uv=vec2(c*delta.x+s*delta.y,-s*delta.x+c*delta.y)/tile+vec2(.5,248./256.);
  if(inCell((uv*256.+32.)/320.)>.5){
   vec4 sprite=runningPose(uv);
   // Soft golden-blush mist tint as she fades into the bright sky horizon.
   vec3 mist=mix(sprite.rgb,vec3(1.06,1.02,.96),horizonGlow*.55);
   ink=mix(ink,encode(mist),sprite.a*opacity*actorClip);
  }
 }
 gl_FragColor=vec4(ink,1.);
}`;

async function loadTexture(loader,name){
 const blob=await loader.load(name);
 const url=URL.createObjectURL(blob);
 try{
  const tex=await new THREE.TextureLoader().loadAsync(url);
  tex.colorSpace=THREE.NoColorSpace;
  tex.generateMipmaps=false;
  tex.minFilter=tex.magFilter=THREE.LinearFilter;
  return tex;
 }finally{
  URL.revokeObjectURL(url);
 }
}

export class JourneyChapter{
 constructor(renderer,loader,getGuide,getDress,onState=()=>{},onFrame=()=>{}){
  this.renderer=renderer;this.loader=loader;this.getGuide=getGuide;this.getDress=getDress;
  this.onState=onState;this.onFrame=onFrame;
  this.state='idle';this.time=0;this.active=false;this.quiet=false;this.manual=false;this.last=null;
  this.loaded=false;this.disposed=false;this.visitedOnce=false;this.opacity=0;this.row=6;this.phase=0;this.feet=[480,680];
  this.target=new THREE.WebGLRenderTarget(config.size[0],config.size[1],{depthBuffer:false,generateMipmaps:false});
  this.target.texture.colorSpace=THREE.NoColorSpace;
  this.target.texture.minFilter=THREE.LinearFilter;
  this.geometry=new THREE.PlaneGeometry(2,2);
  this.scene=new THREE.Scene();
  this.camera=new THREE.Camera();
  this.material=new THREE.ShaderMaterial({
   uniforms:{
    base:{value:null},guideAtlas:{value:null},
    pageSize:{value:new THREE.Vector2(...config.size)},
    entryClip:{value:new THREE.Vector4(...config.entryClip)},
    paper:{value:paper},
    feet:{value:new THREE.Vector2(480,680)},
    row:{value:6},height:{value:160},visible:{value:0},opacity:{value:0},lift:{value:0},lean:{value:0},horizonGlow:{value:0},
   },
   vertexShader:vertex,fragmentShader:fragment,
   depthTest:false,depthWrite:false,blending:THREE.NoBlending,toneMapped:false,
  });
  this.scene.add(new THREE.Mesh(this.geometry,this.material));
  const travel=perspectiveTravel(roundedRoute(config.route,config.cornerRadius),config.route[0][2],config.perspectiveSpeedPower);
  this.route=travel.route;this.travelTimes=travel.times;this.totalTravelTime=this.travelTimes.at(-1);
 }
 get texture(){return this.loaded?this.target.texture:null;}
 prepare(){
  if(this.loaded)return Promise.resolve();
  this.ready??=(async()=>{
   try{
    const base=await loadTexture(this.loader,config.asset);
    if(this.disposed){base.dispose();return;}
    this.baseTexture=base;
    this.material.uniforms.base.value=base;
    if(!this.getDress?.()){
     const dressTex=await loadTexture(this.loader,teacupAssets.figure);
     if(this.disposed){dressTex.dispose();return;}
     this.ownDress=dressTex;
    }
    this.loaded=true;
    this.draw();
    this.emit();
   }catch(error){
    this.ready=null;
    throw error;
   }
  })();
  return this.ready;
 }
 dressImage(){return this.getDress?.()||this.ownDress?.image||null;}
 ensureGaitPlan(){
  const guide=this.getGuide?.();
  if(!guide)return null;
  if(!this.gaitPlan){
   this.gaitPlan=gaitTravel(this.route,row=>guide.strideScale(row)*config.strideMultiplier);
  }
  return guide;
 }
 pathSample(time){
  const f=THREE.MathUtils.clamp(time/config.duration,0,1);
  const travel=this.totalTravelTime*travelProgress(f,config.arrivalSlowdown);
  let i=1;
  while(i<this.travelTimes.length-1&&travel>this.travelTimes[i])i++;
  const a=this.route[i-1],b=this.route[i];
  const span=this.travelTimes[i]-this.travelTimes[i-1]||1;
  const s=(travel-this.travelTimes[i-1])/span;
  return {point:a.map((x,k)=>THREE.MathUtils.lerp(x,b[k],s)),index:i,t:s};
 }
 pathAt(time){return this.pathSample(time).point;}
 headingAt(time){
  const a=this.pathAt(time-.08),b=this.pathAt(time+.08);
  return Math.atan2(b[1]-a[1],b[0]-a[0]);
 }
 facingAt(heading){return (Math.round(heading/(Math.PI/4))+8)%8;}
 start(quiet=this.quiet){
  this.quiet=Boolean(quiet);
  this.manual=false;
  this.last=null;
  if(this.quiet||this.visitedOnce){
   this.visitedOnce=true;
   this.time=config.duration;
   this.state='done';
   this.opacity=0;
   this.updateUniforms();
   this.draw();
   this.emit();
   return;
  }
  this.time=0;
  this.state='intro';
  this.opacity=0;
  this.updateUniforms();
  this.draw();
  this.emit();
 }
 beginRun(){
  if(this.disposed)return;
  this.manual=false;
  this.last=null;
  if(this.quiet||this.visitedOnce){
   this.visitedOnce=true;
   this.time=config.duration;
   this.state='done';
   this.opacity=0;
  }else{
   this.time=0;
   this.state='running';
  }
  this.updateUniforms();
  this.draw();
  this.emit();
 }
 reset(){
  if(this.visitedOnce){
   this.state='done';this.time=config.duration;this.opacity=0;this.last=null;this.manual=false;
   this.updateUniforms();
   if(this.loaded)this.draw();
   this.emit();
   return;
  }
  this.state='idle';this.time=0;this.opacity=0;this.last=null;this.manual=false;
  this.updateUniforms();
  if(this.loaded)this.draw();
  this.emit();
 }
 setActive(active,quiet=false){
  this.active=active;this.quiet=quiet;this.last=null;
  if(quiet&&(this.state==='running'||this.state==='intro')){
   this.visitedOnce=true;
   this.time=config.duration;this.state='done';this.opacity=0;
   this.updateUniforms();this.draw();this.emit();
  }
 }
 seek(seconds){
  this.manual=true;
  this.time=THREE.MathUtils.clamp(seconds,0,config.duration);
  this.state=this.time>=config.duration?'done':'running';
  if(this.state==='done')this.visitedOnce=true;
  this.updateUniforms();
  this.draw();
  this.emit();
 }
 updateUniforms(){
  const u=this.material.uniforms;
  const running=this.state==='running';
  if(!running){
   this.opacity=0;
   u.visible.value=0;u.opacity.value=0;u.horizonGlow.value=0;
   return;
  }
  const f=THREE.MathUtils.clamp(this.time/config.duration,0,1);
  const sample=this.pathSample(this.time),pt=sample.point;
  const heading=this.headingAt(this.time);
  const row=this.facingAt(heading);
  const fadeProgress=smooth((f-config.fadeStart)/(1-config.fadeStart));
  const opacity=1-fadeProgress;
  const guide=this.ensureGaitPlan();
  let phase=0,flight=0;
  if(guide&&this.gaitPlan){
   phase=travelPhase(this.gaitPlan,sample.index,sample.t);
   const dress=this.dressImage();
   if(dress)guide.prepareDirections(dress,false).catch(()=>{});
   guide.drawArticulated(row,phase,1,config.strideMultiplier,dress);
   u.guideAtlas.value=guide.texture;
   const gait=gaitPose(phase);
   flight=Math.min(gait.left.foot.height,gait.right.foot.height)*pt[2]/230*.2;
  }
  const turn=Math.sin(this.headingAt(this.time+.06)-this.headingAt(this.time-.06));
  const lean=THREE.MathUtils.clamp((Math.cos(heading)+turn)*config.lean,-.055,.055);
  this.feet=[pt[0],pt[1]];this.row=row;this.phase=phase;this.opacity=opacity;
  u.feet.value.set(pt[0],pt[1]);
  u.row.value=row;
  u.height.value=pt[2];
  u.lift.value=flight;
  u.lean.value=lean;
  u.opacity.value=opacity;
  u.horizonGlow.value=fadeProgress;
  u.visible.value=guide?1:0;
 }
 draw(){
  if(!this.loaded||this.disposed)return;
  const r=this.renderer,previous=r.getRenderTarget(),auto=r.autoClear;
  try{
   r.autoClear=true;
   r.setRenderTarget(this.target);
   r.render(this.scene,this.camera);
  }finally{
   r.setRenderTarget(previous);
   r.autoClear=auto;
  }
  this.onFrame();
 }
 tick(){
  if(!this.active||document.hidden||this.disposed||this.manual||(this.state!=='running'&&this.state!=='intro')){
   this.last=null;return false;
  }
  const now=performance.now(),dt=this.last==null?0:Math.min(.1,Math.max(0,(now-this.last)/1000));
  this.last=now;
  if(this.state==='intro'){
   this.time+=dt;
   if(this.time>=chapterIntroTiming.journeyLeadDuration/1000){
    this.beginRun();
    return true;
   }
   return false;
  }
  this.time=Math.min(config.duration,this.time+dt);
  if(this.time>=config.duration){this.state='done';this.visitedOnce=true;}
  this.updateUniforms();
  this.draw();
  this.emit();
  return true;
 }
 emit(){
  if(this.disposed)return;
  const state={state:this.state,loaded:this.loaded,time:Number(this.time.toFixed(3)),opacity:Number(this.opacity.toFixed(3))};
  const key=JSON.stringify(state);
  if(key===this.emission)return;
  this.emission=key;
  this.onState(state);
 }
 restore(){
  if(this.baseTexture)this.baseTexture.needsUpdate=true;
  if(this.ownDress)this.ownDress.needsUpdate=true;
  if(this.loaded){this.updateUniforms();this.draw();}
 }
 releaseGPU(){
  if(!this.renderer.getContext().isContextLost())return;
  this.baseTexture?.dispose();
  this.ownDress?.dispose();
  this.geometry.dispose();
  this.material.dispose();
  this.target.dispose();
 }
 dispose(){
  this.disposed=true;
  this.baseTexture?.dispose();
  this.ownDress?.dispose();
  this.geometry.dispose();
  this.material.dispose();
  this.target.dispose();
 }
}
