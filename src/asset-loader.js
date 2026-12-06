import {laterStages} from './content/loading.js';
const asset=name=>`${import.meta.env.BASE_URL}assets/${name}`;
export class AssetLoader{
 constructor(onProgress=()=>{}){this.onProgress=onProgress;this.abort=new AbortController();this.stages=new Map();this.urls=new Map();this.cache=new Map();}
 async fetchBytes(name,onBytes){
  const response=await fetch(asset(name),{signal:this.abort.signal});if(!response.ok)throw Error(`Unable to load ${name}`);
  if(!onBytes)return response.blob();
  const length=Number(response.headers.get('content-length'))||0,reader=response.body?.getReader();if(!reader){const blob=await response.blob();onBytes(blob.size,blob.size);return blob;}
  const chunks=[];let total=0;for(;;){const {done,value}=await reader.read();if(done)break;chunks.push(value);total+=value.byteLength;onBytes(total,length);}return new Blob(chunks,{type:response.headers.get('content-type')||''});
 }
 load(name,onBytes){if(!this.cache.has(name)){const task=this.fetchBytes(name,onBytes).catch(error=>{this.cache.delete(name);throw error;});this.cache.set(name,task);}return this.cache.get(name);}
 async verifyVideo(url){
  const video=document.createElement('video');video.preload='auto';video.muted=true;video.playsInline=true;
  try{await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Video decoder timed out')),12000);video.addEventListener('loadeddata',()=>{clearTimeout(timer);resolve();},{once:true});video.addEventListener('error',()=>{clearTimeout(timer);reject(Error('Video decoder unavailable'));},{once:true});video.src=url;video.load();});}
  finally{video.removeAttribute('src');video.load();}
 }
 async videoURL(name,report=false){
  const blob=await this.load(name,report?(loaded,total)=>this.onProgress({loaded,total}):undefined);
  if(this.abort.signal.aborted)throw this.abort.signal.reason;
  if(!this.urls.has(name))this.urls.set(name,URL.createObjectURL(blob));
  return this.urls.get(name);
 }
 async prepareVideo(report=false){
  if(this.video)return this.video;
  const names=['castle-page-film.mp4','castle-page-film.webm'];
  if(!document.createElement('video').canPlayType('video/mp4; codecs="avc1.64001f"'))names.reverse();
  for(const name of names){
   try{
    const url=await this.videoURL(name,report);
    await this.verifyVideo(url);
    return this.video={name,url,urls:{[name]:url}};
   }catch{/* Try the other encoding before offering a retry. */}
  }
  throw Error('Castle video unavailable');
 }
 async warmAlternate(){
  const video=await this.prepareVideo();
  const name=video.name.endsWith('.mp4')?'castle-page-film.webm':'castle-page-film.mp4';
  video.urls[name]=await this.videoURL(name);
 }
 startStage(stage){if(this.stages.has(stage))return this.stages.get(stage);const task=(async()=>{
  for(const name of laterStages[stage]||[]){
   if(this.abort.signal.aborted)return;
   try{await this.load(name);}catch{/* Visible chapters retry failed requests. */}
  }
 })();this.stages.set(stage,task);return task;}
 dispose(){this.abort.abort();for(const url of this.urls.values())URL.revokeObjectURL(url);this.urls.clear();}
}
