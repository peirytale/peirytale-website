import * as THREE from 'three';
import {idle} from '../idle.js';
import {room,objects} from './layout.js';
import {WorkshopNavigation,sourceToFloor} from './navigation.js';
import {glowGroupBounds,glowGroups,objectGlowSvg} from './object-hints.js';
const vertex=`varying vec2 sourceUV,worldPoint;void main(){sourceUV=uv;vec4 world=modelMatrix*vec4(position,1.);worldPoint=vec2(world.x,-world.y);gl_Position=projectionMatrix*viewMatrix*world;}`;
const linearRGB=`vec3 linearRGB(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}`;
const fragment=`uniform sampler2D image;uniform vec3 paper;uniform float edge;uniform bool fabric;varying vec2 sourceUV,worldPoint;
${linearRGB}
void main(){if(fabric){float lip=worldPoint.x<1309.?695.+(worldPoint.x-1100.)*48./209.:743.-(worldPoint.x-1309.)*35./63.;if(worldPoint.y>lip)discard;}vec4 c=texture2D(image,sourceUV);if(c.a<.005)discard;vec3 transmission=linearRGB(c.rgb)/paper;transmission*=1.-edge*.12;gl_FragColor=vec4(clamp((128.+127.*(transmission-1.))/255.,0.,1.),c.a);}`;
const compositeFragment=`uniform sampler2D source,paint,rest,erase,hints;
uniform vec3 paper;
uniform bool dynamic;
uniform float hintOpacity;
varying vec2 p;
${linearRGB}
void main(){
 vec3 base=texture2D(source,p).rgb;
 if(dynamic){
  base=mix(base,texture2D(rest,p).rgb,texture2D(erase,p).r);
  vec4 ink=texture2D(paint,p);
  base=ink.rgb+base*(1.-ink.a);
 }
 if(hintOpacity>0.){
  vec4 glow=texture2D(hints,p);
  vec3 light=linearRGB(glow.rgb)/paper;
  vec3 encoded=(128.+127.*(light-1.))/255.;
  base=mix(base,encoded,glow.a*hintOpacity);
 }
 gl_FragColor=vec4(base,1.);
}`;
const linear=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const paper=new THREE.Vector3(...[254,243,232].map(v=>linear(v/255)));
async function loadHintAssets(){
 // Bake each glow group from the shared SVG contours and filters once so
 // visited groups can be turned off synchronously without clipping overlaps.
 const [width,height]=room.size;
 const decoded=await Promise.all(glowGroups.map(async groupId=>{
  const image=new Image();
  image.src='data:image/svg+xml,'+encodeURIComponent(objectGlowSvg(`room-glow-${groupId}`,0,[groupId]));
  await image.decode();
  return [groupId,image];
 }));
 const scratch=document.createElement('canvas');
 scratch.width=width;scratch.height=height;
 const scratchCtx=scratch.getContext('2d');
 const layers=new Map();
 for(const [groupId,image] of decoded){
  const {x,y,width:w,height:h}=glowGroupBounds(groupId);
  scratchCtx.clearRect(0,0,width,height);
  scratchCtx.drawImage(image,0,0);
  const layer=document.createElement('canvas');
  layer.width=w;layer.height=h;
  layer.getContext('2d').drawImage(scratch,x,y,w,h,0,0,w,h);
  layers.set(groupId,{canvas:layer,x,y});
 }
 scratch.width=scratch.height=0;
 const canvas=document.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const context=canvas.getContext('2d');
 const texture=new THREE.CanvasTexture(canvas);
 texture.generateMipmaps=false;
 texture.minFilter=THREE.LinearFilter;
 return {texture,context,layers};
}
async function loadRoomTexture(blob,gpuOnly){
 if(gpuOnly&&typeof createImageBitmap==='function'){
  try{
   const bitmap=await createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none'});
   const texture=new THREE.Texture(bitmap);texture.flipY=false;texture.needsUpdate=true;
   return texture;
  }catch{/* The regular texture loader remains available. */}
 }
 const url=URL.createObjectURL(blob);
 try{
  const texture=await new THREE.TextureLoader().loadAsync(url);
  await texture.image?.decode?.().catch(()=>{});
  return texture;
 }finally{URL.revokeObjectURL(url);}
}
function disposeRoomTexture(texture){texture.dispose();texture.image.close?.();}
// Triangulated projected surfaces preserve source shading and depth.
function surface(points,{subdivide=0,thickness=0}={}){
 const contour=points.map(p=>new THREE.Vector2(p[0],-p[1]));
 const triangles=THREE.ShapeUtils.triangulateShape(contour,[]),positions=[],uvs=[],edges=[];
 function triangle(a,b,c,n){if(n){const ab=a.map((v,i)=>(v+b[i])/2),bc=b.map((v,i)=>(v+c[i])/2),ca=c.map((v,i)=>(v+a[i])/2);triangle(a,ab,ca,n-1);triangle(ab,b,bc,n-1);triangle(ca,bc,c,n-1);triangle(ab,bc,ca,n-1);return;}for(const p of [a,b,c]){positions.push(p[0],-p[1],p[2]);uvs.push(p[0]/room.sourceSize[0],1.-p[1]/room.sourceSize[1]);}}
 triangles.forEach(t=>triangle(...t.map(i=>points[i]),subdivide));
 const frontCount=positions.length/3;
 if(thickness)points.forEach((p,i)=>{const q=points[(i+1)%points.length],a=[p[0],p[1],p[2]-thickness],b=[q[0],q[1],q[2]-thickness];triangle(p,q,a,0);triangle(q,b,a,0);edges.push(i);});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.addGroup(0,frontCount,0);if(edges.length)g.addGroup(frontCount,positions.length/3-frontCount,1);g.computeVertexNormals();return g;
}
export class WorkshopScene{
 constructor(renderer,loader,onFrame=()=>{}){
  this.renderer=renderer;this.loader=loader;this.onFrame=onFrame;this.scene=new THREE.Scene();this.camera=new THREE.OrthographicCamera(room.crop[0],room.crop[0]+room.crop[2],-room.crop[1],-room.crop[1]-room.crop[3],1,4000);this.camera.position.z=2000;
  const gl=renderer.getContext(),samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA8,gl.SAMPLES);this.target=new THREE.WebGLRenderTarget(960,672,{depthBuffer:true,samples:Math.max(0,...Array.from(samples||[]).filter(n=>n<=4)),generateMipmaps:false});this.target.texture.colorSpace=THREE.NoColorSpace;
  this.paint=this.target.clone();this.rest=this.target.clone();this.erase=this.target.clone();
  this.reference=new THREE.WebGLRenderTarget(960,672,{depthBuffer:false,samples:0,generateMipmaps:false});this.reference.texture.colorSpace=THREE.NoColorSpace;
  // Each replacement reveals the clean plate only through the original
  // object's fixed footprint, then composites its visual over the room.
  this.eraseScene=new THREE.Scene();this.eraseNodes=new Map();this.eraseMaterial=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false});
  this.compositeGeometry=new THREE.PlaneGeometry(2,2);this.compositeMaterial=new THREE.ShaderMaterial({uniforms:{source:{value:this.reference.texture},paint:{value:this.paint.texture},rest:{value:this.rest.texture},erase:{value:this.erase.texture},dynamic:{value:false},hints:{value:null},hintOpacity:{value:0},paper:{value:paper}},vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:compositeFragment,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.NoBlending});
  this.composite=new THREE.Mesh(this.compositeGeometry,this.compositeMaterial);
  this.composite.frustumCulled=false;this.composite.renderOrder=-1;this.composite.visible=false;
  this.nodes=new Map();this.materials=[];this.textures=[];this.visuals=new Map();this.navigation=new WorkshopNavigation();this.actors=new THREE.Group();this.actors.name='workshop-dynamic-actors';this.actorScene=new THREE.Scene();this.actorScene.add(this.composite,this.actors);this.activeHintGroups=new Set(glowGroups);this.hintLayers=null;this.hintContext=null;this.hintTexture=null;this.dirty=true;this.selected=null;this.ready=null;this.disposed=false;
 }
 get texture(){return this.composited?this.target.texture:this.reference.texture;}
 get hintOpacity(){return this.compositeMaterial.uniforms.hintOpacity.value;}
 setHintOpacity(opacity){
  if(this.hintOpacity===opacity)return;
  this.compositeMaterial.uniforms.hintOpacity.value=opacity;
  this.dirty=true;
 }
 setActiveHintGroups(groups){
  const next=new Set(glowGroups.filter(g=>groups.includes?groups.includes(g):groups.has(g)));
  if(next.size===this.activeHintGroups.size&&[...next].every(g=>this.activeHintGroups.has(g)))return;
  this.activeHintGroups=next;
  this.paintHints();
  this.dirty=true;
 }
 paintHints(){
  if(!this.hintContext||!this.hintTexture)return;
  const [width,height]=room.size;
  this.hintContext.clearRect(0,0,width,height);
  for(const groupId of glowGroups){
   if(!this.activeHintGroups.has(groupId))continue;
   const layer=this.hintLayers?.get(groupId);
   if(layer)this.hintContext.drawImage(layer.canvas,layer.x,layer.y);
  }
  this.hintTexture.needsUpdate=true;
 }
 disposeHintLayers(){
  if(this.hintLayers){
   for(const {canvas} of this.hintLayers.values())canvas.width=canvas.height=0;
   this.hintLayers.clear();
   this.hintLayers=null;
  }
  this.hintContext=null;
  this.hintTexture=null;
 }
 async prepare(background=false,{deferHints=false}={}){
  if(!background)this.prioritizePreparation?.();
  if(this.ready)return this.ready;
  const demand=new Promise(resolve=>{this.prioritizePreparation=resolve;});
  const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const yieldForAnimation=()=>background?Promise.race([idle(),demand]):nextFrame();
  const assets=room.assets.map(async (name,index)=>{
   const texture=await loadRoomTexture(await this.loader.load(name),index<2);
   texture.colorSpace=THREE.NoColorSpace;
   texture.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());
   return texture;
  });
  const attachHints=hintAssets=>{
   if(this.disposed||!hintAssets)return;
   this.textures.push(hintAssets.texture);
   this.hintTexture=hintAssets.texture;
   this.hintContext=hintAssets.context;
   this.hintLayers=hintAssets.layers;
   this.paintHints();
   this.compositeMaterial.uniforms.hints.value=this.hintTexture;
   this.dirty=true;
   if(this.loaded)this.onFrame();
  };
  const jobs=deferHints?assets:[...assets,loadHintAssets()];
  this.ready=Promise.allSettled(jobs).then(async results=>{
   const values=results.filter(r=>r.status==='fulfilled').map(r=>r.value),failed=results.find(r=>r.status==='rejected');
   if(this.disposed||failed){
    for(const value of values){
     if(value?.layers){disposeRoomTexture(value.texture);for(const {canvas} of value.layers.values())canvas.width=canvas.height=0;}
     else disposeRoomTexture(value);
    }
    if(failed)throw failed.reason;return;
   }
   const [source,backgroundTex,dressAtlas,hintAssets]=values;
   this.textures=[source,backgroundTex,dressAtlas];
   dressAtlas.generateMipmaps=false;dressAtlas.minFilter=THREE.LinearFilter;
   this.dressAtlas=dressAtlas;
   this.source=source;this.background=backgroundTex;
   if(hintAssets)attachHints(hintAssets);
   await yieldForAnimation();if(this.disposed)return;
   this.renderer.initTexture(source);
   await yieldForAnimation();if(this.disposed)return;
   this.renderer.initTexture(backgroundTex);
   await yieldForAnimation();if(this.disposed)return;
   this.build();
   await yieldForAnimation();if(this.disposed)return;
   if(this.renderer.compileAsync){
    const r=this.renderer,prev=r.getRenderTarget();
    const prevComposite=this.composite.visible;
    const actorVis=this.actors.children.map(c=>[c,c.visible]);
    this.composite.visible=true;
    for(const [c] of actorVis)c.visible=true;
    let p1,p2;
    try{
     r.setRenderTarget(this.rest);p1=r.compileAsync(this.scene,this.camera);
     r.setRenderTarget(this.target);p2=r.compileAsync(this.actorScene,this.camera);
    }finally{r.setRenderTarget(prev);this.composite.visible=prevComposite;for(const [c,v] of actorVis)c.visible=v;}
    await Promise.all([p1,p2]).catch(()=>{});
    await yieldForAnimation();if(this.disposed)return;
   }
   this.prepareBaseline();
   await yieldForAnimation();if(this.disposed)return;
   this.loaded=true;
   // The baked room already supplies the reveal while no character is drawn.
   if(background)this.onFrame();else this.draw();
   // Glow hints only fade in after the 3.45s intro + outfit change, so rasterizing
   // the 4 full-page Gaussian blur SVGs after the room is visible keeps opening smooth.
   if(deferHints&&!this.hintTexture){
    this.hintsReady=idle().then(()=>this.disposed?null:loadHintAssets()).then(attachHints).catch(console.warn);
   }
  }).catch(e=>{this.textures.forEach(disposeRoomTexture);this.textures=[];this.disposeHintLayers();this.ready=null;throw e;}).finally(()=>{this.prioritizePreparation=null;});return this.ready;
 }
 material(image,edge=0){const m=new THREE.ShaderMaterial({uniforms:{image:{value:image},paper:{value:paper},edge:{value:edge},fabric:{value:false}},vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide,toneMapped:false,transparent:true,blending:THREE.NormalBlending});this.materials.push(m);return m;}
 build(){
  const base=this.material(this.background);this.scene.add(new THREE.Mesh(surface([[0,0,-600],[1445,0,-600],[1445,1088,-600],[0,1088,-600]]),base));
  // One continuous floor plane and the two walls share their actual rear edge.
  // Projection is baked in the texture; floor depth is also usable by actors.
  const floorDepth=p=>-120+sourceToFloor(p)[1]*440;
  const leftEdge=[[90,804],[437,690],[768,712]],rightEdge=[[768,712],[1070,774],[1352,847]];
  for(const part of room.surfaces){let points=part.points;if(part.id==='floor')points=room.floor.map(p=>[...p,floorDepth(p)]);if(part.id==='left-wall')points=[[30,25,-420],[768,25,-420],...[...leftEdge].reverse().map(p=>[...p,floorDepth(p)])];if(part.id==='right-wall')points=[[768,25,-420],[1385,25,-420],...[...rightEdge].reverse().map(p=>[...p,floorDepth(p)])];const mesh=new THREE.Mesh(surface(points),base);mesh.name=part.id;mesh.userData.surface={...part,points};this.scene.add(mesh);}
  for(const data of objects){
   const bounds={left:Math.min(...data.polygon.map(p=>p[0])),right:Math.max(...data.polygon.map(p=>p[0])),top:Math.min(...data.polygon.map(p=>p[1])),bottom:Math.max(...data.polygon.map(p=>p[1]))};
   const anchor=data.axis||[data.kind==='book'?bounds.left:(bounds.left+bounds.right)/2,data.kind==='dress'?bounds.top:bounds.bottom];
   const front=this.material(this.source),edge=this.material(this.source,1),geometry=surface(data.polygon.map(p=>[...p,data.depth]),{subdivide:data.kind==='dress'?3:1,thickness:data.thickness});
   geometry.translate(-anchor[0],anchor[1],-data.depth);
   const node=new THREE.Mesh(geometry,[front,edge]);node.position.set(anchor[0],-anchor[1],data.depth);node.name=data.id;node.userData={...data,bounds,anchor,sourceUV:geometry.attributes.uv.array.slice()};this.nodes.set(data.id,node);this.scene.add(node);
   node.material.forEach(m=>m.uniforms.fabric.value=data.kind==='fabric');
   // The erase mask uses the source contour independently of replacement UVs.
   const erase=new THREE.Mesh(geometry,this.eraseMaterial);erase.position.copy(node.position);erase.visible=false;this.eraseNodes.set(data.id,erase);this.eraseScene.add(erase);
  }
  this.referenceScene??=new THREE.Scene();
  if(!this.referenceMesh){
   this.referenceMesh=new THREE.Mesh(surface([[0,0,0],[1445,0,0],[1445,1088,0],[0,1088,0]]),this.material(this.source));
   this.referenceScene.add(this.referenceMesh);
  }
 }
 renderTo(target,scene=this.scene,camera=this.camera,{clear=true,background=0x808080,opacity=1}={}){const r=this.renderer,previous=r.getRenderTarget(),auto=r.autoClear,color=r.getClearColor(new THREE.Color()),alpha=r.getClearAlpha(),shadowAuto=r.shadowMap.autoUpdate,shadowNeeds=r.shadowMap.needsUpdate;try{r.autoClear=clear;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;r.setClearColor(background,opacity);r.setRenderTarget(target);r.render(scene,camera);}finally{r.setRenderTarget(previous);r.setClearColor(color,alpha);r.autoClear=auto;r.shadowMap.autoUpdate=shadowAuto;r.shadowMap.needsUpdate=shadowNeeds;}}
 renderRest(){
  const visible=[...this.nodes.values()].map(n=>[n,n.visible]);for(const [n] of visible)n.visible=false;
  this.renderTo(this.rest);
  for(const [n,v] of visible)n.visible=v;
 }
 renderReference(){
  this.referenceScene??=new THREE.Scene();if(!this.referenceMesh){this.referenceMesh=new THREE.Mesh(surface([[0,0,0],[1445,0,0],[1445,1088,0],[0,1088,0]]),this.material(this.source));this.referenceScene.add(this.referenceMesh);}this.renderTo(this.reference,this.referenceScene);
 }
 prepareBaseline(){
  this.renderRest();
  this.renderReference();
 }
 draw(){if(!this.loaded||!this.dirty||this.disposed)return false;
  const active=new Set([...this.visuals].filter(([,visual])=>{
   return visual.external!==this.source||visual.mapping!=='source-projection';
  }).map(([id])=>id));
  this.compositeMaterial.uniforms.dynamic.value=active.size>0;
  if(active.size){
   for(const [id,n] of this.eraseNodes)n.visible=active.has(id);this.renderTo(this.erase,this.eraseScene,this.camera,{background:0x000000});
   const visibility=this.scene.children.map(n=>[n,n.visible]);
   try{for(const [n] of visibility)n.visible=active.has(n.name);this.renderTo(this.paint,this.scene,this.camera,{background:0x000000,opacity:0});}finally{for(const [n,v] of visibility)n.visible=v;}
  }
  // Composite the hints with the room before blending the actor over them.
  // The actor's own alpha covers the glow at the silhouette.
  this.composite.visible=true;
  try{this.renderTo(this.target,this.actorScene,this.camera);}finally{this.composite.visible=false;}
  this.composited=true;this.dirty=false;this.onFrame();return true;}
 // Replace a visual slot without coupling future merchandise to geometry/routes.
 // Passing a complete source atlas uses source-projection; a standalone photo
 // uses object-bounds UVs. Caller owns permissions; no remote fetching here.
 setUV(node,mapping){const uv=node.geometry.attributes.uv;if(mapping==='source-projection'){uv.array.set(node.userData.sourceUV);uv.needsUpdate=true;return;}const p=node.geometry.attributes.position,b=node.userData.bounds;for(let i=0;i<uv.count;i++){const x=p.getX(i)+node.userData.anchor[0],y=-p.getY(i)+node.userData.anchor[1];uv.setXY(i,(x-b.left)/(b.right-b.left),1-(y-b.top)/(b.bottom-b.top));}uv.needsUpdate=true;}
 replaceVisual(id,texture,{mapping='object-bounds'}={}){const node=this.nodes.get(id);if(!node)throw Error('Unknown workshop object');const previous=this.visuals.get(id);let view;if(texture){view=texture.clone();view.colorSpace=THREE.NoColorSpace;view.needsUpdate=true;this.visuals.set(id,{external:texture,view,mapping});}else this.visuals.delete(id);this.setUV(node,texture?mapping:'source-projection');node.material.forEach(m=>m.uniforms.image.value=view||this.source);previous?.view.dispose();this.dirty=true;}
 setActorAdapter(adapter){this.cancelInteraction();this.actorAdapter=adapter;}
 attachActor(node){this.actors.add(node);this.dirty=true;return ()=>{this.actors.remove(node);this.dirty=true;};}
 cancelInteraction(){this.interactionAbort?.abort();this.interactionAbort=null;}
 beginInteraction(id,{onActivate=()=>{}}={}){this.cancelInteraction();const abort=new AbortController();this.interactionAbort=abort;const data=this.nodes.get(id)?.userData;if(!data)return null;const plan=this.planInteraction(id,this.actorAdapter?.getPosition?.()||room.entry);return {object:id,kind:data.kind,plan,signal:abort.signal,activate:()=>{if(abort.signal.aborted||this.disposed)return;this.selected=id;onActivate(data);}};}
 beginWalk(point,{onActivate=()=>{}}={}){
  let destination=[...point];if(!this.navigation.walkable(destination)){const key=this.navigation.nearest(destination);if(key==null)return null;destination=this.navigation.point(key);}
  const from=this.actorAdapter?.getPosition?.()||room.entry,route=this.navigation.route(from,destination);if(!route)return null;
  this.cancelInteraction();this.selected=null;const abort=new AbortController();this.interactionAbort=abort;
  return {object:null,kind:'floor',plan:{id:null,approach:destination,route,floorRoute:route.map(p=>this.floorPoint(p)),directions:route.slice(1).map((p,i)=>this.navigation.direction(route[i],p))},signal:abort.signal,activate:()=>{if(!abort.signal.aborted&&!this.disposed)onActivate();}};
 }
 planInteraction(id,from=room.entry){const object=this.nodes.get(id)?.userData;if(!object)return null;const route=this.navigation.route(from,object.approach);return {id,approach:object.approach,route,floorRoute:route?.map(p=>this.floorPoint(p)),directions:route?.slice(1).map((p,i)=>this.navigation.direction(route[i],p))};}
 floorPoint(p){return sourceToFloor(p);}
 // Character foot world position shares the room floor and its depth buffer.
 floorWorld(p){return new THREE.Vector3(p[0],-p[1],-120+sourceToFloor(p)[1]*440);}
 releaseGPU(){
  // Three r186 retains old-generation dispose listeners through context restore.
  // Release owned handles while the context is lost (GL deletes are no-ops),
  // removing those listeners before the next generation. CPU data stays intact.
  if(!this.renderer.getContext().isContextLost())return;
  for(const t of this.textures)t.dispose();for(const {view} of this.visuals.values())view.dispose();
  this.scene.traverse(n=>n.geometry?.dispose());this.referenceMesh?.geometry.dispose();this.materials.forEach(m=>m.dispose());this.eraseMaterial.dispose();this.compositeGeometry.dispose();this.compositeMaterial.dispose();for(const target of [this.target,this.paint,this.rest,this.reference,this.erase])target.dispose();
 }
 isActor(node){for(let n=node;n;n=n.parent)if(n===this.actors)return true;return false;}
 restore(){for(const t of this.textures)t.needsUpdate=true;for(const {view} of this.visuals.values())view.needsUpdate=true;if(this.loaded)this.prepareBaseline();this.dirty=true;this.draw();}
 dispose(){this.disposed=true;this.cancelInteraction();this.actorScene.remove(this.actors);this.actors.clear();this.scene.traverse(n=>n.geometry?.dispose());this.referenceMesh?.geometry.dispose();this.materials.forEach(m=>m.dispose());this.textures.forEach(disposeRoomTexture);this.disposeHintLayers();for(const {view} of this.visuals.values())view.dispose();this.visuals.clear();this.eraseMaterial.dispose();this.compositeGeometry.dispose();this.compositeMaterial.dispose();for(const target of [this.target,this.paint,this.rest,this.reference,this.erase])target.dispose();}
}
