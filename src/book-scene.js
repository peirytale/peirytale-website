import * as THREE from 'three';
import {PageFilmCompositor} from './page-film/compositor.js';
import {decodePageFilm,completionShader} from './page-film/shader.js';
import {completionEffect} from './content/page-film.js';
import {copy,pageTypography,pageTextRows,pageStackAmount,pageHint} from './content/book.js';
import {drawBrandWordmark} from './content/brand-wordmark.js';
import {followReadingFrame,isPortraitBook,overviewFrame,readingFrame,readingZoomDuration,zoomReadingFrame} from './reading-frame.js';
import {ClothCase,FRONT_BOARD_THICKNESS} from './cloth-case.js';
import {createBookMarker,markerAttachment,createSpineBacking,updateSpineBacking} from './book-marker.js';
import {createLeafGeometry,updateLeafGeometry,conformCoverEndpaper,leftStackThickness} from './page-geometry.js';
import {rightSurfaceZ,PAPER_SURFACE_Z} from './binding-kinematics.js';
import {PAGE_WIDTH,PAGE_HEIGHT,paperHingeX} from './book-dimensions.js';

const smooth=p=>p*p*(3-2*p);
const PAPER_PALETTE={clear:0xfdf0f6,hemi:0xdec4d4,sun:0xfffaf6,shadow:[.46,.28,.40,.15],edge:0xecdee6,sheetEdge:0xf4e8ef,paper:[252,247,246]};
export class BookScene{
 constructor(canvas,onReady){
  this.canvas=canvas;this.dirty=true;this.opened=false;this.progress=0;this.chapter=0;this.quiet=false;this.leftStack=0;
  const cfg=PAPER_PALETTE;
  this.readingFrame=overviewFrame;this.framing=false;
  this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
  this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));this.renderer.setClearColor(cfg.clear);
  this.filmMap={value:null};this.filmMaterials=new Set();this.completionProgress={value:-1};this.canvas.dataset.completionEffect='none';this.supportsFilmCache=this.renderer.extensions.has('EXT_color_buffer_float');
  this.renderer.shadowMap.autoUpdate=false;this.renderer.shadowMap.needsUpdate=true;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  this.scene=new THREE.Scene();this.camera=new THREE.OrthographicCamera(-5,5,4,-4,.1,100);this.camera.position.set(0,0,15);
  this.scene.add(new THREE.HemisphereLight(0xffffff,cfg.hemi,2.0));
  const sun=new THREE.DirectionalLight(cfg.sun,2.35);sun.position.set(-4,5,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.1,far:25});sun.shadow.bias=-.0003;sun.shadow.normalBias=.015;sun.shadow.intensity=.34;this.scene.add(sun);
  const tableMaterial=new THREE.MeshStandardMaterial({map:this.createTableTexture(),roughness:1});
  this.table=new THREE.Mesh(new THREE.PlaneGeometry(36,36),tableMaterial);this.table.position.z=-.9;
  const shadowTint={value:new THREE.Vector4(...cfg.shadow)};
  const contact=new THREE.Mesh(new THREE.PlaneGeometry(12,8.8),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{spread:{value:0},tint:shadowTint},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv;uniform float spread;uniform vec4 tint;void main(){vec2 p=abs(vUv-.5)*2.;float a=(1.-smoothstep(.50,1.,p.x))*(1.-smoothstep(.46,1.,p.y));gl_FragColor=vec4(tint.rgb,a*tint.a);}' }));contact.position.set(.1,-.12,-.86);this.scene.add(contact);this.contactShadow=contact;this.table.receiveShadow=false;this.scene.add(this.table);
  this.bookMount=new THREE.Group();this.scene.add(this.bookMount);this.book=new THREE.Group();this.bookMount.add(this.book);
  this.restRotation=new THREE.Euler(-.40,.12,-.12);this.book.rotation.copy(this.restRotation);this.book.scale.setScalar(.84);
  this.clothCase=new ClothCase();this.book.add(this.clothCase.mesh);this.clothCase.mesh.castShadow=true;this.clothCase.mesh.receiveShadow=true;
  this.blackEdgeMaterial=new THREE.MeshStandardMaterial({color:0x27252a,roughness:1});this.white=this.paperCanvas(false,cfg.paper);this.black=this.paperCanvas(true);this.textureCache=new Map();
  const blank=this.texture('white'),black=this.texture('black');
  this.edgeMaterial=new THREE.MeshStandardMaterial({color:cfg.edge,roughness:1});
  this.edgeMaterial.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 paperPosition;').replace('#include <begin_vertex>','#include <begin_vertex>\npaperPosition=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 paperPosition;').replace('#include <color_fragment>',`#include <color_fragment>
    float d=paperPosition.z*170.;float line=abs(fract(d)-.5);float aa=max(fwidth(d),.04);
    diffuseColor.rgb*=1.-.13*(1.-smoothstep(.10,.10+aa,line));
    float clothJoin=1.-smoothstep(.004,.025,abs(paperPosition.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.025,.082),clothJoin);`);
  };
  this.edgeMaterial.customProgramCacheKey=()=> 'paper-signatures-v2';
  this.blocks=[-1,1].map(side=>{
   const top=this.paperMaterial(black),back=this.paperMaterial(blank,true);
   // Both stacks are extruded along Y. Only the hint sheet curls diagonally.
   const geometry=createLeafGeometry({rows:1,thickness:side<0?.008:.36,block:side>0});updateLeafGeometry(geometry,0,side);
   const mesh=new THREE.Mesh(geometry,[top,back,this.edgeMaterial]);mesh.castShadow=true;mesh.receiveShadow=true;this.book.add(mesh);return mesh;
  });
  // A narrow, continuous lining remains recessed under the finite-thickness
  // hinge. No top-facing strip bridges or obscures the printed surfaces.
  this.blocks[0].material[1].map=black;this.spine=createSpineBacking();this.book.add(this.spine);
  // A normal turn is cylindrical along the height. Keep the dense grid only
  // while the diagonal corner is actually bent, including its handoff.
  this.curlGeometry=createLeafGeometry({rows:80,cornerOnly:true});
  this.sheets=Array.from({length:6},(_,i)=>{
   const material=[this.paperMaterial(blank),this.paperMaterial(blank,true),new THREE.MeshStandardMaterial({color:cfg.sheetEdge,roughness:1})];
   const mesh=new THREE.Mesh(createLeafGeometry({rows:1}),material);mesh.visible=false;mesh.castShadow=true;mesh.receiveShadow=true;this.book.add(mesh);return mesh;
  });
  this.turnGeometry=this.sheets[0].geometry;
  const markCanvas=document.createElement('canvas');markCanvas.width=1024;markCanvas.height=256;
  this.drawMark=()=>{const ctx=markCanvas.getContext('2d');ctx.clearRect(0,0,1024,256);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.font='700 144px "Fraunces","GenWanMin2TW",Georgia,serif';ctx.fillText('Peiry Tale',512,128,860);};
  this.drawMark();this.markTexture=new THREE.CanvasTexture(markCanvas);this.markTexture.colorSpace=THREE.SRGBColorSpace;
  this.ribbon=createBookMarker(this.markTexture);this.book.add(this.ribbon);
  this.canvas.dataset.binding='loaded';this.canvas.dataset.bindingGeometry='continuous-cloth';
  document.addEventListener('visibilitychange',()=>{this.lastTick=performance.now();});this.resize=()=>this.fit();window.addEventListener('resize',this.resize);this.fit();this.pose(0);this.setMotion('resting');
  this.ensureFilmCompositor=()=>{
   if(!this.filmCompositor&&this.supportsFilmCache){
    this.filmCompositor=new PageFilmCompositor(this.renderer,this.blocks,{background:[this.table,this.contactShadow,...this.ribbon.children.filter(o=>o.name!=='bound-ribbon')],foreground:[...this.book.children.filter(o=>o!==this.ribbon),...this.ribbon.children.filter(o=>o.name==='bound-ribbon')],completionProgress:this.completionProgress});
   }
   return this.filmCompositor;
  };
  this.ready=this.makeCover().then(()=>this.renderer.compileAsync(this.scene,this.camera)).finally(()=>onReady?.());
  document.fonts?.load('500 68px "Iansui"').catch(()=>{});
  document.fonts?.ready.then(()=>{
   this.drawMark();this.markTexture.needsUpdate=true;
   for(const [k,tex] of this.textureCache){if(k.includes('/')){tex.dispose();this.textureCache.delete(k);}}
   if(this.page?.heading&&!this.animation)this.setSpread(this.page,this.chapter,this.lang);
   this.dirty=true;
  }).catch(()=>{});
  this.tick=this.tick.bind(this);this.frame=requestAnimationFrame(this.tick);
 }
 createTableTexture(){
  const size=512,c=document.createElement('canvas');c.width=size;c.height=size;const ctx=c.getContext('2d');
  // Pink Macaron sunlit English cottage gingham-linen desk:
  // blossom blush primary + butter-yellow sunbeam + sky-blue & lilac whispers.
  const base=ctx.createLinearGradient(0,0,size,size);
  base.addColorStop(0,'#fff1f7');base.addColorStop(.48,'#fde8f1');base.addColorStop(1,'#f9ecfa');
  ctx.fillStyle=base;ctx.fillRect(0,0,size,size);
  const butterSun=ctx.createRadialGradient(size*.28,size*.26,10,size*.28,size*.26,size*.44);
  butterSun.addColorStop(0,'rgba(255,247,214,0.72)');butterSun.addColorStop(.55,'rgba(255,238,245,0.28)');butterSun.addColorStop(1,'rgba(253,234,243,0)');
  ctx.fillStyle=butterSun;ctx.fillRect(0,0,size,size);
  const skyGlow=ctx.createRadialGradient(size*.72,size*.70,10,size*.72,size*.70,size*.40);
  skyGlow.addColorStop(0,'rgba(218,236,255,0.44)');skyGlow.addColorStop(1,'rgba(218,236,255,0)');
  ctx.fillStyle=skyGlow;ctx.fillRect(0,0,size,size);
  const lilacGlow=ctx.createRadialGradient(size*.76,size*.24,8,size*.76,size*.24,size*.36);
  lilacGlow.addColorStop(0,'rgba(237,222,255,0.38)');lilacGlow.addColorStop(1,'rgba(237,222,255,0)');
  ctx.fillStyle=lilacGlow;ctx.fillRect(0,0,size,size);
  // Delicate pink gingham weave with a whisper of pastel blue cross-thread
  ctx.fillStyle='rgba(244,174,204,0.075)';
  for(let i=0;i<size;i+=8){ctx.fillRect(i,0,2.5,size);ctx.fillRect(0,i,size,2.5);}
  ctx.fillStyle='rgba(176,208,246,0.042)';
  for(let i=4;i<size;i+=8){ctx.fillRect(i,0,1.2,size);ctx.fillRect(0,i,size,1.2);}
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
 }
 paperMaterial(map,verso=false){
  // Keep the paper below light clipping so its real surface normals remain
  // readable. Ambient light reaches the bound seam less readily than the
  // exposed leaf; this soft contact occlusion follows the material root even
  // while turning, rather than drawing a line over the book viewport.
  const material=new THREE.MeshStandardMaterial({map,color:0xebebeb,roughness:.97,metalness:0});
  const film={enabled:{value:0},map:{value:null},id:null,transform:{value:new THREE.Vector2(.5,.5)}};material.userData.pageFilm=film;this.filmMaterials.add(material);
  material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{pageFilmMap:film.map,pageFilmEnabled:film.enabled,pageFilmTransform:film.transform,completionProgress:this.completionProgress});
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 filmUv;').replace('#include <begin_vertex>','#include <begin_vertex>\nfilmUv=uv;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D pageFilmMap;uniform float pageFilmEnabled;uniform vec2 pageFilmTransform;varying vec2 filmUv;\n'+decodePageFilm+completionShader).replace('#include <map_fragment>','#include <map_fragment>\nif(pageFilmEnabled>.5){vec3 filmSample=texture2D(pageFilmMap,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y)).rgb;diffuseColor.rgb*=pageFilmEnabled>1.5?pageFilmRawTransmission(filmSample):pageFilmTransmission(filmSample);}');
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`if(pageFilmEnabled>.5)outgoingLight=castleCompletionColor(outgoingLight,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y));\n#include <opaque_fragment>`);
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float bindingDistance;').replace('#include <begin_vertex>',`#include <begin_vertex>\nbindingDistance=(${verso?'1.-uv.x':'uv.x'})*${PAGE_WIDTH.toFixed(8)};`);
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float bindingDistance;').replace('#include <aomap_fragment>',`#include <aomap_fragment>
    float distanceFromBinding=max(bindingDistance,0.);
    float bindingOcclusion=.28*exp(-distanceFromBinding/.28)+.14*exp(-distanceFromBinding/.018);
    reflectedLight.indirectDiffuse*=1.-bindingOcclusion;`);
  };
  material.customProgramCacheKey=()=>`bound-paper-film-v1-${verso?'verso':'front'}`;
  return material;
 }
 paperCanvas(dark,whiteBase=[252,247,246]){
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1408;const c=canvas.getContext('2d');
  // Deterministic fine fibres and broad, quiet density variation keep black
  // stock charcoal and white stock warm without adding decorative content.
  const image=c.createImageData(canvas.width,canvas.height);let seed=1947;
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const grain=((seed>>>24)/255-.5)*3.0,wave=Math.sin(x*.013+y*.009)*.8+Math.sin(y*.081)*.45,k=(y*canvas.width+x)*4;
   const base=dark?[30,29,34]:whiteBase;for(let i=0;i<3;i++)image.data[k+i]=base[i]+grain+wave;image.data[k+3]=255;
  }
  c.putImageData(image,0,0);return canvas;
 }
 mediaTexture(id){return id==='castle'?(this.pageFilm?.adventure?.texture||this.pageFilm?.texture):id==='workshop'?(this.pageFilm?.workshop?(['turning','clearing'].includes(this.pageFilm.mode)?this.pageFilm.texture:this.pageFilm.workshop.loaded?this.pageFilm.workshop.texture:this.workshopPreview||null):this.workshopPreview||null):id==='journey'&&this.journeyChapter?this.journeyChapter.texture:null;}
 async attachWorkshopPreview(blob){
  if(this.workshopPreview||!blob)return;
  const [sx,sy,sw,sh]=[42,42,1360,952],w=960,h=672;
  let tex=null;
  if(typeof createImageBitmap==='function'){
   const bitmap=await createImageBitmap(blob,sx,sy,sw,sh,{resizeWidth:w,resizeHeight:h,imageOrientation:'flipY',premultiplyAlpha:'none'}).catch(()=>null);
   if(bitmap){
    tex=new THREE.Texture(bitmap);
    tex.flipY=false;
    tex.needsUpdate=true;
   }
  }
  if(!tex){
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=c.getContext('2d');
   const url=URL.createObjectURL(blob);
   try{const img=new Image();img.src=url;await img.decode();ctx.drawImage(img,sx,sy,sw,sh,0,0,w,h);}
   finally{URL.revokeObjectURL(url);}
   tex=new THREE.CanvasTexture(c);
  }
  tex.colorSpace=THREE.NoColorSpace;tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;
  this.workshopPreview=tex;
  this.canvas.dataset.workshopPreview='true';
  this.updatePageFilmMaps();
 }
 updatePageFilmMaps(){for(const material of this.filmMaterials){const f=material.userData.pageFilm;const map=this.mediaTexture(f.id);f.map.value=map;f.enabled.value=map?(map===this.workshopPreview?2:1):0;}this.filmMap.value=this.mediaTexture(this.page?.id);this.dirty=true;}
 setFilmLayer(material,id,side,verso=false){const f=material.userData.pageFilm;if(!f)return;f.id=id;const map=this.mediaTexture(id);f.map.value=map;f.enabled.value=map?(map===this.workshopPreview?2:1):0;f.transform.value.set(verso?.5:side*.5,verso?0:.5);}
 attachPageFilm(film){this.pageFilm=film;this.updatePageFilmMaps();this.filmCompositor?.invalidate();this.dirty=true;}
 warmFilmCompositor(){
  if(this.filmCompositorWarm||!this.supportsFilmCache||!this.renderer.compileAsync)return this.filmCompositorWarm||Promise.resolve();
  this.filmCompositorWarm=(async()=>{
   await this.ready;
   const comp=this.ensureFilmCompositor();
   if(!comp||this.renderer.getContext().isContextLost())return;
   const r=this.renderer,prev=r.getRenderTarget();
   const light=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,samples:comp.samples,generateMipmaps:false});
   light.texture.colorSpace=THREE.LinearSRGBColorSpace;
   const coords=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false});
   coords.texture.colorSpace=THREE.NoColorSpace;
   let p1,p2,p3;
   try{
    r.setRenderTarget(light);p1=r.compileAsync(this.scene,this.camera);
    r.setRenderTarget(coords);p2=r.compileAsync(comp.uvScene,this.camera);
    r.setRenderTarget(null);p3=r.compileAsync(comp.scene,comp.camera);
   }finally{r.setRenderTarget(prev);}
   await Promise.all([p1,p2,p3]).catch(()=>{});
   light.dispose();coords.dispose();
  })();
  return this.filmCompositorWarm;
 }
 attachJourney(journey){this.journeyChapter=journey;this.updatePageFilmMaps();this.filmCompositor?.invalidate();this.dirty=true;}
 projectPagePoint(x,y){
  this.book.updateWorldMatrix(true,false);
  const p=new THREE.Vector3(paperHingeX(1)+(x/960-.5)*2*PAGE_WIDTH,(.5-y/672)*PAGE_HEIGHT,PAPER_SURFACE_Z+.002).applyMatrix4(this.book.matrixWorld).project(this.camera);
  return {x:(p.x+1)*this.width/2,y:(1-p.y)*this.height/2};
 }
 pageProjection(){
  // The orthographic projection of the paper plane is affine.
  const origin=this.projectPagePoint(0,0),right=this.projectPagePoint(960,0),bottom=this.projectPagePoint(0,672);
  return ([x,y])=>({
   x:origin.x+(right.x-origin.x)*x/960+(bottom.x-origin.x)*y/672,
   y:origin.y+(right.y-origin.y)*x/960+(bottom.y-origin.y)*y/672,
  });
 }
 unprojectPagePoint(clientX,clientY){
  const rect=this.canvas.getBoundingClientRect(),pointer=new THREE.Vector2((clientX-rect.left)/rect.width*2-1,1-(clientY-rect.top)/rect.height*2),ray=new THREE.Raycaster();
  this.scene.updateMatrixWorld(true);ray.setFromCamera(pointer,this.camera);
  const hit=ray.intersectObjects(this.blocks,false).find(h=>h.face?.materialIndex===0&&h.uv);
  if(!hit)return null;const side=hit.object===this.blocks[0]?-1:1;
  return [( .5+side*hit.uv.x*.5)*960,(1-hit.uv.y)*672];
 }
 texture(stock,page,lang='zh-TW'){
  const key=page?.heading?`${lang}/${page.id}/${this.mobile?'mobile':'desktop'}`:stock;if(this.textureCache.has(key))return this.textureCache.get(key);
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1408;const c=canvas.getContext('2d');c.drawImage(stock==='black'?this.black:this.white,0,0);
  if(page?.heading){
   this.drawStorybookOrnaments(c);
   const {label,lines}=pageTextRows(page),layout=pageTypography.layout,size=this.mobile?'mobile':'desktop';
   const headingSize=(lang==='en'?pageTypography.englishHeading:pageTypography.heading)[size];
   c.textAlign='center';c.textBaseline='middle';
   if(page.id==='title-page'){
    drawBrandWordmark(c,layout.x,layout.labelY-4,this.mobile?420:390,layout.labelColor);
   }else{
    c.fillStyle=layout.labelColor;c.font=`${pageTypography.weight} ${pageTypography.label[size]}px ${pageTypography.family}`;
    c.fillText(label,layout.x,layout.labelY,layout.maxWidth);
   }
   c.fillStyle=layout.headingColor;c.font=`${pageTypography.weight} ${headingSize}px ${pageTypography.family}`;
   lines.forEach((line,i)=>c.fillText(line,layout.x,layout.headingY+i*layout.lineHeight,layout.maxWidth));
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.textureCache.set(key,texture);return texture;
 }
 drawStorybookOrnaments(c){
  // Delicate pastel storybook framing that bridges text spreads into the
  // illustrated castle and workshop spreads while staying clear of the gutter.
  c.save();
  const x0=108,y0=94,w=836,h=1220,r=36;
  const drawFrame=(pad,stroke,width,dash=[])=>{
   const a=x0+pad,b=y0+pad,fw=w-pad*2,fh=h-pad*2,fr=Math.max(12,r-pad*.5);
   c.beginPath();c.setLineDash(dash);c.strokeStyle=stroke;c.lineWidth=width;
   c.moveTo(a+fr,b);c.lineTo(a+fw-fr,b);c.quadraticCurveTo(a+fw,b,a+fw,b+fr);
   c.lineTo(a+fw,b+fh-fr);c.quadraticCurveTo(a+fw,b+fh,a+fw-fr,b+fh);
   c.lineTo(a+fr,b+fh);c.quadraticCurveTo(a,b+fh,a,b+fh-fr);
   c.lineTo(a,b+fr);c.quadraticCurveTo(a,b,a+fr,b);c.stroke();
  };
  drawFrame(0,'rgba(234,154,190,0.56)',2.4);
  drawFrame(14,'rgba(150,192,242,0.58)',1.6,[7,7]);
  c.setLineDash([]);
  const corners=[[x0+24,y0+24,1,1],[x0+w-24,y0+24,-1,1],[x0+24,y0+h-24,1,-1],[x0+w-24,y0+h-24,-1,-1]];
  for(const [cx,cy,sx,sy] of corners){
   c.save();c.translate(cx,cy);c.scale(sx,sy);
   c.strokeStyle='rgba(196,164,234,0.68)';c.lineWidth=2.1;c.lineCap='round';
   c.beginPath();c.moveTo(4,48);c.bezierCurveTo(4,16,16,4,48,4);c.stroke();
   c.strokeStyle='rgba(242,206,118,0.82)';c.lineWidth=1.8;
   c.beginPath();c.moveTo(14,34);c.bezierCurveTo(14,18,18,14,34,14);c.stroke();
   c.fillStyle='rgba(240,158,194,0.84)';
   c.beginPath();c.arc(14,14,4.2,0,Math.PI*2);c.fill();
   c.restore();
  }
  const mid=530;
  // Upper dainty ribbon-bow & filigree crest above the page label
  c.save();c.translate(mid,466);
  c.strokeStyle='rgba(236,196,110,0.78)';c.lineWidth=1.8;c.lineCap='round';
  c.beginPath();c.moveTo(-125,0);c.quadraticCurveTo(-70,-12,-28,0);c.moveTo(28,0);c.quadraticCurveTo(70,-12,125,0);c.stroke();
  c.fillStyle='rgba(245,172,204,0.72)';
  c.strokeStyle='rgba(192,148,214,0.62)';c.lineWidth=1.6;
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-18,-16,-30,10,-6,6);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(18,-16,30,10,6,6);c.closePath();c.fill();c.stroke();
  c.beginPath();c.arc(0,1,4.5,0,Math.PI*2);c.fillStyle='rgba(244,210,118,0.92)';c.fill();
  c.restore();
  // Fine stitched divider between eyebrow and main heading
  c.save();c.translate(mid,606);
  c.strokeStyle='rgba(156,194,242,0.68)';c.lineWidth=1.6;
  c.beginPath();c.moveTo(-78,0);c.lineTo(-18,0);c.moveTo(18,0);c.lineTo(78,0);c.stroke();
  c.fillStyle='rgba(202,168,236,0.84)';
  c.beginPath();c.moveTo(0,-7);c.lineTo(7,0);c.lineTo(0,7);c.lineTo(-7,0);c.closePath();c.fill();
  c.restore();
  // Closing floral scroll & heart tailpiece below heading
  c.save();c.translate(mid,872);
  c.strokeStyle='rgba(194,166,232,0.62)';c.lineWidth=1.7;c.lineCap='round';
  c.beginPath();c.moveTo(-110,0);c.bezierCurveTo(-64,14,-34,-12,-14,0);c.moveTo(14,0);c.bezierCurveTo(34,-12,64,14,110,0);c.stroke();
  c.fillStyle='rgba(242,158,194,0.85)';
  c.beginPath();c.moveTo(0,6);c.bezierCurveTo(-10,-3,-10,-12,0,-6);c.bezierCurveTo(10,-12,10,-3,0,6);c.fill();
  c.restore();
  c.restore();
 }
 async makeCover(){
  try{
   const images=await Promise.all(['storybook-cover.webp','storybook-spine.webp','storybook-back.webp'].map(file=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error(file));image.src=`${import.meta.env.BASE_URL}assets/${file}`;})));
   this.clothCase.setImages(...images,Math.min(8,this.renderer.capabilities.getMaxAnisotropy()));this.canvas.dataset.outerCloth='ready';this.dirty=true;
  }catch(error){this.canvas.dataset.outerCloth='unavailable';console.warn('Book cloth unavailable.',error.message);}
 }
 fit(){
  const w=this.canvas.clientWidth,h=this.canvas.clientHeight;if(!w||!h)return;
  const resized=this.width!==w||this.height!==h;
  if(resized){this.renderer.setSize(w,h,false);this.width=w;this.height=h;}
  const wasMobile=this.mobile;this.mobile=w<700;
  const width=THREE.MathUtils.lerp(this.mobile?5.4:10.2,10.0,smooth(this.progress));
  this.overviewHeight=Math.max(8.8,width*h/w,6.9*h/Math.max(180,h-170));
  this.ribbon.position.copy(markerAttachment(this.progress,this.mobile));
  if(resized)this.updateReadingFrame(0,true);
  this.applyReadingFrame();
  if(wasMobile!==undefined&&wasMobile!==this.mobile&&this.page&&!this.animation)this.setSpread(this.page,this.chapter,this.lang);
 }
 applyReadingFrame(){
  const {scale,center,lift}=this.readingFrame,w=this.width,h=this.height;
  const height=this.overviewHeight/scale,pixels=h/height,halfWidth=height*w/h/2;
  const x=(center-.5)*2*PAGE_WIDTH;
  // Preserve the overview's vertical position while changing magnification.
  const y=this.book.position.y*(1-1/scale)-lift/pixels;
  Object.assign(this.camera,{left:x-halfWidth,right:x+halfWidth,top:y+height/2,bottom:y-height/2});
  this.camera.updateProjectionMatrix();
  this.layout={width:2*PAGE_WIDTH*pixels,height:PAGE_HEIGHT*pixels,x:w/2-x*pixels,y:h/2-(this.book.position.y-y)*pixels,scale};
  this.filmCompositor?.invalidate();
  this.dirty=true;
  this.canvas.dispatchEvent(new CustomEvent('bookresize',{detail:this.layout}));
 }
 updateReadingFrame(elapsed,resize=false,turnTime=Infinity){
  const w=this.width,h=this.height,pixels=h/this.overviewHeight;
  const portrait=isPortraitBook(w,h);
  const view=this.getReadingView?.(portrait);
  const current=this.readingFrame;
  const target=readingFrame(w,h,2*PAGE_WIDTH*pixels,PAGE_HEIGHT*pixels,view,current);
  const instant=resize||!portrait||view?.instant;
  const zoom=this.readingZoom;
  const limit=target.scale===1?turnTime:Infinity;
  if(instant)this.readingZoom=null;
  else if(target.scale!==(zoom?.scale??current.scale)||zoom&&zoom.duration-zoom.elapsed>limit+.01){
   // Finish a pullback alongside the leaf so the next scene opens in full.
   this.readingZoom={from:current,scale:target.scale,duration:Math.min(readingZoomDuration,limit),elapsed:0};
  }
  let next=target;
  if(this.readingZoom){
   const zoom=this.readingZoom;
   zoom.elapsed+=elapsed;
   const progress=Math.min(1,zoom.elapsed/zoom.duration);
   next=zoomReadingFrame(zoom.from,target,progress);
   if(progress===1)this.readingZoom=null;
  }else if(!instant&&view?.center==null)next=followReadingFrame(current,target,elapsed);
  const changing=next.scale!==current.scale||next.center!==current.center||next.lift!==current.lift;
  if(this.framing&&!changing)this.dirty=true;
  this.framing=!instant&&(changing||Boolean(this.readingZoom));
  if(changing){this.readingFrame=next;if(!resize)this.applyReadingFrame();}
 }
 pose(p,stackOnly=false){
  this.filmCompositor?.invalidate();this.renderer.shadowMap.needsUpdate=true;this.progress=p;const thickness=leftStackThickness(this.leftStack),rootLift=rightSurfaceZ(p,this.leftStack)-PAPER_SURFACE_Z;
  this.blocks[0].geometry.userData.thickness=thickness;updateLeafGeometry(this.blocks[0].geometry,0,-1);conformCoverEndpaper(this.blocks[0].geometry,p,{thickness});this.blocks[0].position.set(0,0,0);this.blocks[0].rotation.set(0,0,0);
  this.clothCase.update(p,this.leftStack);this.clothCase.setReadingLeaf(false);
  if(!stackOnly||p!==1){this.blocks[1].position.set(paperHingeX(p),0,0);Object.assign(this.blocks[1].geometry.userData,{boundToRear:true,rearProgress:p});updateLeafGeometry(this.blocks[1].geometry,0,1,rootLift);}
  updateSpineBacking(this.spine,p,{amount:this.leftStack});
  this.contactShadow.scale.x=.5+.5*p;this.dirty=true;this.canvas.dataset.openingProgress=p.toFixed(4);this.canvas.dataset.leftStack=this.leftStack.toFixed(4);this.canvas.dataset.leftThickness=thickness.toFixed(4);if(!stackOnly)this.fit();
 }
 setStack(amount){if(Math.abs(this.leftStack-amount)<1e-6)return;this.leftStack=amount;this.pose(this.progress,true);}
 setSpread(page,index=0,lang='zh-TW'){
  const hintEnabled=Boolean(this.hint);if(hintEnabled)this.setPageHint(false);
  this.filmCompositor?.invalidate();this.page=page;this.chapter=index;this.lang=lang;this.setStack(pageStackAmount(page));this.blocks[0].material[1].map=this.texture(page.left);this.blocks[0].material[2]=page.left==='black'?this.blackEdgeMaterial:this.edgeMaterial;
  this.blocks.forEach((mesh,i)=>{mesh.material[0].map=this.texture(i?page.right:page.left,i?page:null,lang);this.setFilmLayer(mesh.material[0],page.id,i?1:-1);});
  this.canvas.dataset.page=page.id;this.canvas.dataset.leftStock=page.left;this.canvas.dataset.rightStock=page.right;this.dirty=true;
  this.updatePageFilmMaps();
  if(hintEnabled)this.setPageHint(true);
 }
 setPageHint(enabled,delay=pageHint.delay){
  if(Boolean(this.hint)===enabled)return;
  if(!enabled){
   this.pendingCurl={page:this.page?.id,strength:this.hintStrength||0};this.hint=null;this.hintStrength=0;this.sheets[0].visible=false;
   this.setPageHintUnderlay(false);
   this.canvas.dataset.pageHint='off';this.canvas.dataset.curlStrength='0.0000';this.renderer.shadowMap.needsUpdate=true;this.dirty=true;return;
  }
  const revealed=copy[this.lang].chapters[this.chapter+1];
  if(!revealed)return;
  this.pendingCurl=null;this.hint={elapsed:0,started:null,revealed,delay};this.hintStrength=0;this.canvas.dataset.pageHint='waiting';this.canvas.dataset.curlStrength='0.0000';
  const sheet=this.sheets[0];sheet.material[0].map=this.texture(this.page.right,this.page,this.lang);sheet.material[1].map=this.texture(revealed.left);this.setFilmLayer(sheet.material[0],this.page.id,1);this.setFilmLayer(sheet.material[1],revealed.id,-1,true);
  sheet.geometry=this.curlGeometry;this.preparePageCurl();this.dirty=true;
 }
 setPageHintUnderlay(lifted){
  const material=this.blocks[1].material[0];
  const page=lifted?this.hint.revealed:this.page;
  material.map=this.texture(page.right,page,this.lang);
  this.setFilmLayer(material,page.id,1);
 }
 preparePageCurl(){
  const sheet=this.sheets[0],renderer=this.renderer;
  if(this.curlReady||renderer.getContext().isContextLost())return;
  // Upload the curled sheet before its first visible frame. The hint still
  // computes the same pose and shadows when it becomes visible.
  updateLeafGeometry(this.curlGeometry,0,1,.009,1);
  const target=new THREE.WebGLRenderTarget(1,1);
  const previous=renderer.getRenderTarget(),shadows=renderer.shadowMap.needsUpdate;
  const {geometry,visible}=sheet;
  try{
   sheet.geometry=this.curlGeometry;sheet.visible=true;renderer.shadowMap.needsUpdate=false;
   renderer.setRenderTarget(target);renderer.render(this.scene,this.camera);this.curlReady=true;
  }finally{
   sheet.geometry=geometry;sheet.visible=visible;
   renderer.setRenderTarget(previous);renderer.shadowMap.needsUpdate=shadows;target.dispose();
  }
 }
 updatePageHint(dt){
  const hint=this.hint;if(!hint||hint.started===null||this.animation||this.paused||document.hidden)return;
  hint.elapsed+=dt;const elapsed=hint.elapsed-(hint.delay??pageHint.delay);
  let strength=0,state='waiting';
  if(elapsed>=0){
   if(elapsed<pageHint.unfurl){const t=elapsed/1000;strength=1-Math.exp(-4.5*t)*(Math.cos(8*t)+4.5/8*Math.sin(8*t));state='curling';}
   else{
    strength=1;state='resting';const time=elapsed-pageHint.unfurl,phase=time%pageHint.interval;
    // Pulse starts every 3000 ms; a damped wave settles fully between pulses.
    if(time>=pageHint.interval&&phase<pageHint.pulse){const t=phase/pageHint.pulse;strength+=.11*Math.sin(3*Math.PI*t)*Math.sin(Math.PI*t)**2*Math.exp(-2*t);state='pulse';}
   }
  }
  this.canvas.dataset.pageHint=state;this.canvas.dataset.hintElapsed=hint.elapsed.toFixed(1);
  if(Math.abs(strength-this.hintStrength)>1e-6){this.hintStrength=strength;const sheet=this.sheets[0],lifted=strength>0;if(sheet.visible!==lifted)this.setPageHintUnderlay(lifted);sheet.visible=lifted;updateLeafGeometry(sheet.geometry,0,1,.009,strength);this.canvas.dataset.curlStrength=strength.toFixed(4);this.renderer.shadowMap.needsUpdate=true;this.dirty=true;}
 }
 animate(duration,update,{linear=false,paint=true}={}){
  if(this.animation)throw Error('Book motion must be sequential');
  if(duration===0){update(1);this.dirty=true;return Promise.resolve(true);}
  return new Promise(resolve=>{this.animation={duration,elapsed:0,started:performance.now(),update,resolve,linear,paint};update(0);this.dirty=true;});
 }
 async finishMotion(){
  await this.ready;
  if(this.animation){const a=this.animation;this.animation=null;a.update(1);a.resolve(false);this.dirty=true;}
  await Promise.resolve();await Promise.resolve();
 }
 setMotion(state){if(state!=='open')this.stopCompletionSparkle();this.bindingMotion=state;this.canvas.dataset.bindingMotion=state;}
 async open(quiet=false,duration=1800){
  await this.ready;this.opened=true;this.fit();this.setMotion('opening');
  const q=this.bookMount.quaternion.clone(),start=this.book.rotation.clone();
  await this.animate(quiet?0:duration,p=>{
   this.bookMount.quaternion.slerpQuaternions(q,new THREE.Quaternion(),Math.min(1,p*4));this.bookMount.position.z*=1-p;
   this.book.rotation.set(start.x*(1-p)-.07*p,start.y*(1-p),start.z*(1-p));this.book.scale.setScalar(.84+.16*p);
   this.book.position.set(0,.45*p+.08*Math.sin(Math.PI*p),.12*Math.sin(Math.PI*p));this.pose(p);
  });
  this.pose(1);this.bookMount.quaternion.identity();this.bookMount.position.set(0,0,0);this.setMotion('open');this.dirty=true;
 }
 async close(quiet=false){
  await this.finishMotion();this.setMotion('closing');const start=this.book.rotation.clone();
  await this.animate(quiet?0:1400,p=>{this.book.rotation.set(THREE.MathUtils.lerp(start.x,this.restRotation.x,p),this.restRotation.y*p,this.restRotation.z*p);this.book.scale.setScalar(1-.16*p);this.book.position.y=.45*(1-p);this.pose(1-p);});
  this.opened=false;this.fit();this.pose(0);this.setMotion('resting');
 }
 async turn(next,index,lang,{duration=1050,quiet=false}={}){
  const previous=this.page,direction=index>=this.chapter?1:-1;
  const curl=direction>0&&this.pendingCurl?.page===previous.id?this.pendingCurl.strength:0;this.pendingCurl=null;
  if(quiet){this.setSpread(next,index,lang);return;}
  // All paper maps share UV channel and sampling configuration. Replacing
  // a bound texture does not require rebuilding the material program.
  const sheet=this.sheets[0],forward=direction>0,startStack=this.leftStack,endStack=pageStackAmount(next);
  sheet.material[0].map=this.texture(forward?previous.right:next.right,forward?previous:next,lang);
  sheet.material[1].map=this.texture(forward?next.left:previous.left,null,lang);
  this.setFilmLayer(sheet.material[0],(forward?previous:next).id,1);this.setFilmLayer(sheet.material[1],(forward?next:previous).id,-1,true);
  // Only the revealed underneath leaf changes. The departing page remains
  // the same physical, textured shell until it lands on the opposite stack.
  this.blocks[forward?1:0].material[0].map=this.texture(forward?next.right:next.left,forward?next:null,lang);
  this.setFilmLayer(this.blocks[forward?1:0].material[0],next.id,forward?1:-1);
  sheet.visible=true;this.setMotion('turning');
  await this.animate(duration,p=>{this.setStack(THREE.MathUtils.lerp(startStack,endStack,p));const turnCurl=curl*(1-smooth(Math.min(1,p/.2)));sheet.geometry=turnCurl>0?this.curlGeometry:this.turnGeometry;updateLeafGeometry(sheet.geometry,forward?p:1-p,1,.009,turnCurl);this.canvas.dataset.turnCurlStrength=turnCurl.toFixed(4);this.canvas.dataset.turnProgress=p.toFixed(4);});
  this.setSpread(next,index,lang);sheet.visible=false;this.renderer.shadowMap.needsUpdate=true;this.setMotion('open');this.dirty=true;
 }
 async riffle(next,index,lang,duration=2000){
  this.sheets[0].geometry=this.turnGeometry;
  const white=this.texture('white');this.setMotion('riffling');
  for(const sheet of this.sheets){sheet.material[0].map=white;sheet.material[1].map=white;this.setFilmLayer(sheet.material[0],null,1);this.setFilmLayer(sheet.material[1],null,-1,true);}
  const leafTime=.78,step=(2-leafTime)/5;
  await this.animate(duration,p=>{
   const time=p*2;let landed=0;for(let i=0;i<6;i++)landed+=smooth(THREE.MathUtils.clamp((time-(leafTime+i*step-.12))/.12,0,1))/6;this.setStack(landed*pageStackAmount(next));if(landed>0)this.blocks[0].material[2]=this.edgeMaterial;
   this.sheets.forEach((sheet,i)=>{
    const t=(time-i*step)/leafTime;sheet.visible=t>=0&&t<1;
    if(sheet.visible)updateLeafGeometry(sheet.geometry,smooth(Math.min(1,Math.max(0,t))),1,.009+(5-i)*.007);
   });
   if(time>=leafTime&&this.blocks[0].material[0].map!==white){this.blocks[0].material[0].map=white;}
   // The title lies beneath the final sheet, so it is revealed by paper.
   if(time>=step*5){this.blocks[1].material[0].map=this.texture('white',next,lang);}
   this.canvas.dataset.turnProgress=p.toFixed(4);
  },{linear:true});
  for(const sheet of this.sheets)sheet.visible=false;this.setSpread(next,index,lang);this.setMotion('open');this.dirty=true;
 }
 rotateInspection(dx,dy){
  if(this.opened)return;const distance=Math.hypot(dx,dy);if(!distance)return;
  const speed=2*Math.PI/Math.max(320,Math.min(this.canvas.clientWidth*.9,600));this.bookMount.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(dy,dx,0).normalize(),distance*speed)).normalize();
  this.book.updateWorldMatrix(true,true);const bounds=new THREE.Box3().setFromObject(this.clothCase.mesh);this.bookMount.position.z+=Math.max(0,-.8-bounds.min.z);this.dirty=true;
 }
 resetInspection(){this.bookMount.quaternion.identity();this.bookMount.position.set(0,0,0);this.dirty=true;}
 setPaused(value){this.paused=value;this.lastTick=performance.now();}
 startCompletionSparkle(){
  if(this.completionPlayed||this.page?.id!=='castle')return;this.completionPlayed=true;this.completion={elapsed:0,started:false};this.completionProgress.value=0;this.canvas.dataset.completionEffect='active';this.dirty=true;this.onCompletionChange?.();
 }
 stopCompletionSparkle(){
  if(!this.completion)return;this.completion=null;this.completionProgress.value=-1;this.canvas.dataset.completionEffect='done';this.dirty=true;this.onCompletionChange?.();
 }
 updateCompletionSparkle(dt){
  const effect=this.completion;if(!effect||document.hidden||this.paused||this.animation)return;
  if(effect.started)effect.elapsed+=dt;else effect.started=true;
  if(effect.elapsed>=completionEffect.duration){this.stopCompletionSparkle();return;}
  this.completionProgress.value=effect.elapsed/completionEffect.duration;this.dirty=true;
 }
 canCachePageFilm(){
  // animate() resolves before turn() commits its spread and hides its leaf.
  // A finished animation clock alone must never enable the paper UV cache.
  return this.supportsFilmCache&&this.mediaTexture(this.page?.id)&&this.opened&&this.progress===1&&this.bindingMotion==='open'&&!this.animation&&!this.framing&&!this.hint&&!this.sheets.some(s=>s.visible);
 }
 tick(now){
  const dt=Math.max(0,now-(this.lastTick??now));this.lastTick=now;
  const turn=this.bindingMotion==='turning'?this.animation:null;
  const turnTime=turn?turn.duration-turn.elapsed:Infinity;
  if(this.animation&&!this.paused&&!document.hidden){const a=this.animation;a.elapsed+=Math.min(dt,Math.max(0,now-a.started));const p=a.duration?Math.min(1,a.elapsed/a.duration):1;a.update(a.linear?p:smooth(p));if(a.paint){this.renderer.shadowMap.needsUpdate=true;this.dirty=true;}if(p===1){this.animation=null;a.resolve(true);}}
  this.updatePageHint(dt);this.updateCompletionSparkle(dt);if(this.pageFilm?.tick()){this.updatePageFilmMaps();this.dirty=true;}if(this.journeyChapter?.tick()){this.updatePageFilmMaps();this.dirty=true;}
  if(!document.hidden)this.updateReadingFrame(dt,false,turnTime);
  // Lower the drawing buffer only for the film. Restore the book and the
  // zoomed-in illustration together, without changing layout or hit testing.
  const drawing=this.page?.id==='castle'&&this.pageFilm?.video&&!this.pageFilm.quiet&&
    (!this.pageFilm.complete||this.completion)&&this.bindingMotion==='open';
  const density=Math.min(devicePixelRatio,drawing?1:1.5);
  if(this.renderer.getPixelRatio()!==density){
   this.renderer.setPixelRatio(density);
   this.filmCompositor?.invalidate();this.dirty=true;
  }
  if(this.dirty){if(this.canCachePageFilm()){this.canvas.dataset.renderPath='film-cache';this.ensureFilmCompositor().render(this.scene,this.camera,this.filmMap.value,this.filmMap.value===this.workshopPreview);}else{this.canvas.dataset.renderPath='physical';this.renderer.render(this.scene,this.camera);}this.canvas.dataset.drawCalls=String(this.renderer.info.render.calls);this.canvas.dataset.triangles=String(this.renderer.info.render.triangles);this.canvas.dataset.textures=String(this.renderer.info.memory.textures);this.dirty=false;this.canvas.dataset.renderCount=String((Number(this.canvas.dataset.renderCount)||0)+1);if(this.hint&&this.hint.started===null&&!this.animation)this.hint.started=now;}
  this.frame=requestAnimationFrame(this.tick);
 }
}
