import * as THREE from 'three';

// One offscreen surface serves all collection pages. Copy the finished frame
// so an outgoing dress stays intact during a crossfade, even on a rapid turn.
let renderer;
const models=new WeakMap();
const camera=new THREE.Camera();
const vertexShader=`
 uniform mat3 rotation;
 uniform vec3 frame;
 attribute vec2 cloth;
 varying vec3 point;
 varying vec2 printUV;
 varying vec3 shade;
 void main(){
  point=position;
  printUV=uv;
  vec3 p=rotation*position;
  gl_Position=vec4(p.x*frame.x,p.y*frame.y+frame.z,-p.z*.5,1.);
  shade=vec3(dot(rotation*normal,vec3(-.46,.53,.71)),cloth);
 }`;
const fragmentShader=`
 uniform sampler2D ink;
 uniform bool future;
 uniform vec3 toneLight;
 uniform vec3 toneLift;
 varying vec3 point;
 varying vec2 printUV;
 varying vec3 shade;
 void main(){
  float diffuse=gl_FrontFacing?shade.x:-shade.x;
  float light=(toneLight.x+toneLight.y*smoothstep(-.48,1.,diffuse))*shade.y;
  if(!gl_FrontFacing&&shade.z>.5)light*=.72;
  vec2 st=future?vec2(point.x/.31+.5,(.77-point.y)/.34):printUV;
  vec3 color=texture2D(ink,st+.5/vec2(textureSize(ink,0))).rgb;
  if(future&&(point.z<=0.||any(lessThan(st,vec2(0.)))||any(greaterThanEqual(st,vec2(1.)))))color=vec3(1.);
  else color=pow(max(color,vec3(0.)),vec3(toneLight.z))*toneLift;
  gl_FragColor=vec4(min(color*light,vec3(1.)),1.);
 }`;

function upload(model,ink,future){
 const geometry=new THREE.BufferGeometry();
 for(const name of ['position','normal','uv','cloth']){
  geometry.setAttribute(name,new THREE.BufferAttribute(model[name],name==='position'||name==='normal'?3:2));
 }
 geometry.setIndex(new THREE.BufferAttribute(model.triangles,1));
 const map=new THREE.DataTexture(new Uint8Array(ink.data.buffer),ink.width,ink.height);
 map.wrapS=map.wrapT=THREE.RepeatWrapping;
 map.magFilter=map.minFilter=THREE.LinearFilter;
 map.needsUpdate=true;
 const tone=model.tone||{ambient:.67,wrap:.35,gamma:1,lift:[1,1,1]};
 const uniforms={ink:{value:map},future:{value:future},toneLight:{value:new THREE.Vector3(tone.ambient,tone.wrap,tone.gamma)},toneLift:{value:new THREE.Vector3(...tone.lift)},rotation:{value:new THREE.Matrix3()},frame:{value:new THREE.Vector3()}};
 const material=new THREE.ShaderMaterial({vertexShader,fragmentShader,uniforms,side:THREE.DoubleSide});
 const mesh=new THREE.Mesh(geometry,material);
 mesh.frustumCulled=false;
 models.set(model,mesh);
 return mesh;
}

export function renderDress(model,ink,future,w,h,yaw,pitch){
 if(renderer===null)return null;
 try{
  renderer??=new THREE.WebGLRenderer({canvas:new OffscreenCanvas(w,h),alpha:true,antialias:true});
  if(renderer.getContext().isContextLost())return null;
  const mesh=models.get(model)||upload(model,ink,future);
  const {rotation,frame}=mesh.material.uniforms;
  const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch);
  rotation.value.set(c,0,s,b*s,a,-b*c,-a*s,b,a*c);
  const scale=Math.min(h*.407,w*.64);
  // Constrain the hem with the same projected minimum as the CPU fallback.
  const xyz=mesh.geometry.attributes.position.array;
  let bottom=0;
  for(let i=0;i<xyz.length;i+=3)bottom=Math.min(bottom,b*s*xyz[i]+a*xyz[i+1]-b*c*xyz[i+2]);
  frame.value.set(2*scale/w,2*scale/h,Math.max(.044,-.954-2*bottom*scale/h));
  if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
  renderer.render(mesh,camera);
  return renderer.domElement;
 }catch(error){
  console.warn('Using canvas garment renderer',error);
  renderer?.dispose();renderer=null;
  return null;
 }
}
