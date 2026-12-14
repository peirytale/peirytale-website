import {GuideSourceParts} from './source-parts.js';
import {authoredViews} from './views.js';

const viewOrder=[6,5,7,4,0,3,1,2];

self.onmessage=({data:images})=>{
 const parts=new GuideSourceParts(...images);
 for(const row of viewOrder){
  const def=authoredViews[row];
  if(!def)continue;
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
