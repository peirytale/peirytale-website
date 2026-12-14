 // Slice the eight original views off the animation thread. The synchronous
 // path stays available for an early click or browsers without worker canvas.
export async function warmParts(parts){
  if(typeof OffscreenCanvas==='undefined'||typeof createImageBitmap==='undefined')return;
  let worker;
  const notify=row=>{
   const waiters=parts.rowWaiters?.get(row);
   if(!waiters)return;
   parts.rowWaiters.delete(row);
   for(const resolve of waiters)resolve();
  };
  try{
   worker=new Worker(new URL('./parts-worker.js',import.meta.url),{type:'module'});
   const images=await Promise.all([parts.atlasImage,parts.repairImage].map(image=>createImageBitmap(image)));
   await new Promise((resolve,reject)=>{
    worker.onerror=worker.onmessageerror=reject;
    worker.onmessage=({data:view})=>{
     if(!view)return resolve();
     const keep=parts.atlasImage&&!parts.views.has(view.def.row);
     function restore(value){
      if(value instanceof ImageBitmap){
       const image=keep?Object.assign(document.createElement('canvas'),{width:value.width,height:value.height}):null;
       if(image)image.getContext('2d').drawImage(value,0,0);
       value.close();return image;
      }
      if(value&&typeof value==='object')for(const key of Object.keys(value))value[key]=restore(value[key]);
      return value;
     }
     restore(view);
     if(keep)parts.views.set(view.def.row,view);
     notify(view.def.row);
    };
    worker.postMessage(images,images);
   });
  }catch{/* prepare() builds any missing views on demand. */}
  finally{
   worker?.terminate();
   if(parts.rowWaiters){
    for(const waiters of parts.rowWaiters.values())for(const resolve of waiters)resolve();
    parts.rowWaiters.clear();
   }
  }
 }
