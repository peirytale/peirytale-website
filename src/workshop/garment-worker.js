import {garment} from './garment-model.js';
import {renderDress} from './garment-gpu.js';

// One context and one immutable mesh per style. Transfer only the finished
// frame back to the visible canvas so a page turn can keep the outgoing image.
const models=new Map();
self.onmessage=({data:{ticket,id,ink,future,w,h,yaw,pitch}})=>{
 try{
  if(!models.has(id))models.set(id,{mesh:garment(id)});
  if(ticket===undefined)return;
  const model=models.get(id);
  if(ink)model.ink=ink;
  const surface=renderDress(model.mesh,model.ink,future,w,h,yaw,pitch);
  if(!surface)throw Error('GPU unavailable');
  const frame=surface.transferToImageBitmap();
  self.postMessage({ticket,frame},[frame]);
 }catch{if(ticket!==undefined)self.postMessage({ticket,frame:null});}
};
