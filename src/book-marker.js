import * as THREE from 'three';
import {closedInnerDepth,caseLiningProfile,BACK_COVER_TRAVEL} from './cloth-case.js';
import {CM,PAGE_HEIGHT} from './book-dimensions.js';

function heartShape(){
 const shape=new THREE.Shape();shape.moveTo(0,.04);
 shape.bezierCurveTo(-.24,.28,-.34,-.07,0,-.28);
 shape.bezierCurveTo(.34,-.07,.24,.28,0,.04);return shape;
}

function heartBeadGeometry(){
 // Convex front/rear lenses catch moving highlights; a flat extrusion made
 // the translucent beads look like two paper hearts threaded on a string.
 const outline=heartShape().getSpacedPoints(80).slice(0,-1),n=outline.length,rings=12;
 const positions=[0,-.02,.13,0,-.02,-.13],indices=[];
 const ringIds=[[],[]];
 for(let side=0;side<2;side++)for(let ring=1;ring<=rings;ring++){
  if(side===1&&ring===rings){ringIds[side].push(ringIds[0][rings-1]);continue;}
  const s=ring/rings,ids=[];
  for(const point of outline){ids.push(positions.length/3);positions.push(point.x*s,-.02+(point.y+.02)*s,(side?-1:1)*.13*Math.sqrt(1-s*s));}
  ringIds[side].push(ids);
 }
 for(let side=0;side<2;side++){
  const add=(a,b,c)=>indices.push(...(side?[a,c,b]:[a,b,c]));
  for(let j=0;j<n;j++)add(side,ringIds[side][0][j],ringIds[side][0][(j+1)%n]);
  for(let ring=1;ring<rings;ring++)for(let j=0;j<n;j++){
   const a=ringIds[side][ring-1][j],b=ringIds[side][ring-1][(j+1)%n],c=ringIds[side][ring][j],d=ringIds[side][ring][(j+1)%n];add(a,c,b);add(b,c,d);
  }
 }
 const geometry=new THREE.BufferGeometry();geometry.type='HeartBeadGeometry';geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

// A small neutral studio reflection belongs only to the jewellery. It adds
// pearl/glass highlights without warming the book's photographic cloth.
function jewelleryReflection(){
 const w=128,h=64,data=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h;
  const window=Math.exp(-(((u-.28)/.065)**2))*Math.exp(-(((v-.48)/.32)**2));
  const fill=Math.exp(-(((u-.73)/.19)**2))*Math.exp(-(((v-.38)/.45)**2));
  const value=Math.round(255*Math.min(1,.17+.78*window+.34*fill));
  const i=(y*w+x)*4;data[i]=value;data[i+1]=value;data[i+2]=Math.min(255,value+3);data[i+3]=255;
 }
 const texture=new THREE.DataTexture(data,w,h);texture.mapping=THREE.EquirectangularReflectionMapping;texture.colorSpace=THREE.SRGBColorSpace;texture.needsUpdate=true;return texture;
}

// Flat silk ribbon, not a round cable: subtle lengthwise fibers and satin sheen.
function strip(points,width,material){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
 const length=curve.getLength();
 const positions=[],uv=[],indices=[],steps=44;
 for(let i=0;i<=steps;i++){
  const t=i/steps,p=curve.getPoint(t),tangent=curve.getTangent(t);
  const across=new THREE.Vector3(-tangent.y,tangent.x,0).normalize().multiplyScalar(width/2);
  for(const sign of [-1,1]){const q=p.clone().addScaledVector(across,sign);positions.push(...q);uv.push((sign+1)/2,t*length);}
  if(i<steps){const n=i*2;indices.push(n,n+1,n+2,n+1,n+3,n+2);}
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return new THREE.Mesh(geometry,material);
}

export function markerAttachment(progress,mobile=false){
 const x=mobile?-.9:-1.91;
 return new THREE.Vector3(x+BACK_COVER_TRAVEL*progress,-2.85,closedInnerDepth(x,false)+.0125);
}
export function createBookMarker(engraving){
 const root=new THREE.Group();root.name='book-marker';root.position.copy(markerAttachment(0));
 const envMap=jewelleryReflection();
 const ribbonMaterial=new THREE.MeshPhysicalMaterial({color:0x9cc3df,roughness:.44,metalness:.05,sheen:.85,sheenRoughness:.28,sheenColor:new THREE.Color(0xe6f4ff),envMap,envMapIntensity:.42,side:THREE.DoubleSide});
 ribbonMaterial.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec2 ribbonUv;\nvarying vec3 ribbonViewNormal;')
   .replace('#include <uv_vertex>','#include <uv_vertex>\nribbonUv=uv;\nribbonViewNormal=normalize(normalMatrix*normal);');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nvarying vec2 ribbonUv;\nvarying vec3 ribbonViewNormal;')
   .replace('#include <color_fragment>',`#include <color_fragment>
    float u=ribbonUv.x,v=ribbonUv.y;
    float edge=smoothstep(0.,.22,u)*smoothstep(1.,.78,u);
    float warp=.65*sin(u*18.85+sin(v*16.)*.35)+.35*sin(u*37.7);
    float weft=sin(v*170.+u*9.);
    float fibers=(.085*warp+.045*weft)*edge;
    float crown=sin(clamp(u,0.,1.)*3.14159265);
    vec3 n=normalize(ribbonViewNormal);
    float slopeLight=pow(clamp(dot(n,normalize(vec3(-.38,.45,.81))),0.,1.),3.);
    float ribbonGlint=pow(clamp(.5+.5*sin(v*7.8+n.x*2.4+n.y*1.8),0.,1.),2.6)*crown;
    float selvedge=.86+.14*edge;
    diffuseColor.rgb*=selvedge+fibers;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1.),(.22*ribbonGlint+.14*slopeLight*crown)*(.82+.18*warp));`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float silkVar=.5+.5*sin(ribbonUv.x*22.)*cos(ribbonUv.y*130.);
    roughnessFactor=clamp(roughnessFactor-.10*sin(clamp(ribbonUv.x,0.,1.)*3.14159265)+.06*(silkVar-.5),.24,.68);`);
 };
 ribbonMaterial.customProgramCacheKey=()=>'silk-ribbon-v1';
 const ribbonPoints=[[0,-.02,0],[-.38,-.17,.035],[-.24,-.43,-.025],[-.56,-.65,0]];
 const originalLength=.5097738310604516;
 const rawLength=new THREE.CatmullRomCurve3(ribbonPoints.map(p=>new THREE.Vector3(...p))).getLength();
 const lengthScale=2*originalLength/rawLength;
 const points=ribbonPoints.map(([x,y,z])=>[x*lengthScale,-.02+(y+.02)*lengthScale,z*lengthScale]);
 const ribbon=strip(points,.043,ribbonMaterial);ribbon.name='woven-ribbon';root.add(ribbon);
 root.userData.ribbonLength=2*originalLength;
 const ribbonEnd=points.at(-1);

 const threadCurve=new THREE.LineCurve3(new THREE.Vector3(.06,-.5,0),new THREE.Vector3(.06,-1.16,0));
 const thread=new THREE.Mesh(new THREE.TubeGeometry(threadCurve,1,.007,6,false),ribbonMaterial);thread.name='bead-thread';root.add(thread);
 const pearlMaterial=new THREE.MeshPhysicalMaterial({color:0xf5f5f0,roughness:.19,metalness:.08,clearcoat:1,clearcoatRoughness:.12,iridescence:.16,iridescenceIOR:1.3,envMap,envMapIntensity:1.1});
 const shape=heartShape();
 const heartGeometry=heartBeadGeometry();
 const beads=[['pearl',-.55,.047],['blue-heart',-.667,.32],['pearl',-.797,.054],['pink-heart',-.937,.31],['pearl',-1.06,.041]];
 root.userData.beadOrder=beads.map(([name])=>name);
 for(const [name,y,size] of beads){
  const isPearl=name==='pearl';
  const material=isPearl?pearlMaterial:new THREE.MeshPhysicalMaterial({color:name==='blue-heart'?0x7d92d5:0xdf8eac,roughness:.12,metalness:0,transparent:true,opacity:.68,depthWrite:false,clearcoat:1,clearcoatRoughness:.07,envMap,envMapIntensity:1.25});
  const bead=new THREE.Mesh(isPearl?new THREE.SphereGeometry(size,24,16):heartGeometry,material);
  bead.name=name;bead.position.set(.06,y,0);if(!isPearl){bead.scale.setScalar(size);bead.rotation.y=name==='blue-heart'?-.16:.15;}
  root.add(bead);
 }
 const knot=strip([[.015,-1.13,.027],[.08,-1.107,.03],[.104,-1.15,.025],[.04,-1.17,.032],[.014,-1.13,.027]],.034,ribbonMaterial);knot.name='ribbon-knot';root.add(knot);
 const tail=strip([[.083,-1.145,.007],[.15,-1.25,.03],[.27,-1.45,.03],[.32,-1.62,.015]],.042,ribbonMaterial);tail.name='ribbon-knot-tail';root.add(tail);
 const silver=new THREE.MeshPhysicalMaterial({color:0xe0e4e7,metalness:.95,roughness:.15,clearcoat:1,clearcoatRoughness:.08,envMap,envMapIntensity:1.2});
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.043,.009,8,24),silver);ring.position.set(.06,-1.19,.01);ring.name='silver-jump-ring';root.add(ring);
 const charm=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.05,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:4,steps:1,curveSegments:24}),silver);charm.name='engraved-silver-heart';charm.position.set(-.005,-1.42,-.015);charm.rotation.z=.18;root.add(charm);
 const reflection=new THREE.Mesh(new THREE.ShapeGeometry(shape,24),new THREE.ShaderMaterial({uniforms:{engraving:{value:engraving}},vertexShader:'varying vec2 facePoint; void main(){facePoint=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:`varying vec2 facePoint; uniform sampler2D engraving;
  void main(){float x=facePoint.x+.2*facePoint.y;
   vec3 silver=mix(vec3(.28,.29,.30),vec3(.76,.77,.78),smoothstep(-.28,.22,x));
   float window=exp(-pow((x-.02)/.095,2.));float shade=exp(-pow((x+.2)/.075,2.));
   silver=clamp(silver+vec3(.36)*window-vec3(.16)*shade,0.,1.);
   vec2 markUv=vec2((facePoint.x+.23)/.46,(facePoint.y+.114)/.13);
   float cut=texture2D(engraving,markUv).a;
   float upper=texture2D(engraving,markUv+vec2(0.,.042)).a;float lower=texture2D(engraving,markUv-vec2(0.,.042)).a;
   silver=mix(silver,vec3(.09,.10,.12),cut*.98);
   silver=clamp(silver+vec3(.22)*max(0.,upper-cut)-vec3(.12)*max(0.,lower-cut),0.,1.);
   gl_FragColor=vec4(silver,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));reflection.position.z=.076;charm.add(reflection);
 // Extend only the ribbon: jewellery keeps its original proportions/order.
 for(const child of root.children)if(child!==ribbon){child.position.x+=ribbonEnd[0]-.06;child.position.y+=ribbonEnd[1]+.51;}
 const bound=strip([[0,.20,0],[0,-.02,0]],.043,ribbonMaterial);bound.name='bound-ribbon';root.add(bound);
 return root;
}

export const SPINE_BACKING_X=-2.004,SPINE_BACKING_Z=-.05;
export const SPINE_LINING_THICKNESS=.125*CM;
export const SPINE_LINING_CLEARANCE=.001;
export function createSpineBacking(){
 // A sealed 1.25 mm lining contained inside the actual case wall, including
 // its head/tail caps. It shares the case's section topology throughout motion.
 const segments=caseLiningProfile(0).length-1,indices=[];
 for(let i=0;i<segments;i++)for(let j=0;j<4;j++){
  const a=i*4+j,b=i*4+(j+1)%4,c=a+4,d=b+4;indices.push(a,b,c,b,d,c);
 }
 indices.push(0,2,1,0,3,2);const last=segments*4;indices.push(last,last+1,last+2,last,last+2,last+3);
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array((segments+1)*4*3),3).setUsage(THREE.DynamicDrawUsage));geometry.setIndex(indices);
 // The contained lining shares long thin triangles with its case. A slope
 // bias avoids MSAA sample-edge bleed; geometric containment is tested
 // independently. The photographic case itself receives no depth offset.
 const material=new THREE.MeshStandardMaterial({color:0x182c51,roughness:.96,polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:4});
 const backing=new THREE.Mesh(geometry,material);backing.name='navy-spine-backing';backing.userData.segments=segments;
 updateSpineBacking(backing,0);return backing;
}
export function updateSpineBacking(backing,progress,{amount=0}={}){
 const p=THREE.MathUtils.clamp(progress,0,1),thickness=SPINE_LINING_THICKNESS,halfHeight=PAGE_HEIGHT/2+.02;
 const frames=caseLiningProfile(p,amount);
 backing.position.set(SPINE_BACKING_X+BACK_COVER_TRAVEL*p,0,SPINE_BACKING_Z);
 const position=backing.geometry.attributes.position,profile=[];
 frames.forEach((frame,i)=>{
  const center=SPINE_LINING_CLEARANCE+thickness/2;
  profile.push([frame.x+frame.nx*center,frame.z+frame.nz*center]);
  for(let j=0;j<4;j++){
   const offset=SPINE_LINING_CLEARANCE+(j<2?thickness:0);
   position.setXYZ(i*4+j,frame.x+frame.nx*offset-backing.position.x,j===1||j===2?halfHeight:-halfHeight,frame.z+frame.nz*offset-SPINE_BACKING_Z);
  }
 });
 backing.userData.profile=profile;backing.userData.thickness=thickness;backing.userData.progress=p;
 position.needsUpdate=true;backing.geometry.computeVertexNormals();backing.geometry.computeBoundingBox();backing.geometry.computeBoundingSphere();
}
