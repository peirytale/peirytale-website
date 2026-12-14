import * as THREE from 'three';
import {idle} from '../idle.js';
import {room} from './layout.js';
import {WorkshopScene} from './scene.js';
import {WorkshopActor} from './actor.js';
import {glowCycle,glowGroups,toGlowGroup} from './object-hints.js';
// Owns the scene handoff; the castle's film, captured pixels and clocks retain
// their existing contracts. All output remains ink on the actual book surfaces.
export class WorkshopChapter{
 constructor(adventure,loader,onState=()=>{},onFrame=()=>{}){
  this.adventure=adventure;this.onState=onState;this.onFrame=onFrame;this.complete=true;this.mode='castle';this.time=0;this.active=false;this.last=null;
  this.workshop=new WorkshopScene(adventure.renderer,loader,onFrame);this.target=adventure.target.clone();this.target.depthBuffer=false;
  this.hintStartedAt=null;this.hintsSuppressed=true;this.visitedHints=new Set();this.visitedOnce=false;
  this.actor=new WorkshopActor(this.workshop,adventure.atlas,adventure.flow,()=>this.emit(),adventure.guide);
  this.geometry=new THREE.PlaneGeometry(2,2);this.scene=new THREE.Scene();this.camera=new THREE.Camera();this.material=new THREE.ShaderMaterial({uniforms:{gold:{value:adventure.texture},room:{value:this.workshop.texture},goldWeight:{value:0},roomWeight:{value:0}},vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D gold,room;uniform float goldWeight,roomWeight;varying vec2 p;void main(){vec3 paper=vec3(128./255.);vec3 c=mix(paper,texture2D(gold,p).rgb,goldWeight);c=mix(c,texture2D(room,p).rgb,roomWeight);gl_FragColor=vec4(c,1.);}',depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.NoBlending});this.scene.add(new THREE.Mesh(this.geometry,this.material));
 }
 async warmTransitions(){
  const a=this.adventure,r=a.renderer;
  // Compile the reveal, shadow and outfit programs before their first visible
  // frames. Submit one program group per idle turn without polling
  // the driver for link completion during a subsequent animation.
  await idle();
  if(this.disposed)return;
  r.compile(this.scene,this.camera);
  await idle();
  if(this.disposed)return;
  r.compile(this.workshop.actorScene,this.workshop.camera);
  await idle();
  if(this.disposed)return;
  if(this.mode==='castle'&&a.state==='idle'&&this.actor.state==='hidden')a.guide.drawArticulated(6,0,1);
 }
 get texture(){return ['workshop','returning','prepared','intro'].includes(this.mode)?this.workshop.texture:this.mode==='clearing'||this.mode==='revealing'?this.target.texture:this.adventure.texture;}
 prepare(background=false,{waitDirections=!background,deferHints=false}={}){
  if(this.workshop.loaded)return Promise.resolve();
  if(this.preparation){if(!background)this.workshop.prioritizePreparation?.();return this.preparation;}
  this.error=null;
  this.preparing=true;
  this.emit();
  this.preparation=this.prepareWorkshop(background,waitDirections,deferHints);
  return this.preparation;
 }
 async prepareWorkshop(background,waitDirections,deferHints){
  try{
   await this.workshop.prepare(background,{deferHints});
   if(!this.disposed&&this.workshop.loaded){
    // Direct cold boots or reduced motion need all 8 outfit directions immediately;
    // interactive opens from the cover warm only the entrance direction (row 6)
    // across frames, then bake the rest once idle so opening stays fluid.
    if(!background&&!waitDirections)await this.actor.guide.prepareEntry(6).catch(console.warn);
    const directions=this.actor.guide.prepareDirections(this.workshop.dressAtlas.image,waitDirections);
    if(waitDirections)await directions.catch(console.warn);
    else directions.catch(console.warn);
   }
  }catch(error){
   this.error=error.message;
  }finally{
   this.preparing=false;
   this.preparation=null;
   this.emit();
  }
 }
 setActive(active,quiet=false){this.active=active;this.quiet=quiet;this.last=null;this.actor.setQuiet(quiet);this.adventure.setActive(active&&(this.mode==='castle'||this.mode==='returning'),quiet);if(quiet&&['clearing','intro','revealing'].includes(this.mode)){if(this.visitedOnce)this.resumeVisited();else this.enter();}this.emit();}
 get activeHintGroups(){
  return glowGroups.filter(group=>!this.visitedHints.has(group));
 }
 hasRemainingHints(){
  return this.visitedHints.size<glowGroups.length;
 }
 markHintVisited(kindOrGroup){
  const group=toGlowGroup(kindOrGroup);
  if(!group||this.visitedHints.has(group))return false;
  this.visitedHints.add(group);
  this.workshop.setActiveHintGroups(this.activeHintGroups);
  this.syncHints();
  this.emit();
  return true;
 }
 syncHints(now=performance.now()){
  const remaining=this.hasRemainingHints();
  if(this.mode!=='workshop'||!remaining||this.hintsSuppressed)this.hintStartedAt=null;
  else if(this.actor.wearDress&&!this.actor.change)this.hintStartedAt??=now;
  let opacity=0;
  if(this.hintStartedAt!==null&&!this.hintsSuppressed&&remaining){
   if(this.quiet){
    opacity=.78;
   }else{
    const elapsed=Math.max(0,now-this.hintStartedAt);
    const fade=Math.min(1,elapsed/1200);
    const reveal=fade*fade*(3-2*fade);
    const pulse=.16+.84*Math.sin(Math.PI*elapsed/glowCycle)**2;
    opacity=reveal*pulse;
   }
  }
  this.workshop.setHintOpacity(opacity);
 }
 setHintsSuppressed(suppressed){
  if(this.hintsSuppressed===suppressed)return;
  this.hintsSuppressed=suppressed;
  if(suppressed)this.hintStartedAt=null;
  this.syncHints();
  this.workshop.draw();
  this.onHintsChange?.();
 }
 cancel(){
  this.directRequested=false;this.time=0;this.last=null;this.workshop.cancelInteraction();
  if(this.visitedOnce){
   this.actor.settleInPlace();this.workshop.selected=null;this.workshop.draw();
   this.adventure.cancel();this.mode='castle';this.emit();return;
  }
  this.mode='castle';this.actor.stop();this.workshop.selected=null;this.workshop.draw();this.adventure.cancel();this.emit();
 }
 pauseVisited(){
  this.directRequested=false;this.time=0;this.last=null;this.workshop.cancelInteraction();
  this.actor.settleInPlace();this.workshop.selected=null;this.workshop.draw();
  this.adventure.cancel();this.mode='workshop';this.emit();this.onFrame();
 }
 beginReturn(){
  this.workshop.cancelInteraction();this.adventure.cancel();
  if(this.visitedOnce)this.actor.settleInPlace();
  this.mode='returning';this.adventure.rig.resume();this.emit();this.workshop.draw();this.onFrame();
 }
 back(){this.cancel();this.adventure.setActive(this.active,this.quiet);this.onFrame();}
 prepareDirectView(){
  if(this.visitedOnce){this.resumeVisited();return;}
  this.mode='prepared';this.workshop.cancelInteraction();this.actor.stop();this.workshop.selected=null;this.syncHints();this.workshop.draw();this.time=0;this.adventure.setActive(false,this.quiet);this.emit();this.onFrame();
 }
 resumeVisited(){
  this.directRequested=false;this.mode='workshop';this.time=0;this.last=null;this.adventure.setActive(false,this.quiet);
  this.actor.settleInPlace();this.syncHints();this.workshop.dirty=true;this.workshop.draw();this.emit();this.onFrame();
 }
 reveal(){
  if(this.visitedOnce){this.resumeVisited();return;}
  if(this.quiet){this.enter();return;}
  this.mode='clearing';this.time=0;this.last=null;this.adventure.setActive(false,this.quiet);this.blendWeights(1,0);this.emit();
 }
 startIntro(){
  if(this.visitedOnce){this.resumeVisited();return;}
  if(this.quiet){this.enter();return;}
  // Enter simultaneously while "2 / departure" + "推開門扉，朝心裡的光出發" linger,
  // deferring the teacup-dress outfit change until the intro text has completely vanished.
  this.directRequested=false;this.mode='intro';this.time=0;this.last=null;this.hintStartedAt=null;
  this.adventure.setActive(false,this.quiet);
  this.actor.enter(false,{deferOutfit:true});
  this.workshop.dirty=true;this.workshop.draw();this.emit();this.onFrame();this.onIntro?.();
 }
 beginWorkshopReveal(){
  if(this.mode!=='intro')return;
  this.visitedOnce=true;this.mode='workshop';this.time=0;this.hintStartedAt=null;
  this.adventure.setActive(false,this.quiet);
  this.actor.triggerPendingOutfit();
  this.workshop.dirty=true;this.workshop.draw();this.emit();this.onFrame();
 }
 enter(){
  this.visitedOnce=true;this.directRequested=false;this.mode='workshop';this.time=0;this.hintStartedAt=null;this.adventure.setActive(false,this.quiet);this.actor.enter(this.quiet);this.workshop.dirty=true;this.workshop.draw();this.emit();this.onFrame();
 }
 tick(){
  if(!this.active||document.hidden||this.disposed){this.last=null;return false;}
  const now=performance.now(),elapsed=this.last==null?0:Math.max(0,(now-this.last)/1000),dt=Math.min(.1,elapsed);this.last=now;
  if(this.mode==='returning')return this.adventure.tick();
  if(this.mode==='castle'){
   if(this.adventure.state!=='idle'&&!this.workshop.loaded&&!this.preparing&&!this.error)this.prepare(true);
   const changed=this.adventure.tick();
   if(this.adventure.state==='lit'&&(!this.adventure.manual||this.quiet)){this.time+=dt;if(this.time>=room.transition.hold||this.quiet){if(this.workshop.loaded){this.mode='turning';this.time=0;this.adventure.setActive(false,this.quiet);this.emit();this.onTurn?.();}else this.emit();}}
   else this.time=0;
   return changed;
  }
  if(this.mode==='clearing'){
   this.time+=dt;
   const p=Math.min(1,this.time/room.transition.clear);
   const s=p*p*(3-2*p);
   // Clear golden light directly into the painted workshop background.
   this.blendWeights(1-s,s);
   if(p>=1)this.startIntro();
   return true;
  }
  if(this.mode==='intro'||this.mode==='workshop'){
   // Match the castle guide's wall-clock travel even on a slow renderer. The
   // shared active/visibility gate above already resets time during real pauses.
   const actorChanged=this.actor.tick(elapsed,this.quiet);
   this.syncHints();
   return this.workshop.draw()||actorChanged;
  }
  return false;
 }
 blendWeights(goldWeight,roomWeight){const r=this.adventure.renderer,previous=r.getRenderTarget(),auto=r.autoClear;this.material.uniforms.gold.value=this.adventure.texture;this.material.uniforms.room.value=this.workshop.texture;this.material.uniforms.goldWeight.value=goldWeight;this.material.uniforms.roomWeight.value=roomWeight;try{r.autoClear=true;r.setRenderTarget(this.target);r.render(this.scene,this.camera);}finally{r.setRenderTarget(previous);r.autoClear=auto;}this.onFrame();}
 emit(){if(this.disposed)return;this.syncHints();const state={mode:this.mode,directRequested:Boolean(this.directRequested),loading:this.preparing,error:this.error,waiting:this.adventure.state==='lit'&&this.mode==='castle',selected:this.workshop.selected,actorState:this.actor?.state||'hidden',actorTarget:this.actor?.target||null,dressed:Boolean(this.actor?.wearDress),changing:Boolean(this.actor?.change),hintsRemaining:this.activeHintGroups.length},key=JSON.stringify(state);if(key===this.emission)return;this.emission=key;this.onState(state);}
 restore(){this.actor.restore();this.workshop.restore();if(this.mode==='clearing'){const p=Math.min(1,this.time/room.transition.clear);const s=p*p*(3-2*p);this.blendWeights(1-s,s);}this.onFrame();}
 releaseGPU(){this.adventure.guide?.releaseGPU();this.actor.releaseGPU();this.workshop.releaseGPU();if(!this.adventure.renderer.getContext().isContextLost())return;this.geometry.dispose();this.material.dispose();this.target.dispose();}
 dispose(){this.disposed=true;this.actor.dispose();this.workshop.dispose();this.geometry.dispose();this.material.dispose();this.target.dispose();}
}
