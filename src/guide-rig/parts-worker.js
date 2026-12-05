import {GuideSourceParts} from './source-parts.js';
import {authoredViews} from './views.js';

self.onmessage=({data:images})=>{
 const parts=new GuideSourceParts(...images);
 for(const def of authoredViews){
  const transfers=[];
  function pack(value){
   if(value instanceof OffscreenCanvas){
    const bitmap=value.transferToImageBitmap();
    transfers.push(bitmap);
    return bitmap;
   }
   if(value&&typeof value==='object')for(const key of Object.keys(value))value[key]=pack(value[key]);
   return value;
  }
  self.postMessage(pack(parts.prepare(def)),transfers);
 }
 self.postMessage(null);
};
