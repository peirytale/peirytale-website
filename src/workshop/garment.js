// A fitted shell, fluted skirt, inset neckline, open sleeves or shoulder straps.
// The same textured triangles can be inspected on devices without WebGL.
const TAU = 2 * Math.PI;
const lerp = (a,b,t) => a + (b-a)*t;
// Smooth cloth profiles pass through the measured widths without overshooting
// narrow joins at the waist, cuffs or gathered tier.
function profile(knots,t){
  let i=1;
  while(i<knots.length-1 && t>knots[i][0])i++;
  const slope=j=>{
    if(j===0||j===knots.length-1)return 0;
    const [x,y]=knots[j], [ax,ay]=knots[j-1], [bx,by]=knots[j+1];
    const left=(y-ay)/(x-ax),right=(by-y)/(bx-x);
    return left*right>0?2*left*right/(left+right):0;
  };
  const [x,y]=knots[i-1],[end,z]=knots[i],span=end-x,f=(t-x)/span;
  return lerp(y,z,f*f*(3-2*f))+span*f*(1-f)*((1-f)*slope(i-1)-f*slope(i));
}
function smooth(t){
  const f=Math.max(0,Math.min(1,t));
  return f*f*(3-2*f);
}

export function garment(id) {
  const vertices=[],triangles=[];
  const straps=id==='dress-patchwork',future=id==='dress-future';
  // Average surface tangents across the UV seam, keeping separate edges at
  // openings. Lighting is interpolated across triangles when the dress turns.
  function patch(cols,rows,point,uvScale,{wrap=true,shade=()=>1,lining=false}={}){
    const start=vertices.length;
    const index=(i,j)=>start+j*(cols+1)+i;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols,v=j/rows;
      vertices.push({p:point(u,v),u:u*uvScale[0],v:v*uvScale[1],tint:shade(u,v),lining});
      if(i&&j){
        const d=index(i,j),c=d-1,b=d-cols-1,a=b-1;
        triangles.push(a,b,c,b,d,c);
      }
    }
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const left=vertices[index(i?i-1:wrap?cols-1:0,j)].p;
      const right=vertices[index(i<cols?i+1:wrap?1:cols,j)].p;
      const top=vertices[index(i,Math.max(0,j-1))].p;
      const bottom=vertices[index(i,Math.min(rows,j+1))].p;
      const dx=right[0]-left[0],dy=right[1]-left[1],dz=right[2]-left[2];
      const ex=bottom[0]-top[0],ey=bottom[1]-top[1],ez=bottom[2]-top[2];
      const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
      const length=Math.hypot(nx,ny,nz)||1;
      vertices[index(i,j)].normal=[nx/length,ny/length,nz/length];
    }
  }
  const waist=.32,hem=future?-1.16:-1.03,shoulder=.93;
  const tier=.69;
  const waistWidth=straps ? .34 : .285;
  const repeats=straps?[3,.998]:[3,1.65];
  function skirt(u,v){
    const a=TAU*u;
    const gather=straps?0:smooth((v-tier+.016)/.06);
    const radius=waistWidth+(straps ? .245 : .252)*v+.019*(1-Math.exp(-30*v))+.026*gather;
    // Broad folds drift as the skirt falls. Smaller gathers ease out from
    // the waist and the tier instead of forming a rigid ring of sharp pleats.
    const angle=a+.043*Math.sin(3*a+.8*v)+.018*Math.sin(5*a-2*v);
    const fold=.65*Math.cos(11*angle+.66*v)+.23*Math.cos(16*a-1.1*v)+.17*Math.sin(7*a+v);
    const fine=.008*Math.exp(-7*v)*Math.cos(31*a)+.009*gather*Math.cos(23*angle+.35*v);
    const relief=(fold*(.012+.047*v)+fine)*smooth(v/.048);
    const wave=.018*Math.cos(7*a+.3)+.011*Math.sin(4*a)+.007*fold;
    const y=lerp(waist,hem,v)+v*v*wave;
    const rolledEdge=.003*Math.exp(-Math.pow((1-v)*170,2));
    return [(radius+relief+rolledEdge)*Math.sin(a),y,
      ((straps ? .21 : .217)+.76*(radius-waistWidth)+relief+rolledEdge)*Math.cos(a)];
  }
  patch(208,100,skirt,repeats,{shade:(u,v)=>{
    const seam=straps?0:Math.exp(-Math.pow((v-tier)/.009,2));
    return 1-.095*Math.exp(-24*v)-.085*seam-.04*smooth((v-.986)/.009);
  }});
  function topEdge(a){
    const side=Math.abs(Math.sin(a));
    if(straps){
      const front=.61+.12*(Math.sqrt(side*side+.012)-.06)-.095*side**8;
      const back=.615+.023*side*side;
      return lerp(back,front,smooth(.5+Math.cos(a)*2));
    }
    if(!future&&Math.cos(a)>0)return shoulder-.215*Math.max(0,1-side/.53);
    const dip=smooth(1-side/.87);
    return shoulder-(Math.cos(a)>0?(future ? .14 : .235):.075)*dip;
  }
  const widths=[[0,waistWidth],[.51,.342],[.79,.334],[1,straps ? .34 : .30]];
  const depths=[[0,straps ? .21 : .217],[.44,.245],[.75,.218],[1,straps ? .205 : .122]];
  patch(144,42,(u,v)=>{
    const a=TAU*u;
    const tuck=.005*Math.sin(14*a+.4*v)*Math.sin(Math.PI*v)*Math.exp(-3*v);
    // Carry the same print over the shoulders. The two faces meet outside
    // the V, leaving an open neckline with the reverse of the cloth visible.
    const shoulderJoin=straps||future?0:smooth((v-.78)/.22)*smooth((Math.abs(Math.sin(a))-.41)/.12);
    return [(profile(widths,v)+tuck)*Math.sin(a),lerp(waist,topEdge(a),v),
      (profile(depths,v)+tuck)*Math.cos(a)*(1-shoulderJoin)];
  },straps?[2,-.27]:[2,-.87],{lining:!future,shade:(u,v)=>1-.08*Math.exp(-12*v)-.15*(straps?0:Math.abs(Math.sin(TAU*u))**4)*v});
  if(straps){
    // A flattened closed cross-section gives the ribbon a visible edge in
    // profile. Its ends tuck inside the different front and back necklines.
    for(const side of [-1,1])patch(32,72,(u,v)=>{
      const a=Math.PI*v,sin=Math.sin(a),cos=Math.cos(a);
      const across=.027*Math.cos(TAU*u);
      const thickness=.008*Math.sin(TAU*u);
      const twist=side*(.22+.37*sin)*cos;
      const edge=thickness+twist*across;
      return [
        side*(.208+.024*sin)+across,
        .631-.043*v+.292*sin-.021*sin**4+edge*sin,
        (.161-.013*sin)*cos+edge*cos
      ];
    },[.18,.79],{shade:(u,v)=>.96-.12*Math.pow(Math.abs(2*v-1),14)});
  }else{
    const sleeve=[[0,.022],[.08,.104],[.31,future ? .158 : .139],[.68,future ? .168 : .15],
      [.91,future ? .119 : .149],[.975,future ? .11 : .146],[1,future ? .111 : .147]];
    for(const side of [-1,1])patch(96,44,(u,v)=>{
      const a=TAU*u;
      const r=profile(sleeve,v)*(1+.035*Math.cos(9*a+.48*v)+.016*Math.sin(6*a-v));
      const x=side*(.239+.176*v);
      return [x+side*r*Math.sin(a)*.89,.897-.39*v+r*Math.sin(a)*.45,r*Math.cos(a)];
    },[1,-.62],{shade:(u,v)=>1-.06*Math.exp(-Math.pow((v-.966)/.018,2))});
    if(future)patch(144,16,(u,v)=>{
      const a=TAU*u,outer=topEdge(a);
      const neckY=shoulder+.013-(Math.cos(a)>0 ? .13:.057)*Math.cos(a)**2;
      return [lerp(.30,.14,v)*Math.sin(a),lerp(outer,neckY,v)+.012*Math.sin(Math.PI*v),
        lerp(.122,.095,v)*Math.cos(a)];
    },[2,.2]);
    if(!future){
      // The ties emerge at the side seams and meet behind the dress.
      // Open edges prevent the mesh from closing across the front waist.
      patch(144,8,(u,v)=>{
        const a=Math.PI*(.5+u),back=Math.sin(Math.PI*u);
        const roll=.005*Math.sin(Math.PI*v)*back;
        const width=.285+.007*v+.013*back+roll;
        return [width*Math.sin(a),waist+.038*v-.025*back,
          (.217+.034*back+roll)*Math.cos(a)];
      },[1,.10],{wrap:false,shade:()=>.94});
      // The ties follow the back folds down from the knot. Sample the actual
      // skirt depth at the ribbon so the tips rest on the fabric as it flares.
      for(const side of [-1,1]){
        patch(12,48,(u,v)=>{
          const x=side*(.01+.065*v+.027*Math.sin(Math.PI*v))+(u-.5)*.048;
          const drop=.56*v+.012*u*v;
          const level=drop/(waist-hem);
          let angle=Math.PI;
          for(let step=0;step<4;step++){
            const [px,,pz]=skirt(angle/TAU,level);
            angle+=(x-px)*.76/pz;
          }
          const z=skirt(angle/TAU,level)[2];
          return [x,.323-drop,z-.014-.013*Math.sin(Math.PI*u)-.012*Math.sin(2*Math.PI*v)];
        },[.15,.90],{wrap:false,shade:(u,v)=>.91-.17*Math.exp(-9*v)});
        patch(16,64,(u,v)=>{
          const a=TAU*v;
          return [side*(.003+.067*(1-Math.cos(a))),.325+.049*Math.sin(a)+(u-.5)*.047,
            -.242-.044*Math.sin(a/2)-.012*Math.sin(Math.PI*u)];
        },[.13,.51],{wrap:false,shade:()=>.91});
      }
      patch(32,14,(u,v)=>{
        const a=TAU*u,b=Math.PI*(v-.5);
        return [.031*Math.cos(b)*Math.sin(a),.324+.035*Math.sin(b),-.255+.03*Math.cos(b)*Math.cos(a)];
      },[.2,.12],{shade:()=>.94});
    }
  }
  return {vertices,triangles:new Uint32Array(triangles),projected:new Float32Array(vertices.length*4)};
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
  ctx.fillStyle='#756674';ctx.font='italic 88px Georgia,serif';
  ctx.textAlign='center';ctx.fillText('?',48,77);questionInk=ctx.getImageData(0,0,96,96);
 }
 return questionInk;
}
// Reuse the depth and colour buffers during drag. The additional samples
// soften the silhouette when the browser scales the canvas to its CSS size.
const buffers=new WeakMap();
export async function paintGarment(canvas,mesh,texture,yaw,pitch){
  const ink=texture?await pigment(texture):questionMark();
  if(!canvas.isConnected)return;
  const ratio=Math.min(2,Math.max(1.6,devicePixelRatio||1));
  const w=Math.max(1,Math.round(canvas.clientWidth*ratio));
  const h=Math.max(1,Math.round(canvas.clientHeight*ratio));
  const ctx=canvas.getContext('2d');
  let buffer=buffers.get(canvas);
  if(!buffer||canvas.width!==w||canvas.height!==h){
    canvas.width=w;canvas.height=h;
    buffer={frame:ctx.createImageData(w,h),depth:new Float32Array(w*h)};
    buffers.set(canvas,buffer);
  }
  const {frame,depth}=buffer,pixels=frame.data;
  pixels.fill(0);depth.fill(-Infinity);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const scale=Math.min(h*.407,w*.64);
  const {vertices,triangles,projected}=mesh;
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
      const light=reverse*(.67+.35*smooth((diffuse+.48)/1.48))*(r*a.tint+s*b.tint+t*c.tint);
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
          pixels[out+k]=lerp(top,bottom,fy)*light;
        }
      }else{
        pixels[out]=pixels[out+1]=pixels[out+2]=255*light;
      }
      pixels[out+3]=255;
    }
  }
  ctx.putImageData(frame,0,0);
  canvas.dataset.painted='true';
}
