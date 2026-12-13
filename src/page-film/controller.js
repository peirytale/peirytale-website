import * as THREE from 'three';
import {pageFilmMedia} from '../content/page-film.js';
const asset=name=>`${import.meta.env.BASE_URL}assets/castle-page-${name}`;
export class PageFilm{
 constructor(renderer,onFrame,onState=()=>{}){
  this.renderer=renderer;this.onFrame=onFrame;this.onState=onState;this.active=false;this.complete=false;this.quiet=false;this.disposed=false;this.state='loading';this.abort=new AbortController();this.frames=0;this.generation=0;this.playWanted=false;this.recoveries=0;this.reloads=0;this.deliveredFrames=0;this.pendingSeek=null;
  this.video=document.createElement('video');Object.assign(this.video,{muted:true,playsInline:true,controls:false,loop:false,preload:'auto',defaultPlaybackRate:pageFilmMedia.playbackRate,playbackRate:pageFilmMedia.playbackRate,disablePictureInPicture:true,disableRemotePlayback:true,hidden:true,tabIndex:-1,className:'book-film-decoder'});this.video.setAttribute('playsinline','');this.video.setAttribute('aria-hidden','true');
  // Keep a painted video surface behind the opaque book canvas during
  // playback so Chromium submits decoded frames at the display cadence.
  renderer.domElement.before(this.video);
  this.sources=['film.mp4','film.webm'];this.sourceIndex=this.video.canPlayType('video/mp4; codecs="avc1.64001f"')?0:1;this.sourceAssigned=false;
  this.target=new THREE.WebGLRenderTarget(960,672,{depthBuffer:false,stencilBuffer:false,generateMipmaps:false});this.target.texture.colorSpace=THREE.NoColorSpace;
  this.copyScene=new THREE.Scene();this.camera=new THREE.Camera();this.geometry=new THREE.PlaneGeometry(2,2);this.material=new THREE.ShaderMaterial({uniforms:{frame:{value:null},ornament:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D frame,ornament;varying vec2 vUv;void main(){vec3 fixedInk=texture2D(ornament,vec2(vUv.x*.5,vUv.y)).rgb;float allowed=texture2D(ornament,vec2(.5+vUv.x*.5,vUv.y)).r;vec3 ink=fixedInk+(texture2D(frame,vUv).rgb-vec3(128./255.))*allowed;gl_FragColor=vec4(clamp(ink,0.,1.),1.);}',depthTest:false,depthWrite:false,blending:THREE.NoBlending,toneMapped:false});this.copyScene.add(new THREE.Mesh(this.geometry,this.material));
  this.neutral=new THREE.DataTexture(new Uint8Array([128,128,128,255]),1,1);this.neutral.needsUpdate=true;this.material.uniforms.ornament.value=this.neutral;
  this.makeVideoTexture();
  const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:this.abort.signal});
  listen(this.video,'ended',()=>{if(this.video.ended||this.hasDecodedEnd())this.finishPlayback();});
  listen(this.video,'error',()=>{if(this.video.error&&!this.priming)this.alternateSource();});
  // play() already loads the resource. Starting it again during loadeddata
  // races WebKit's preroll; this event only makes a frame available.
  listen(this.video,'loadeddata',()=>{this.pendingFrame=true;this.onFrame();});
  listen(this.video,'loadedmetadata',()=>{if(this.pendingSeek!==null)this.video.currentTime=Math.min(this.pendingSeek,Math.max(0,this.video.duration-.05));});
  listen(this.video,'seeked',()=>{if(this.pendingSeek!==null){this.pendingSeek=null;this.pendingFrame=true;this.resetProgress();this.sync();this.onFrame();}});
  listen(this.video,'playing',()=>{if(!this.playWanted||this.complete){if(!this.video.paused)this.video.pause();return;}if(this.video.paused||this.pendingSeek!==null)return;this.nativePlaying=true;this.policyBlocked=false;this.state='playing';this.pendingFrame=true;this.onFrame();this.emit();});
  for(const event of ['waiting','pause'])listen(this.video,event,()=>{this.nativePlaying=false;if(this.playWanted&&!this.complete){this.state='waiting';this.emit();}});
  // stalled describes network fetching; already-buffered frames may continue.
  listen(this.video,'stalled',()=>this.watchProgress());
  listen(this.video,'timeupdate',()=>{if(!this.video.requestVideoFrameCallback){this.pendingFrame=true;this.onFrame();}this.emit();});
  listen(document,'visibilitychange',()=>this.sync());
  const retry=()=>{if(this.state==='waiting'&&this.policyBlocked){this.policyBlocked=false;this.resetProgress();this.sync();}};listen(document,'pointerdown',retry);listen(document,'keydown',retry);
  const request=()=>{this.frameRequest=this.video.requestVideoFrameCallback((_now,metadata)=>{if(this.disposed)return;this.lastPresentedTime=metadata.mediaTime;this.deliveredFrames++;this.pendingFrame=true;this.onFrame();request();});};if(this.video.requestVideoFrameCallback)request();
 }
 get ready(){
  this.loading??=this.loadArtwork().catch(error=>{
   this.loading=null;this.state='unavailable';this.emit();throw error;
  });
  return this.loading;
 }
 get initialReady(){
  this.initial??=Promise.all([this.loadImage('blank.webp'),this.openingReady]).then(([blank])=>{
   if(this.disposed){blank.dispose();return;}
   this.blank=blank;if(!this.staticFinal)this.copy(blank);
   if(!this.complete&&this.state==='loading')this.state='ready';
   this.sync();this.emit();
  }).catch(error=>{this.initial=null;throw error;});
  return this.initial;
 }
 async download(index){
  const name='castle-page-'+this.sources[index];
  // AssetLoader deduplicates background and urgent requests and owns the URLs.
  this.preloaded[name]=await this.fetchVideo(name);
 }
 async prime(fetchVideo){
  this.fetchVideo=fetchVideo;this.preloaded={};this.priming=true;
  try{
   const preferred=this.sourceIndex;
   for(const index of [preferred,1-preferred]){
    if(index!==preferred)this.triedAlternate=true;
    try{await this.download(index);}catch{if(this.disposed)return;continue;}
    if(this.disposed)return;
    this.sourceIndex=index;
    const decoded=await new Promise(resolve=>{
     const finish=ok=>{clearTimeout(timer);this.video.removeEventListener('loadeddata',loaded);this.video.removeEventListener('error',failed);resolve(ok);};
     const loaded=()=>finish(true),failed=()=>finish(false);
     const timer=setTimeout(failed,8000);
     this.video.addEventListener('loadeddata',loaded);this.video.addEventListener('error',failed);
     this.assignSource();
    });
    if(decoded){if(!this.complete)this.state='ready';return;}
    delete this.preloaded[`castle-page-${this.sources[index]}`];
   }
   this.sourceAssigned=false;
   throw Error('Castle video unavailable');
  }finally{this.priming=false;this.sync();this.emit();}
 }
 async loadImage(name){
  const texture=await new THREE.TextureLoader().loadAsync(asset(name));
  texture.colorSpace=THREE.NoColorSpace;texture.generateMipmaps=false;
  return texture;
 }
 get openingReady(){
  this.opening??=this.loadImage('border.webp').then(border=>{
   if(this.disposed){border.dispose();return;}
   this.border=border;this.material.uniforms.ornament.value=border;
   // Neutral pigment leaves just the fixed corner ink on the paper.
   this.copy(this.neutral,false);
  }).catch(error=>{this.opening=null;throw error;});
  return this.opening;
 }
 loadArtwork(){
  return Promise.all([this.loadImage('final.webp'),this.initialReady]).then(([final])=>{
   if(this.disposed){final.dispose();return;}
   this.final=final;if(this.staticFinal)this.copy(final);
   if(this.state==='loading'||this.state==='unavailable')this.state=this.complete?(this.finalState||'finished'):'ready';
   this.sync();this.emit();
  });
 }
 get texture(){return this.border?this.target.texture:null;}
 emit(){this.onState({state:this.state,time:this.video.currentTime,duration:this.video.duration,active:this.active,frames:this.frames,source:this.sources[this.sourceIndex],generation:this.generation,recoveries:this.recoveries,presentedTime:this.lastPresentedTime??-1});}
 makeVideoTexture(){this.videoTexture?.dispose();this.videoTexture=new THREE.VideoTexture(this.video);this.videoTexture.colorSpace=THREE.NoColorSpace;this.videoTexture.minFilter=this.videoTexture.magFilter=THREE.LinearFilter;}
 copy(texture,notify=true){const r=this.renderer,previous=r.getRenderTarget(),auto=r.autoClear;this.material.uniforms.frame.value=texture;r.autoClear=true;r.setRenderTarget(this.target);r.render(this.copyScene,this.camera);r.setRenderTarget(previous);r.autoClear=auto;if(notify)this.onFrame();}
 tick(){if(this.disposed||!this.pendingFrame||this.quiet||this.staticFinal||this.pendingSeek!==null||(!this.nativePlaying&&!this.finishedNaturally)||this.video.readyState<2)return false;this.pendingFrame=false;this.copy(this.videoTexture);this.frames++;this.emit();return true;}
 setActive(active,quiet=this.quiet,{retainComplete=false}={}){
  const resume=!retainComplete&&this.quiet&&!quiet&&this.complete&&!this.finishedNaturally&&this.finalState!=='fallback';this.active=active;
  this.video.hidden=!active||quiet;
  if(quiet&&!this.quiet&&!(retainComplete&&this.complete))this.showFinal();this.quiet=quiet;
  if(resume){this.complete=false;this.staticFinal=false;this.state=this.blank?'ready':'loading';if(this.sourceAssigned)this.video.currentTime=0;if(this.blank)this.copy(this.blank);}
  this.sync();this.emit();
 }

 showFinal(state='finished'){this.staticFinal=true;this.complete=true;this.finalState=state;this.sync();this.state=this.final?state:'loading';if(this.final)this.copy(this.final);this.pendingFrame=false;this.emit();}

 sync(){
  if(this.disposed)return;const wanted=this.active&&!this.quiet&&!this.complete&&!document.hidden;
  if(!wanted){if(this.playWanted){this.generation++;this.playRequest=null;if(!this.complete)this.state='paused';}this.playWanted=false;this.nativePlaying=false;clearTimeout(this.watchTimer);this.watchTimer=null;if(!this.video.paused)this.video.pause();return;}
  if(!this.playWanted){this.playWanted=true;this.generation++;this.resetProgress();}
  if(!this.blank||this.priming)return;
  if(this.sourceAssigned&&this.hasDecodedEnd()){this.finishPlayback();return;}
  if(!this.sourceAssigned)return;
  this.requestPlayback();this.watchProgress();
 }

 assignSource(resume=0){
  this.generation++;this.playRequest=null;this.nativePlaying=false;this.policyBlocked=false;this.pendingFrame=false;this.lastPresentedTime=-1;this.pendingSeek=resume>.04?resume:null;
  if(!this.video.paused)this.video.pause();
  if(this.sourceAssigned){this.makeVideoTexture();this.material.uniforms.frame.value=this.neutral;}
  this.sourceAssigned=true;this.state='starting';this.video.src=this.preloaded[`castle-page-${this.sources[this.sourceIndex]}`];this.video.load();this.resetProgress();
 }
 requestPlayback(){
  if(this.priming||!this.playWanted||this.policyBlocked||this.pendingSeek!==null||this.playRequest||!this.video.paused)return;
  const request={generation:this.generation};this.playRequest=request;this.state='starting';
  let promise;try{promise=this.video.play();}catch(error){promise=Promise.reject(error);}
  Promise.resolve(promise).catch(error=>{
   if(this.disposed||request.generation!==this.generation||!this.playWanted||this.complete)return;
   this.policyBlocked=error.name==='NotAllowedError';this.state='waiting';
   if(error.name==='NotSupportedError')this.alternateSource();else this.emit();
  }).finally(()=>{if(this.playRequest===request)this.playRequest=null;});
 }
 resetProgress(){this.progressSample={time:this.video.currentTime,frames:this.deliveredFrames,at:performance.now()};}
 hasDecodedEnd(){const v=this.video;return this.pendingSeek===null&&!v.seeking&&Number.isFinite(v.duration)&&v.duration>0&&v.currentTime>=v.duration-.002&&this.lastPresentedTime>=v.duration-1/pageFilmMedia.fps-.005;}
 finishPlayback(){if(this.complete)return;this.finishedNaturally=true;this.complete=true;this.pendingFrame=true;this.videoTexture.needsUpdate=true;this.state='finished';this.sync();this.onFrame();this.emit();}
 watchProgress(){
  if(this.watchTimer||!this.playWanted||this.disposed)return;
  this.watchTimer=setTimeout(()=>{
   this.watchTimer=null;if(!this.playWanted||this.disposed)return;
   const v=this.video,now=performance.now(),sample=this.progressSample;
   // Some WebKit seeks reach duration - 1 ns without dispatching ended.
   // Require the actual final frame timestamp as well as terminal media time.
   if(this.hasDecodedEnd()){this.finishPlayback();return;}
   // The complete blob is local: a decoder stuck before its first frame cannot
   // be waiting for network data. Reuse or fetch the alternate format.
   if(!this.policyBlocked&&(!this.nativePlaying||this.deliveredFrames===0)&&v.currentTime<.05&&now-sample.at>5000){this.recoveries++;this.alternateSource();this.emit();return;}
   if(v.currentTime>sample.time+.01||this.deliveredFrames>sample.frames)this.resetProgress();
   else if(!this.policyBlocked&&v.readyState>=2){
    let future=0,bufferedEnd=-1;for(let i=0;i<v.buffered.length;i++)if(v.buffered.start(i)<=v.currentTime+.1){bufferedEnd=Math.max(bufferedEnd,v.buffered.end(i));future=Math.max(future,v.buffered.end(i)-v.currentTime);}
    const bufferedToEnd=Number.isFinite(v.duration)&&bufferedEnd>=v.duration-.005;
    if((future>.5||bufferedToEnd)&&now-sample.at>3500){
     this.lastRecovery={time:v.currentTime,ready:v.readyState,network:v.networkState,paused:v.paused};this.recoveries++;
     if(this.reloads++===0){this.assignSource(v.currentTime);this.sync();}else this.alternateSource(v.currentTime);
     this.emit();
    }
   }
   if(this.playWanted){this.requestPlayback();this.watchProgress();}
  },500);
 }
 async alternateSource(resume=this.video.currentTime){
  if(this.disposed||this.complete||this.priming)return;
  if(this.triedAlternate){this.showFinal('fallback');return;}
  const alternate=1-this.sourceIndex;
  this.triedAlternate=true;
  this.priming=true;
  clearTimeout(this.watchTimer);this.watchTimer=null;
  try{
   await this.download(alternate);
   if(this.disposed||this.complete)return;
   this.sourceIndex=alternate;this.reloads=0;this.assignSource(resume);
  }catch{
   if(!this.disposed&&!this.complete)this.showFinal('fallback');
  }finally{
   this.priming=false;
   if(!this.disposed)this.sync();
  }
 }
 restore(){if(this.complete&&this.final)this.copy(this.final);else if(this.video.readyState>=2){this.videoTexture.needsUpdate=true;this.copy(this.videoTexture);}else if(this.border)this.copy(this.blank||this.neutral);}
 dispose(){if(this.disposed)return;this.disposed=true;this.generation++;this.playWanted=false;clearTimeout(this.watchTimer);this.abort.abort();if(this.frameRequest)this.video.cancelVideoFrameCallback(this.frameRequest);this.video.pause();this.videoTexture.dispose();this.video.removeAttribute('src');this.video.load();this.video.remove();this.target.dispose();this.neutral.dispose();this.blank?.dispose();this.final?.dispose();this.border?.dispose();this.geometry.dispose();this.material.dispose();}
}
