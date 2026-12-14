import * as THREE from 'three';
import {adventure as config} from './config.js';
import {vertex,fragment} from './shaders.js';
import {roundedRoute,perspectiveTravel,travelProgress} from './route.js';
import {RunningGuideRig as GuideRig} from '../guide-rig/running-model.js';
import {gaitPose} from '../guide-rig/gait.js';
import {gaitTravel,travelPhase} from '../guide-rig/travel.js';
import rigConfig from '../castle-rig/regions.json';
import {pairedOpening} from './door-motion.js';
import {idle} from '../idle.js';
const doorProgress=x=>{x=THREE.MathUtils.clamp(x,0,1);return x*x*x*(x*(x*6-15)+10);};
async function standingTexture(atlas){
 // Frame zero is the first column. Keep its right-hand neighbour texel so
 // linear filtering at the cell edge still agrees with the complete atlas.
 const width=atlas.width/8+1;
 let texture;
 if(typeof createImageBitmap==='function'){
  try{
   const bitmap=await createImageBitmap(atlas,0,0,width,atlas.height,{imageOrientation:'flipY',premultiplyAlpha:'none'});
   texture=new THREE.Texture(bitmap);texture.flipY=false;texture.needsUpdate=true;
  }catch{/* Fall back to a canvas crop. */}
 }
 if(!texture){
  const canvas=Object.assign(document.createElement('canvas'),{width,height:atlas.height});
  canvas.getContext('2d').drawImage(atlas,0,0,width,atlas.height,0,0,width,atlas.height);
  texture=new THREE.CanvasTexture(canvas);
 }
 texture.generateMipmaps=false;texture.minFilter=THREE.LinearFilter;
 return texture;
}
export class CastleAdventure{
 constructor(rig,onState=()=>{},atlasBlob=null,flowBlob=null,repairBlob=null,runBlob=null){
  this.rig=rig;this.renderer=rig.renderer;this.onState=onState;this.complete=true;this.state='idle';this.time=0;this.active=false;this.disposed=false;
  this.target=rig.target.clone();this.target.scissorTest=false;
  this.geometry=new THREE.PlaneGeometry(2,2);this.scene=new THREE.Scene();this.camera=new THREE.Camera();
  this.material=new THREE.ShaderMaterial({uniforms:{base:{value:rig.texture},atlas:{value:null},doorMasks:{value:rig.masks},pageSize:{value:new THREE.Vector2(...config.size)},entryClip:{value:new THREE.Vector4(...config.entryClip)},feet:{value:new THREE.Vector2()},cell:{value:new THREE.Vector2()},useFlow:{value:false},lift:{value:0},lean:{value:0},door:{value:new THREE.Vector2(...config.door)},aperture:{value:new THREE.Vector2(config.door[0],config.door[0])},coreColor:{value:new THREE.Vector3(...config.lighting.core)},edgeColor:{value:new THREE.Vector3(...config.lighting.edge)},lightRange:{value:config.lighting.range},lightStrength:{value:config.lighting.strength},veilStart:{value:config.lighting.veilStart},height:{value:156},visible:{value:0},light:{value:0},flood:{value:0}},vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false,blending:THREE.NoBlending,toneMapped:false});
  Object.assign(this.material.uniforms,{guideAtlas:{value:null},useGuide:{value:false},guideFlight:{value:0}});
  this.scene.add(new THREE.Mesh(this.geometry,this.material));
  const travel=perspectiveTravel(roundedRoute(config.route,config.cornerRadius),config.route[0][2],config.perspectiveSpeedPower);
  this.route=travel.route;this.lengths=travel.lengths;this.travelTimes=travel.times;
  this.totalLength=this.lengths.at(-1);this.totalTravelTime=this.travelTimes.at(-1);
  const load=async(blob,name)=>{const url=blob?URL.createObjectURL(blob):`${import.meta.env.BASE_URL}assets/${name}`;try{const t=await new THREE.TextureLoader().loadAsync(url);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;await t.image?.decode?.().catch(()=>{});return t;}finally{if(blob)URL.revokeObjectURL(url);}};
  this.ready=Promise.allSettled([load(atlasBlob,config.atlas),load(flowBlob,config.flowAtlas),load(repairBlob,config.repairAtlas),load(runBlob,config.runAtlas)]).then(async results=>{
   const failed=results.find(result=>result.status==='rejected');
   if(this.disposed||failed){
    results.forEach(result=>{if(result.status==='fulfilled')result.value.dispose();});
    if(failed)throw failed.reason;
    return;
   }
   const [atlas,flow,repair,run]=results.map(result=>result.value);
   this.atlas=atlas;this.flow=flow;this.repair=repair;this.run=run;
   const standing=await standingTexture(atlas.image);
   if(this.disposed){standing.dispose();standing.image.close?.();return;}
   this.standing=standing;this.material.uniforms.atlas.value=standing;
   this.guide=new GuideRig(this.renderer,atlas.image,repair.image,run.image);
   this.material.uniforms.guideAtlas.value=this.guide.texture;
   this.gaitPlan=gaitTravel(this.route,row=>this.guide.strideScale(row));
   this.loaded=true;this.emit();
  });
  this.abort=new AbortController();document.addEventListener('visibilitychange',()=>{this.last=null;},{signal:this.abort.signal});
 }
 get texture(){return this.state==='idle'||!this.targetReady?this.rig.texture:this.target.texture;}
 setActive(active,quiet=false){this.active=active;this.quiet=quiet;this.last=null;this.rig.setActive(active,quiet);if(quiet&&this.state!=='idle')this.finishQuiet();this.emit();}
 start(){
  if(!this.loaded||!this.active||this.state!=='idle'||this.disposed)return false;
  this.time=0;this.last=null;this.state='approaching';this.manual=false;this.targetReady=false;
  // Never close the inviting leaf on activation, even during its closing phase.
  this.entryOpening=this.rig.opening||0;this.invitationTarget=Math.max(this.entryOpening,config.invitationAngle);
  this.rig.moveDoorTo(this.invitationTarget,{duration:config.normalize,rightAngle:0,monotonic:true,clock:()=>this.time});
  if(this.quiet)this.finishQuiet();else this.emit();
  return true;
 }
 finishQuiet(){this.time=config.approach+config.settle+config.push;this.state='lit';this.rig.holdDoor(Math.PI/2,{rightAngle:Math.PI/2});this.update();this.draw();this.emit();}
 cancel(){if(this.state==='idle')return;this.state='idle';this.time=0;this.light=0;this.flood=0;this.feet=null;this.last=null;this.manual=false;this.rig.resume();this.emit();}
 pathSample(time){
  const f=THREE.MathUtils.clamp(time/config.approach,0,1),travel=this.totalTravelTime*travelProgress(f,config.arrivalSlowdown);let i=1;while(i<this.travelTimes.length-1&&travel>this.travelTimes[i])i++;
  const a=this.route[i-1],b=this.route[i],s=(travel-this.travelTimes[i-1])/(this.travelTimes[i]-this.travelTimes[i-1]);return {point:a.map((x,k)=>THREE.MathUtils.lerp(x,b[k],s)),index:i,t:s};
 }
 pathAt(time){return this.pathSample(time).point;}
 headingAt(time){const a=this.pathAt(time-config.running.turnWindow/2),b=this.pathAt(time+config.running.turnWindow/2);return Math.atan2(b[1]-a[1],b[0]-a[0]);}
 facingAt(heading){return (Math.round(heading/(Math.PI/4))+8)%8;}
 approachDirections(){
  // Warm only the sprites that this route can show, in appearance order.
  const count=Math.ceil(config.approach*120);
  return [...new Set(Array.from({length:count+1},(_,i)=>
   this.facingAt(this.headingAt(config.approach*i/count))))];
 }
 prepareApproach(canWarm){
  return this.approachPreparation??=this.warmApproach(canWarm).finally(()=>{this.approachPreparation=null;});
 }
 async warmApproach(canWarm){
  if(this.approachReady)return true;
  const {renderer:r,guide}=this;
  // Upload the painted standing pose and landing atlas before the click. The
  // adventure target is still offscreen while the castle loop owns the page.
  await idle(true);
  if(!canWarm())return false;
  r.initTexture(this.standing);
  await idle(true);
  if(!canWarm())return false;
  if(guide.landingAtlas)r.initTexture(guide.landingAtlas);
  for(const row of this.approachDirections()){
   await idle(true);
   if(!canWarm())return false;
   guide.draw(row,.25,1);
  }
  await idle(true);
  if(!canWarm())return false;
  this.renderTarget();
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  if(!canWarm())return false;
  this.approachReady=true;
  return true;
 }
 update(){
  const u=this.material.uniforms,t=this.time,arrival=config.approach,contact=arrival+config.settle,end=contact+config.push;
  let feet=config.route.at(-1),row=config.facing,frame=0,next=0,mix=0,lift=0,lean=0,phase=0,weight=0,flight=0;
  if(t<arrival){
   this.state='approaching';
   const sample=this.pathSample(t);feet=sample.point;const heading=this.headingAt(t);
   row=this.facingAt(heading);
   phase=travelPhase(this.gaitPlan,sample.index,sample.t);weight=1-doorProgress((t-(arrival-.22))/.22);const cell=phase*12;if(weight>1e-4){frame=1+Math.floor(cell);next=1+(Math.floor(cell)+1)%12;mix=cell-Math.floor(cell);this.guide.draw(row,phase,weight);}const gait=gaitPose(phase);flight=Math.min(gait.left.foot.height,gait.right.foot.height)*feet[2]/230*.2;
   const turn=Math.sin(this.headingAt(t+.06)-this.headingAt(t-.06));lean=THREE.MathUtils.clamp((Math.cos(heading)+turn)*config.running.lean,-.055,.055)*weight;
  }else if(t<contact){this.state='at-door';}
  else if(t<end){this.state='pushing';}
  else {this.state='lit';}
  this.feet=[feet[0],feet[1]];this.row=row;this.frame=frame;this.nextFrame=next;this.poseMix=mix;this.lift=lift;this.lean=lean;this.phase=phase;this.gaitWeight=weight;
  this.light=doorProgress((t-contact)/config.push);this.flood=this.light;
  const scale=config.size[0]/rigConfig.size[0],seam=rigConfig.doorSeam*scale;
  const edge=(part,angle)=>{const hinge=rigConfig.parts[part].root*scale,dx=seam-hinge;return seam+(hinge+dx*Math.cos(angle)-seam)/(1-Math.abs(dx)*Math.sin(angle)/(rigConfig.perspective*scale));};u.aperture.value.set(edge(3,this.rig.opening||0),edge(4,this.rig.rightOpening||0));
  u.feet.value.set(...this.feet);u.height.value=feet[2];u.cell.value.set(0,row);u.useGuide.value=weight>1e-4;u.guideFlight.value=flight;u.lift.value=lift;u.lean.value=lean;u.visible.value=1;u.light.value=this.light;u.flood.value=this.flood;
 }
 renderTarget(){const r=this.renderer,previous=r.getRenderTarget(),auto=r.autoClear;this.material.uniforms.base.value=this.rig.texture;try{r.autoClear=true;r.setRenderTarget(this.target);r.render(this.scene,this.camera);}finally{r.setRenderTarget(previous);r.autoClear=auto;}}
 draw(){if(!this.loaded||this.state==='idle'||this.disposed)return;this.renderTarget();this.targetReady=true;this.rig.onFrame();}
 tick(){
  if(!this.active||document.hidden||this.disposed||this.manual||this.state==='idle'||this.quiet){this.last=null;return this.rig.tick();}
  if(this.state==='lit')return false;
  const now=performance.now(),dt=this.last==null?0:Math.max(0,(now-this.last)/1000);this.last=now;
  const before=this.time;this.time=Math.min(config.approach+config.settle+config.push,this.time+dt);
  if(before<config.approach+config.settle&&this.time>=config.approach+config.settle){this.rig.holdDoor(this.invitationTarget);this.rig.openFully({duration:config.push,rightAngle:Math.PI/2,profile:p=>pairedOpening(p,this.invitationTarget,config.pairedDoor),clock:()=>this.time-config.approach-config.settle});}
  this.rig.tick();
  this.update();this.draw();this.emit();return true;
 }
 // Deterministic visual review API; the live UI never calls seek().
 seek(seconds){this.entryOpening??=this.rig.opening||0;this.invitationTarget??=Math.max(this.entryOpening,config.invitationAngle);this.manual=true;this.time=THREE.MathUtils.clamp(seconds,0,config.approach+config.settle+config.push);const initial=THREE.MathUtils.lerp(this.entryOpening,this.invitationTarget,doorProgress(this.time/config.normalize)),pose=this.time<config.approach+config.settle?{left:initial,right:0}:pairedOpening((this.time-config.approach-config.settle)/config.push,this.invitationTarget,config.pairedDoor);this.rig.holdDoor(pose.left,{rightAngle:pose.right});this.rig.manual=true;this.update();this.draw();this.emit();}
 emit(){this.onState({state:this.state,time:this.time,loaded:Boolean(this.loaded),active:this.active,feet:this.feet,row:this.row,frame:this.frame,light:this.light||0,flood:this.flood||0});}
 restore(){if(this.standing)this.standing.needsUpdate=true;this.guide?.restore();if(this.material.uniforms.useGuide.value)this.guide.draw(this.row,this.phase,this.gaitWeight);this.draw();this.emit();}
 dispose(){if(this.disposed)return;this.disposed=true;this.abort.abort();this.guide?.dispose();this.run?.dispose();this.repair?.dispose();this.atlas?.dispose();this.standing?.dispose();this.standing?.image.close?.();this.flow?.dispose();this.material.dispose();this.geometry.dispose();this.target.dispose();}
}
