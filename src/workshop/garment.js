import {garment,lerp,smooth} from './garment-model.js';

let worker,sequence=0;
const requests=new Map(),sent=new Set(),fallback=new Map();
function stopWorker(){
  worker?.terminate();worker=null;
  for(const resolve of requests.values())resolve(null);
  requests.clear();
}
function garmentWorker(){
  if(worker===null||typeof OffscreenCanvas==='undefined')return null;
  if(!worker){
    worker=new Worker(new URL('./garment-worker.js',import.meta.url),{type:'module'});
    worker.onerror=worker.onmessageerror=stopWorker;
    worker.onmessage=({data:{ticket,frame}})=>{
      requests.get(ticket)?.(frame);
      requests.delete(ticket);
      if(!frame)stopWorker();
    };
  }
  return worker;
}
export function preloadGarmentMesh(id){
  try{garmentWorker()?.postMessage({id});}catch{stopWorker();}
}
function draw(id,ink,future,w,h,yaw,pitch){
  try{
    const thread=garmentWorker();
    if(!thread)return null;
    const ticket=++sequence;
    thread.postMessage({ticket,id,ink:sent.has(id)?null:ink,future,w,h,yaw,pitch});
    sent.add(id);
    return new Promise(resolve=>requests.set(ticket,resolve));
  }catch{stopWorker();return null;}
}

// Allocate the software rasterizer's working set only on devices that need it.
function softwareMesh(mesh){
  if(!mesh.software){
    const count=mesh.position.length/3;
    const vertices=Array.from({length:count},(_,i)=>({
      p:mesh.position.subarray(i*3,i*3+3),normal:mesh.normal.subarray(i*3,i*3+3),
      u:mesh.uv[i*2],v:mesh.uv[i*2+1],tint:mesh.cloth[i*2],lining:mesh.cloth[i*2+1]
    }));
    mesh.software={vertices,triangles:mesh.triangles,projected:new Float32Array(count*4)};
  }
  return mesh.software;
}

// Cache the decoded print while turning the dress or revisiting it.
const pigments = new Map();
function pigment(url) {
  if(!pigments.has(url)){
    const image=new Image();
    image.src=url;
    pigments.set(url,image.decode().then(()=>{
      const raster=document.createElement('canvas');
      raster.width=Math.min(480,image.naturalWidth);
      raster.height=Math.max(1,Math.round(raster.width*image.naturalHeight/image.naturalWidth));
      const ctx=raster.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(image,0,0,raster.width,raster.height);
      return ctx.getImageData(0,0,raster.width,raster.height);
    }).catch(error=>{pigments.delete(url);throw error;}));
  }
  return pigments.get(url);
}

// The future piece has no fabric print. Map a single ink mark to the front
// of its bodice in garment coordinates so it turns with the white cloth.
let questionInk;
function questionMark(){
 if(!questionInk){
  const tile=document.createElement('canvas');tile.width=tile.height=96;
  const ctx=tile.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,96,96);
  ctx.fillStyle='#6c5e8c';ctx.font='600 84px "GenWanMin2TW",Georgia,serif';
  ctx.textAlign='center';ctx.fillText('?',48,77);questionInk=ctx.getImageData(0,0,96,96);
 }
 return questionInk;
}
// Reuse the depth and colour buffers during drag. The additional samples
// soften the silhouette when the browser scales the canvas to its CSS size.
const buffers=new WeakMap(),fronts=new Map();
export async function warmGarment(id,texture){
  const ink=texture?await pigment(texture):questionMark();
  // In the default pose the scale depends only on height for ordinary panels.
  // Keep this frame ready for the very first instant of the opening animation.
  if(!fronts.has(id))fronts.set(id,draw(id,ink,!texture,800,800,-.28,-.04));
  return fronts.get(id);
}

// A drag can outpace the worker. Keep only the latest pending pose, while
// still presenting each completed frame and resolving page turns after paint.
const pending=new WeakMap();
export function paintGarment(canvas,id,texture,yaw,pitch){
  const job={id,texture,yaw,pitch};
  const current=pending.get(canvas);
  if(current){current.next=job;return current.promise;}
  const state={next:job};
  pending.set(canvas,state);
  state.promise=(async()=>{
    try{
      while(state.next&&canvas.isConnected){
        const pose=state.next;state.next=null;
        await paintPose(canvas,pose);
      }
    }finally{pending.delete(canvas);}
  })();
  return state.promise;
}
async function paintPose(canvas,{id,texture,yaw,pitch}){
  const ink=texture?await pigment(texture):questionMark();
  if(!canvas.isConnected)return;
  const ratio=Math.min(2,Math.max(1.6,devicePixelRatio||1));
  const w=Math.max(1,Math.round(canvas.clientWidth*ratio));
  const h=Math.max(1,Math.round(canvas.clientHeight*ratio));
  const ctx=canvas.getContext('2d');
  const previous=buffers.get(canvas);
  if(previous?.gpu&&previous.yaw===yaw&&previous.pitch===pitch&&canvas.width===w&&canvas.height===h)return;
  const front=yaw===-.28&&pitch===-.04&&w*.64>=h*.407;
  const surface=front?await warmGarment(id,texture):await draw(id,ink,!texture,w,h,yaw,pitch);
  if(surface){
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    ctx.clearRect(0,0,w,h);
    if(front)ctx.drawImage(surface,(w-h)/2,0,h,h);
    else{ctx.drawImage(surface,0,0);surface.close();}
    buffers.set(canvas,{gpu:true,yaw,pitch});
    canvas.dataset.painted='true';
    return;
  }
  if(!fallback.has(id))fallback.set(id,garment(id));
  const mesh=fallback.get(id);
  let buffer=previous?.gpu?null:previous;
  if(!buffer||canvas.width!==w||canvas.height!==h){
    canvas.width=w;canvas.height=h;
    buffer={frame:ctx.createImageData(w,h),depth:new Float32Array(w*h)};
    buffers.set(canvas,buffer);
  }
  const {frame,depth}=buffer,pixels=frame.data;
  pixels.fill(0);depth.fill(-Infinity);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const scale=Math.min(h*.407,w*.64);
  const {vertices,triangles,projected}=softwareMesh(mesh);
  let lowest=0;
  for(let i=0;i<vertices.length;i++){
    const {p,normal}=vertices[i],offset=i*4;
    const away=p[2]*cy-p[0]*sy;
    projected[offset]=w/2+(p[0]*cy+p[2]*sy)*scale;
    projected[offset+1]=h*.478-(p[1]*cp-away*sp)*scale;
    lowest=Math.max(lowest,projected[offset+1]);
    projected[offset+2]=p[1]*sp+away*cp;
    const nz=normal[2]*cy-normal[0]*sy;
    const x=normal[0]*cy+normal[2]*sy,y=normal[1]*cp-nz*sp,z=normal[1]*sp+nz*cp;
    projected[offset+3]=-.46*x+.53*y+.71*z;
  }
  // Keep the long hem inside the frame when tilted toward the viewer.
  const overflow=lowest-h*.977;
  if(overflow>0){
    for(let i=1;i<projected.length;i+=4)projected[i]-=overflow;
  }
  for(let i=0;i<triangles.length;i+=3){
    const ia=triangles[i],ib=triangles[i+1],ic=triangles[i+2];
    const a=vertices[ia],b=vertices[ib],c=vertices[ic];
    const pa=ia*4,pb=ib*4,pc=ic*4;
    const ax=projected[pa],ay=projected[pa+1],bx=projected[pb],by=projected[pb+1];
    const cx=projected[pc],cyScreen=projected[pc+1];
    const dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cyScreen-ay;
    const area=dx*ey-dy*ex;
    if(Math.abs(area)<.00001)continue;
    const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
    const y0=Math.max(0,Math.ceil(Math.min(ay,by,cyScreen))),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cyScreen)));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const s=((x-ax)*ey-(y-ay)*ex)/area,t=(dx*(y-ay)-dy*(x-ax))/area,r=1-s-t;
      if(s<0||t<0||r<0)continue;
      const index=y*w+x,z=r*projected[pa+2]+s*projected[pb+2]+t*projected[pc+2];
      if(z<=depth[index])continue;
      depth[index]=z;
      // Wrapped diffuse light keeps the valleys soft. Reverse the light on
      // inward-facing surfaces so the hollow sleeves remain readable.
      const facing=area<0?1:-1;
      const diffuse=facing*(r*projected[pa+3]+s*projected[pb+3]+t*projected[pc+3]);
      const reverse=a.lining&&area>0 ? .72:1;
      const tone=mesh.tone||{ambient:.67,wrap:.35,gamma:1,lift:[1,1,1]};
      const light=reverse*(tone.ambient+tone.wrap*smooth((diffuse+.48)/1.48))*(r*a.tint+s*b.tint+t*c.tint);
      let u,v,printed=true;
      if(texture){
        u=r*a.u+s*b.u+t*c.u;v=r*a.v+s*b.v+t*c.v;
        u-=Math.floor(u);v-=Math.floor(v);
      }else{
        u=(r*a.p[0]+s*b.p[0]+t*c.p[0])/.31+.5;
        v=(.77-r*a.p[1]-s*b.p[1]-t*c.p[1])/.34;
        printed=a.p[2]>0&&u>=0&&u<1&&v>=0&&v<1;
      }
      const out=index*4;
      if(printed){
        const tx=u*ink.width,ty=v*ink.height;
        const ix=Math.floor(tx),iy=Math.floor(ty),fx=tx-ix,fy=ty-iy;
        const right=(ix+1)%ink.width,below=(iy+1)%ink.height;
        const tl=(iy*ink.width+ix)*4,tr=(iy*ink.width+right)*4;
        const bl=(below*ink.width+ix)*4,br=(below*ink.width+right)*4;
        for(let k=0;k<3;k++){
          const top=lerp(ink.data[tl+k],ink.data[tr+k],fx);
          const bottom=lerp(ink.data[bl+k],ink.data[br+k],fx);
          const base=Math.pow(Math.max(0,lerp(top,bottom,fy)/255),tone.gamma)*tone.lift[k];
          pixels[out+k]=Math.min(255,base*light*255);
        }
      }else{
        pixels[out]=pixels[out+1]=pixels[out+2]=Math.min(255,255*light);
      }
      pixels[out+3]=255;
    }
  }
  ctx.putImageData(frame,0,0);
  canvas.dataset.painted='true';
}
